import {
  Smartphone,
  Laptop,
  Headphones,
  Watch,
} from "lucide-react";

export const categories = [
  {
    name: "Phones",
    icon: Smartphone,
  },
  {
    name: "Laptops",
    icon: Laptop,
  },
  {
    name: "Audio",
    icon: Headphones,
  },
  {
    name: "Watches",
    icon: Watch,
  },
];

export const trendingProducts = [
  {
    id: "1",
    slug: "iphone-15-pro-max",
    brand: "Apple",
    title: "iPhone 15 Pro Max",
    price: 148500,
    storeName: "Pickaboo",
    storeCount: 6,
    image: "/images/iphone.png",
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
    image: "/images/macbook.png",
    inStock: true,
    isNew: true,
    category: "laptops",
  },
  {
    id: "3",
    slug: "sony-wh-1000xm5",
    brand: "Sony",
    title: "Sony WH-1000XM5",
    price: 34900,
    storeName: "Daraz",
    storeCount: 7,
    image: "/images/headphones.png",
    inStock: true,
    isNew: false,
    category: "audio",
  },
  {
    id: "4",
    slug: "galaxy-s24-ultra",
    brand: "Samsung",
    title: "Galaxy S24 Ultra",
    price: 124000,
    storeName: "Pickaboo",
    storeCount: 4,
    image: "/images/galaxy.png",
    inStock: true,
    isNew: false,
    category: "smartphones",
  },
];