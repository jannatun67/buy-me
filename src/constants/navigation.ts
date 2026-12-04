import { Home, Search, Camera, Percent, Heart } from "lucide-react";
import { ROUTES } from "./routes";

export const BOTTOM_NAV_ITEMS = [
  { label: "Home", href: ROUTES.HOME, icon: Home },
  { label: "Search", href: ROUTES.SEARCH, icon: Search },
  { label: "Scan", href: ROUTES.IMAGE_SEARCH, icon: Camera, isCenter: true },
  { label: "Deals", href: ROUTES.DEALS, icon: Percent },
  { label: "Saved", href: ROUTES.WISHLIST, icon: Heart },
];
