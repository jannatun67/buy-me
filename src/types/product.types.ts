export type DealFilterTab =
  | "todays_best"
  | "biggest_drops"
  | "cheapest"
  | "trending";

export interface DealItem {
  id: string;
  slug: string;
  title: string;
  badgeText: string; // e.g., "6% Verified Drop", "Lowest in 90d"
  storeName: string;
  currentPrice: number;
  originalPrice: number;
  storeCount: number;
  image: string;
  storeUrl: string;
  category: DealFilterTab;
}
export interface ProductListResponse {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
}

export interface SavedProductItem {
  id: string;
  slug: string;
  title: string;
  priceDropAmount: number; // e.g., 3500 means "-৳3,500", 0 means "No change"
  currentPrice: number;
  cheapestStore: string;
  offerCount: number;
  image: string;
}
export type NotificationType = "target_reached" | "price_drop" | "back_in_stock";

export type TrackingStatus = "target_reached" | "tracking_active";

export interface TrackedProductItem {
  id: string;
  slug: string;
  title: string;
  image: string;
  status: TrackingStatus;
  currentPrice: number;
  lowestPrice: number;
  highestPrice: number;
  targetPrice: number;
  priceHistory?: PriceHistoryPoint[];
}

export interface NotificationItem {
  id: string;
  productSlug: string;
  type: NotificationType;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
}

export interface TrackedProductItem {
  id: string;
  slug: string;
  title: string;
  image: string;
  status: TrackingStatus;
  currentPrice: number;
  lowestPrice: number;
  highestPrice: number;
  targetPrice: number;
  priceHistory?: PriceHistoryPoint[];
}


export interface Product {
  id: string;
  slug: string;
  brand: string;
  title: string;
  price: number;
  storeName: string;
  storeCount: number;
  image: string;
  inStock: boolean;
  isNew: boolean;
  category: string;
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
}

export type CategoryIconKey =
  | "smartphone"
  | "laptop"
  | "monitor"
  | "tablet"
  | "watch"
  | "headphones"
  | "camera"
  | "tv"
  | "refrigerator"
  | "gamepad"
  | "shirt"
  | "cpu";

export interface CategoryItem {
  id: string;
  slug: string;
  name: string;
  itemCount: number;
  iconKey: CategoryIconKey;
}

export interface StoreOffer {
  id: string;
  storeName: string;
  itemPrice: number;
  deliveryCharge: number;
  totalPrice: number;
  inStock: boolean;
  isBestPrice: boolean;
  storeUrl: string;
}

export interface ProductDetails extends Product {
  model: string;
  fullTitle: string;
  lowestPrice: number;
  highestPrice: number;
  savings: number;
  offers: StoreOffer[];
  priceHistoryRange: string;
  priceHistory: PriceHistoryPoint[];
}
