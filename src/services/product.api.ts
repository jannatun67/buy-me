import { CategoryItem, DealFilterTab, DealItem, NotificationItem, ProductDetails, TrackedProductItem } from "@/types/product.types";

export async function fetchProductBySlug(
  slug: string
): Promise<ProductDetails> {
  // Simulate API delay
  await new Promise((res) => setTimeout(res, 250));

  return {
    id: "1",
    slug,
    brand: "Apple",
    model: "Model A2849",
    title: "iPhone 15 Pro Max",
    fullTitle: "iPhone 15 Pro Max 256GB",
    price: 148500,
    lowestPrice: 148500,
    highestPrice: 156120,
    savings: 7620,
    storeName: "Pickaboo",
    storeCount: 6,
    image: "/images/iphone-15-pro-max.png",
    inStock: true,
    isNew: false,
    category: "smartphones",
    offers: [
      {
        id: "offer-1",
        storeName: "Pickaboo",
        itemPrice: 148500,
        deliveryCharge: 0,
        totalPrice: 148500,
        inStock: true,
        isBestPrice: true,
        storeUrl: "https://www.pickaboo.com",
      },
      {
        id: "offer-2",
        storeName: "Gadget & Gear",
        itemPrice: 149900,
        deliveryCharge: 60,
        totalPrice: 149960,
        inStock: true,
        isBestPrice: false,
        storeUrl: "https://gadgetandgear.com",
      },
      {
        id: "offer-3",
        storeName: "Star Tech",
        itemPrice: 151500,
        deliveryCharge: 100,
        totalPrice: 151600,
        inStock: true,
        isBestPrice: false,
        storeUrl: "https://www.startech.com.bd",
      },
    ],
    priceHistoryRange: "Sep-Dec",
    priceHistory: [
      { date: "Sep 01", price: 155000 },
      { date: "Sep 25", price: 153800 },
      { date: "Oct 18", price: 155600 },
      { date: "Nov 10", price: 151800 },
      { date: "Nov 28", price: 150100 },
      { date: "Dec 04", price: 148500 },
    ],
  };
}

const MOCK_DEALS: DealItem[] = [
  {
    id: "deal-1",
    slug: "asus-rog-zephyrus-g16",
    title: "ASUS ROG Zephyrus G16",
    badgeText: "6% Verified Drop",
    storeName: "Star Tech",
    currentPrice: 189000,
    originalPrice: 201000,
    storeCount: 4,
    image: "/images/asus-rog-zephyrus-g16.png",
    storeUrl: "https://www.startech.com.bd",
    category: "todays_best",
  },
  {
    id: "deal-2",
    slug: "ipad-air-m2-11",
    title: 'Apple iPad Air M2 11"',
    badgeText: "7% Verified Drop",
    storeName: "Gadget & Gear",
    currentPrice: 74500,
    originalPrice: 80000,
    storeCount: 5,
    image: "/images/ipad-air-m2.png",
    storeUrl: "https://gadgetandgear.com",
    category: "biggest_drops",
  },
  {
    id: "deal-3",
    slug: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5 ANC",
    badgeText: "Lowest in 90d",
    storeName: "Daraz",
    currentPrice: 34900,
    originalPrice: 38500,
    storeCount: 7,
    image: "/images/sony-wh-1000xm5.png",
    storeUrl: "https://www.daraz.com.bd",
    category: "cheapest",
  },
];

export async function fetchBestDeals(
  tab: DealFilterTab
): Promise<DealItem[]> {
  await new Promise((res) => setTimeout(res, 200));

  if (tab === "todays_best") {
    return MOCK_DEALS;
  }

  if (tab === "cheapest") {
    return [...MOCK_DEALS].sort((a, b) => a.currentPrice - b.currentPrice);
  }

  return MOCK_DEALS.filter((d) => d.category === tab || tab === "trending");
}

