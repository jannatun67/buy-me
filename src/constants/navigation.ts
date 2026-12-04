import { routes } from "./routes";

export interface NavigationItem {
  label: string;
  href: string;
}

export const mainNavigation: NavigationItem[] = [
  { label: "Home", href: routes.home },
  { label: "Categories", href: routes.categories },
  { label: "Deals", href: routes.deals },
  { label: "Price Tracker", href: routes.priceTracker },
];

export const accountNavigation: NavigationItem[] = [
  { label: "Wishlist", href: routes.wishlist },
  { label: "Notifications", href: routes.notifications },
  { label: "History", href: routes.history },
  { label: "Profile", href: routes.profile },
];

export const footerNavigation: NavigationItem[] = [
  { label: "About", href: routes.about },
  { label: "Contact", href: routes.contact },
  { label: "Help", href: routes.help },
];
