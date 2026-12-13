import { apiClient } from "./api-client";
import type {
  CategoryIconKey,
  CategoryItem,
  DealFilterTab,
  DealItem,
  NotificationItem,
  PaginatedResponse,
  Product,
  ProductDetails,
  StoreOffer,
  TrackedProductItem,
} from "@/types/product.types";

interface BackendCategory {
  _id?: string;
  id?: string;
  name: string;
  slug: string;
  iconKey: CategoryIconKey;
  itemCount: number;
}

interface BackendStoreRef {
  _id?: string;
  id?: string;
  name: string;
  slug?: string;
  websiteUrl?: string;
}

interface BackendOffer {
  store: BackendStoreRef | string;
  price: number;
  deliveryCharge: number;
  totalPrice: number;
  productUrl: string;
  inStock: boolean;
}

interface BackendPricePoint {
  date: string;
  price: number;
}

interface BackendProduct {
  _id?: string;
  id?: string;
  title: string;
  fullTitle: string;
  slug: string;
  brand: string;
  modelNumber?: string;
  category: BackendCategory | string;
  image: string;
  inStock: boolean;
  isNewRelease: boolean;
  lowestPrice: number;
  highestPrice: number;
  savings: number;
  storeCount: number;
  offers: BackendOffer[];
  priceHistory: BackendPricePoint[];
}

const VALID_ICON_KEYS = new Set<CategoryIconKey>([
  "smartphone",
  "laptop",
  "monitor",
  "tablet",
  "watch",
  "headphones",
  "camera",
  "tv",
  "refrigerator",
  "gamepad",
  "shirt",
  "cpu",
]);

function mapCategory(raw: BackendCategory): CategoryItem {
  const iconKey = VALID_ICON_KEYS.has(raw.iconKey) ? raw.iconKey : "cpu";
  return {
    id: raw.id ?? raw._id ?? raw.slug,
    slug: raw.slug,
    name: raw.name,
    itemCount: raw.itemCount ?? 0,
    iconKey,
  };
}

function mapProductSummary(raw: BackendProduct): Product {
  const sortedOffers = [...(raw.offers ?? [])].sort(
    (a, b) => a.totalPrice - b.totalPrice
  );
  const bestOffer = sortedOffers[0];
  const storeName =
    bestOffer && typeof bestOffer.store === "object"
      ? bestOffer.store.name
      : "Buy Me";
  const categorySlug =
    typeof raw.category === "object" ? raw.category.slug : raw.category;

  return {
    id: raw.id ?? raw._id ?? raw.slug,
    slug: raw.slug,
    brand: raw.brand,
    title: raw.title,
    price: raw.lowestPrice,
    storeName,
    storeCount: raw.storeCount,
    image: raw.image,
    inStock: raw.inStock,
    isNew: raw.isNewRelease,
    category: categorySlug,
  };
}

function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
}

function mapProductDetails(raw: BackendProduct): ProductDetails {
  const summary = mapProductSummary(raw);
  const sortedOffers = [...(raw.offers ?? [])].sort(
    (a, b) => a.totalPrice - b.totalPrice
  );
  const minTotal = sortedOffers[0]?.totalPrice ?? raw.lowestPrice;

  const offers: StoreOffer[] = sortedOffers.map((offer, index) => {
    const storeObj =
      typeof offer.store === "object" ? offer.store : undefined;
    const storeId = storeObj?._id ?? storeObj?.id ?? `offer-${index}`;
    return {
      id: `${storeId}-${index}`,
      storeName: storeObj?.name ?? "Store",
      itemPrice: offer.price,
      deliveryCharge: offer.deliveryCharge ?? 0,
      totalPrice: offer.totalPrice,
      inStock: offer.inStock,
      isBestPrice: offer.totalPrice === minTotal,
      storeUrl: offer.productUrl || storeObj?.websiteUrl || "#",
    };
  });

  const history = (raw.priceHistory ?? []).map((point) => ({
    date: formatShortDate(point.date),
    price: point.price,
  }));

  const rangeLabel =
    history.length >= 2
      ? `${history[0].date} - ${history[history.length - 1].date}`
      : history[0]?.date ?? "Recent";

  return {
    ...summary,
    model: raw.modelNumber || raw.slug.toUpperCase(),
    fullTitle: raw.fullTitle || raw.title,
    lowestPrice: raw.lowestPrice,
    highestPrice: raw.highestPrice,
    savings: raw.savings,
    offers,
    priceHistoryRange: rangeLabel,
    priceHistory: history,
  };
}

export async function fetchProductsList(params?: {
  q?: string;
  categorySlug?: string;
  sort?: "lowest_price" | "highest_price" | "savings" | "newest";
  inStock?: boolean;
  isNewRelease?: boolean;
  limit?: number;
}): Promise<Product[]> {
  const { data } = await apiClient.get<PaginatedResponse<BackendProduct>>(
    "/products",
    { params }
  );
  return (data.items ?? []).map(mapProductSummary);
}

export async function fetchProductBySlug(slug: string): Promise<ProductDetails> {
  const { data } = await apiClient.get<BackendProduct>(
    `/products/${encodeURIComponent(slug)}`
  );
  return mapProductDetails(data);
}

export async function fetchBestDeals(tab: DealFilterTab): Promise<DealItem[]> {
  const { data } = await apiClient.get<PaginatedResponse<DealItem>>("/deals", {
    params: { tab, limit: 20 },
  });
  return data.items ?? [];
}

export async function fetchAllCategories(): Promise<CategoryItem[]> {
  const { data } = await apiClient.get<PaginatedResponse<BackendCategory>>(
    "/categories",
    { params: { limit: 50 } }
  );
  return (data.items ?? []).map(mapCategory);
}

export async function fetchCategoryBySlug(
  slug: string
): Promise<CategoryItem> {
  const { data } = await apiClient.get<BackendCategory>(
    `/categories/${encodeURIComponent(slug)}`
  );
  return mapCategory(data);
}

export async function fetchTrackedProducts(): Promise<TrackedProductItem[]> {
  const { data } =
    await apiClient.get<TrackedProductItem[]>("/price-tracker");
  return data;
}

export async function trackProduct(
  productId: string,
  targetPrice: number
): Promise<TrackedProductItem> {
  const { data } = await apiClient.post<TrackedProductItem>("/price-tracker", {
    productId,
    targetPrice,
  });
  return data;
}

export async function updateTrackedTargetPrice(
  productId: string,
  targetPrice: number
): Promise<TrackedProductItem> {
  const { data } = await apiClient.patch<TrackedProductItem>(
    `/price-tracker/${encodeURIComponent(productId)}`,
    { targetPrice }
  );
  return data;
}

export async function untrackProduct(productId: string): Promise<void> {
  await apiClient.delete(`/price-tracker/${encodeURIComponent(productId)}`);
}

export interface NotificationsResponse {
  items: NotificationItem[];
  unreadCount: number;
}

export async function fetchNotifications(): Promise<NotificationsResponse> {
  const { data } =
    await apiClient.get<NotificationsResponse>("/notifications");
  return {
    items: data.items ?? [],
    unreadCount: data.unreadCount ?? 0,
  };
}

export async function fetchUnreadNotificationCount(): Promise<number> {
  const { data } = await apiClient.get<{ unreadCount: number }>(
    "/notifications/unread-count"
  );
  return data.unreadCount ?? 0;
}

export async function markNotificationRead(id: string): Promise<void> {
  await apiClient.patch(`/notifications/${encodeURIComponent(id)}/read`);
}

export async function markAllNotificationsRead(): Promise<void> {
  await apiClient.patch("/notifications/read-all");
}