const MOCK_TRACKED_PRODUCTS: TrackedProductItem[] = [
  {
    id: "1",
    slug: "iphone-15-pro-max",
    title: "iPhone 15 Pro Max 256GB",
    image: "/images/iphone-15-pro-max.png",
    status: "target_reached",
    currentPrice: 148500,
    lowestPrice: 148500,
    highestPrice: 158000,
    targetPrice: 150000,
    priceHistory: [
      { date: "Sep 15", price: 156000 },
      { date: "Oct 05", price: 154500 },
      { date: "Oct 25", price: 155200 },
      { date: "Nov 15", price: 151500 },
      { date: "Dec 06", price: 148500 },
    ],
  },
  {
    id: "4",
    slug: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5 ANC",
    image: "/images/sony-wh-1000xm5.png",
    status: "tracking_active",
    currentPrice: 34900,
    lowestPrice: 33500,
    highestPrice: 38500,
    targetPrice: 32000,
  },
];

export async function fetchTrackedProducts(): Promise<TrackedProductItem[]> {
  await new Promise((res) => setTimeout(res, 200));
  return MOCK_TRACKED_PRODUCTS;
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif-1",
    productSlug: "iphone-15-pro-max",
    type: "target_reached",
    title: "Target Price Reached",
    description: "iPhone 15 Pro Max dropped to ৳1,48,500 at Pickaboo.",
    timestamp: "12 mins ago",
    isRead: false,
  },
  {
    id: "notif-2",
    productSlug: "galaxy-s24-ultra",
    type: "price_drop",
    title: "Price Dropped ৳2,000",
    description: "Galaxy S24 Ultra is now ৳1,24,000 at Pickaboo.",
    timestamp: "2 hours ago",
    isRead: false,
  },
  {
    id: "notif-3",
    productSlug: "sony-wh-1000xm5",
    type: "back_in_stock",
    title: "Back in Stock",
    description: "Sony WH-1000XM5 is available again at Star Tech.",
    timestamp: "Yesterday",
    isRead: true,
  },
];

export async function fetchNotifications(): Promise<NotificationItem[]> {
  await new Promise((res) => setTimeout(res, 200));
  return MOCK_NOTIFICATIONS;
}

const MOCK_CATEGORIES: CategoryItem[] = [
  {
    id: "cat-1",
    slug: "smartphones",
    name: "Smartphones",
    itemCount: 1240,
    iconKey: "smartphone",
  },
  {
    id: "cat-2",
    slug: "laptops",
    name: "Laptops",
    itemCount: 860,
    iconKey: "laptop",
  },
  {
    id: "cat-3",
    slug: "computers",
    name: "Computers",
    itemCount: 740,
    iconKey: "monitor",
  },
  {
    id: "cat-4",
    slug: "tablets",
    name: "Tablets",
    itemCount: 310,
    iconKey: "tablet",
  },
  {
    id: "cat-5",
    slug: "smart-watches",
    name: "Smart Watches",
    itemCount: 490,
    iconKey: "watch",
  },
  {
    id: "cat-6",
    slug: "headphones",
    name: "Headphones",
    itemCount: 540,
    iconKey: "headphones",
  },
  {
    id: "cat-7",
    slug: "cameras",
    name: "Cameras",
    itemCount: 220,
    iconKey: "camera",
  },
  {
    id: "cat-8",
    slug: "tvs",
    name: "TVs",
    itemCount: 390,
    iconKey: "tv",
  },
  {
    id: "cat-9",
    slug: "appliances",
    name: "Appliances",
    itemCount: 610,
    iconKey: "refrigerator",
  },
  {
    id: "cat-10",
    slug: "gaming",
    name: "Gaming",
    itemCount: 620,
    iconKey: "gamepad",
  },
  {
    id: "cat-11",
    slug: "fashion",
    name: "Fashion",
    itemCount: 1980,
    iconKey: "shirt",
  },
  {
    id: "cat-12",
    slug: "electronics",
    name: "Electronics",
    itemCount: 940,
    iconKey: "cpu",
  },
];

export async function fetchAllCategories(): Promise<CategoryItem[]> {
  await new Promise((res) => setTimeout(res, 150));
  return MOCK_CATEGORIES;
}
