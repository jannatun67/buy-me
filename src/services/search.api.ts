import { Product } from "@/types/product.types";
import { ImageScanResult, SearchResponse, SortFilterType } from "@/types/search.types";

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "iphone-15-pro-max",
    brand: "Apple",
    title: "iPhone 15 Pro Max",
    price: 148500,
    storeName: "Pickaboo",
    storeCount: 6,
    image: "/images/iphone-15-pro-max.png",
    inStock: true,
    isNew: false,
    category: "smartphones",
  },
  {
    id: "2",
    slug: "macbook-air-m3",
    brand: "Apple",
    title: "MacBook Air M3",
    price: 129500,
    storeName: "Star Tech",
    storeCount: 5,
    image: "/images/macbook-air-m3.png",
    inStock: true,
    isNew: true,
    category: "laptops",
  },
  {
    id: "3",
    slug: "ipad-air-m2-11",
    brand: "Apple",
    title: 'iPad Air M2 11"',
    price: 74500,
    storeName: "Gadget & Gear",
    storeCount: 5,
    image: "/images/ipad-air-m2.png",
    inStock: true,
    isNew: true,
    category: "tablets",
  },
  {
    id: "4",
    slug: "sony-wh-1000xm5",
    brand: "Sony",
    title: "Sony WH-1000XM5",
    price: 34900,
    storeName: "Daraz",
    storeCount: 7,
    image: "/images/sony-wh-1000xm5.png",
    inStock: true,
    isNew: false,
    category: "audio",
  },
];

export async function fetchSearchResults(
  query: string,
  filter: SortFilterType
): Promise<SearchResponse> {
  // Simulate API delay
  await new Promise((res) => setTimeout(res, 200));

  let filtered = [...MOCK_PRODUCTS];

  if (filter === "in_stock") {
    filtered = filtered.filter((p) => p.inStock);
  } else if (filter === "new") {
    filtered = filtered.filter((p) => p.isNew);
  } else if (filter === "lowest_price") {
    filtered.sort((a, b) => a.price - b.price);
  }

  return {
    query,
    totalResults: 48,
    totalStores: 14,
    products: filtered,
  };
}

export async function analyzeProductImage(
  _file: File | null
): Promise<ImageScanResult> {
  // Simulate AI visual scan delay
  await new Promise((res) => setTimeout(res, 500));

  return {
    confidence: 98,
    detectedName: "Sony WH-1000XM5",
    brand: "Sony",
    model: "WH-1000XM5/B",
    matchingProducts: [
      {
        id: "4",
        slug: "sony-wh-1000xm5",
        title: "Sony WH-1000XM5 Black",
        price: 34900,
        storeCount: 7,
        image: "/images/sony-wh-1000xm5.png",
      },
    ],
  };
}
