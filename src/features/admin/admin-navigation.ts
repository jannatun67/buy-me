import { ROUTES } from "@/constants/routes";

export const ADMIN_NAV_ITEMS = [
  { id: "overview", label: "Dashboard Overview", href: ROUTES.ADMIN },
  { id: "products", label: "Products", href: `${ROUTES.ADMIN}/products` },
  { id: "shops", label: "Shops", href: `${ROUTES.ADMIN}/shops` },
  { id: "product-offers", label: "Product Offers", href: `${ROUTES.ADMIN}/product-offers` },
  { id: "data-sources", label: "API & Data Sources", href: `${ROUTES.ADMIN}/data-sources` },
  { id: "price-history", label: "Price History", href: `${ROUTES.ADMIN}/price-history` },
  { id: "users", label: "Users", href: `${ROUTES.ADMIN}/users` },
  { id: "search-analytics", label: "Search Analytics", href: `${ROUTES.ADMIN}/search-analytics` },
  { id: "notifications", label: "Notifications", href: `${ROUTES.ADMIN}/notifications` },
  { id: "settings", label: "Settings", href: `${ROUTES.ADMIN}/settings` },
] as const;

export type AdminSectionId = (typeof ADMIN_NAV_ITEMS)[number]["id"];

export interface AdminSectionContent {
  description: string;
  stats: { label: string; value: string }[];
  columns: string[];
  rows: string[][];
}

export const ADMIN_SECTION_CONTENT: Partial<
  Record<AdminSectionId, AdminSectionContent>
> = {
  products: {
    description: "Manage the product catalog and review product indexing status.",
    stats: [
      { label: "Total Products", value: "14,820" },
      { label: "Indexed", value: "14,602" },
      { label: "Needs Review", value: "218" },
    ],
    columns: ["Product", "Category", "Status"],
    rows: [
      ["iPhone 15 Pro Max 256GB", "Smartphones", "Indexed"],
      ["MacBook Air M3 13-inch", "Laptops", "Indexed"],
      ["Sony WH-1000XM5", "Headphones", "Needs review"],
    ],
  },
  shops: {
    description: "Monitor connected retailers and their catalog synchronization status.",
    stats: [
      { label: "Total Shops", value: "18" },
      { label: "Active", value: "16" },
      { label: "Needs Attention", value: "2" },
    ],
    columns: ["Shop", "Last Sync", "Status"],
    rows: [
      ["Daraz", "4 minutes ago", "Healthy"],
      ["Pickaboo", "6 minutes ago", "Healthy"],
      ["Star Tech", "Rate limit 82%", "Throttled"],
    ],
  },
  "product-offers": {
    description: "Review retailer offers, availability, and verification state.",
    stats: [
      { label: "Total Offers", value: "68,490" },
      { label: "Verified", value: "65,102" },
      { label: "Out of Stock", value: "3,388" },
    ],
    columns: ["Product", "Shop", "Offer Price"],
    rows: [
      ["iPhone 15 Pro Max 256GB", "Pickaboo", "৳1,48,500"],
      ["MacBook Air M3 13-inch", "Star Tech", "৳1,29,500"],
      ["Sony WH-1000XM5", "Daraz", "৳34,900"],
    ],
  },
  "data-sources": {
    description: "Check API connectivity, sync status, and retailer data feeds.",
    stats: [
      { label: "Connected Sources", value: "18" },
      { label: "Healthy", value: "16" },
      { label: "Throttled", value: "2" },
    ],
    columns: ["Data Source", "Last Sync", "Status"],
    rows: [
      ["Daraz Feed API", "4 minutes ago", "Healthy"],
      ["Pickaboo Partner API", "6 minutes ago", "Healthy"],
      ["Star Tech Catalog Sync", "Rate limit 82%", "Throttled"],
    ],
  },
  "price-history": {
    description: "Review price tracking coverage and recent price history updates.",
    stats: [
      { label: "Tracked Products", value: "12,480" },
      { label: "Updates Today", value: "8,342" },
      { label: "Price Drops", value: "342" },
    ],
    columns: ["Product", "Current Lowest", "Recent Change"],
    rows: [
      ["iPhone 15 Pro Max 256GB", "৳1,48,500", "-৳3,500"],
      ["MacBook Air M3 13-inch", "৳1,29,500", "No change"],
      ["Sony WH-1000XM5", "৳34,900", "-৳1,200"],
    ],
  },
  users: {
    description: "Monitor user growth and account activity across BUY ME.",
    stats: [
      { label: "Total Users", value: "42,310" },
      { label: "New This Week", value: "1,284" },
      { label: "Active Today", value: "8,602" },
    ],
    columns: ["User", "Joined", "Status"],
    rows: [
      ["Rafiqul Admin", "Today", "Active"],
      ["Nusrat Jahan", "Yesterday", "Active"],
      ["Tanvir Ahmed", "Dec 8, 2026", "Active"],
    ],
  },
  "search-analytics": {
    description: "Track text and AI image search activity across Bangladesh.",
    stats: [
      { label: "Total Searches", value: "1,94,520" },
      { label: "Text Searches", value: "1,62,840" },
      { label: "AI Image Searches", value: "31,680" },
    ],
    columns: ["Popular Search", "Searches", "Lowest Offer"],
    rows: [
      ["iPhone 15 Pro Max", "4,820", "৳1,48,500"],
      ["MacBook Air M3", "3,410", "৳1,29,500"],
      ["Sony WH-1000XM5", "2,190", "৳34,900"],
    ],
  },
  notifications: {
    description: "Review recent system updates and price alert delivery activity.",
    stats: [
      { label: "Sent Today", value: "1,284" },
      { label: "Price Alerts", value: "932" },
      { label: "Delivery Rate", value: "99.4%" },
    ],
    columns: ["Notification", "Sent", "Status"],
    rows: [
      ["Target price alerts dispatched", "11 minutes ago", "Delivered"],
      ["Price drop alerts dispatched", "24 minutes ago", "Delivered"],
      ["Weekly digest sent", "1 hour ago", "Delivered"],
    ],
  },
  settings: {
    description: "Review dashboard preferences and platform configuration.",
    stats: [
      { label: "Platform", value: "BUY ME" },
      { label: "Currency", value: "BDT (৳)" },
      { label: "Region", value: "Bangladesh" },
    ],
    columns: ["Setting", "Current Value", "Status"],
    rows: [
      ["Default currency", "Bangladeshi Taka (BDT)", "Enabled"],
      ["Price alert delivery", "Email and in-app", "Enabled"],
      ["Catalog sync schedule", "Every 15 minutes", "Enabled"],
    ],
  },
};
