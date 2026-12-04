export const ROUTES = {
  HOME: "/",
  SEARCH: "/search",
  IMAGE_SEARCH: "/image-search",
  PRODUCT_DETAILS: (slug: string) => `/product/${slug}`,
  DEALS: "/deals",
  WISHLIST: "/wishlist",
} as const;
