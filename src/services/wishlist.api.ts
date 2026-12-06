import { SavedProductItem } from "@/types/product.types";

const INITIAL_SAVED_PRODUCTS: SavedProductItem[] = [
  {
    id: "1",
    slug: "iphone-15-pro-max",
    title: "iPhone 15 Pro Max 256GB",
    priceDropAmount: 3500,
    currentPrice: 148500,
    cheapestStore: "Pickaboo",
    offerCount: 6,
    image: "/images/iphone-15-pro-max.png",
  },
  {
    id: "2",
    slug: "macbook-air-m3",
    title: "MacBook Air M3 13-inch",
    priceDropAmount: 0,
    currentPrice: 129500,
    cheapestStore: "Star Tech",
    offerCount: 5,
    image: "/images/macbook-air-m3.png",
  },
  {
    id: "5",
    slug: "galaxy-s24-ultra",
    title: "Galaxy S24 Ultra 256GB",
    priceDropAmount: 2000,
    currentPrice: 124000,
    cheapestStore: "Pickaboo",
    offerCount: 4,
    image: "/images/galaxy-s24-ultra.png",
  },
];

export async function fetchSavedProducts(): Promise<SavedProductItem[]> {
  await new Promise((res) => setTimeout(res, 200));
  return INITIAL_SAVED_PRODUCTS;
}
