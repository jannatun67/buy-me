import Link from "next/link";
import {
  Activity,
  BadgeDollarSign,
  BarChart3,
  Bell,
  ExternalLink,
  LayoutDashboard,
  Package,
  PlugZap,
  Settings,
  Smartphone,
  Store,
  Tags,
  TrendingDown,
  Users,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "@/constants/routes";
import {
  ADMIN_NAV_ITEMS,
  AdminSectionId,
} from "./admin-navigation";

const sectionIcons: Record<AdminSectionId, LucideIcon> = {
  overview: LayoutDashboard,
  products: Package,
  shops: Store,
  "product-offers": BadgeDollarSign,
  "data-sources": PlugZap,
  "price-history": TrendingDown,
  users: Users,
  "search-analytics": BarChart3,
  notifications: Bell,
  settings: Settings,
};

function BrandMark() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#6C4CF1] text-white">
      <Tags className="h-4 w-4" />
    </span>
  );
}

function DesktopSidebar({ activeSection }: { activeSection: AdminSectionId }) {
  return (
    <aside className="hidden w-64 shrink-0 flex-col justify-between border-r border-[#334155] bg-[#172033] p-4 text-white md:flex">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2.5 px-2 pt-1">
          <BrandMark />
          <div>
            <span className="block text-base leading-[22px] font-semibold">
              BUY ME Admin
            </span>
            <span className="block text-xs leading-4 text-slate-400">
              Operations Console
            </span>
          </div>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Admin Navigation">
          {ADMIN_NAV_ITEMS.map(({ id, label, href }) => {
            const Icon = sectionIcons[id];
            const active = id === activeSection;
            return (
              <Link
                href={href}
                key={id}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs leading-4 font-medium transition-colors ${
                  active
                  ? "bg-[#6C4CF1] text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#334155] pt-4">
        <Link
          href={ROUTES.HOME}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs leading-4 font-medium text-slate-400 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" />
          <span>View Public Site</span>
        </Link>
      </div>
    </aside>
  );
}

function DesktopHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
      <h1 className="text-lg leading-6 font-semibold text-[#172033]">{title}</h1>
      <div className="flex items-center gap-2">
        <span className="hidden items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3 py-1 text-[11px] leading-[14px] font-semibold text-[#14532D] sm:inline-flex">
          <Activity className="h-3.5 w-3.5" />
          All Syncs Healthy
        </span>
        <div className="flex items-center gap-2 border-l border-[#E2E8F0] pl-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F1FF] text-xs font-medium text-[#532CD8]">
            RA
          </span>
          <span className="hidden text-xs leading-4 font-medium text-[#172033] sm:inline">
            Rafiqul Admin
          </span>
        </div>
      </div>
    </header>
  );
}

function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-[#172033] px-4 text-white md:hidden">
      <div className="flex items-center gap-2.5">
        <BrandMark />
        <span className="text-base leading-[22px] font-semibold">
          BUY ME Admin
        </span>
      </div>
      <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D]">
        16/18 Live
      </span>
    </header>
  );
}

function MobileNavigation({
  activeSection,
}: {
  activeSection: AdminSectionId | "app";
}) {
  const items = [
    { label: "Overview", href: ROUTES.ADMIN, icon: LayoutDashboard, id: "overview" },
    { label: "Products", href: `${ROUTES.ADMIN}/products`, icon: Package, id: "products" },
    { label: "Offers", href: `${ROUTES.ADMIN}/product-offers`, icon: BadgeDollarSign, id: "product-offers" },
    { label: "App", href: `${ROUTES.ADMIN}/app`, icon: Smartphone, id: "app" },
  ] as const;

  return (
    <nav
      aria-label="Admin Navigation"
      className="fixed right-0 bottom-0 left-0 z-40 mx-auto grid w-full max-w-md grid-cols-4 border-t border-[#E2E8F0] bg-white px-2 py-2 md:hidden"
    >
      {items.map(({ label, href, icon: Icon, id }) => {
        const active = id === activeSection;
        return (
          <Link
            href={href}
            key={id}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 ${
              active ? "text-[#532CD8]" : "text-[#475569]"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-[11px] leading-[14px] font-semibold tracking-[0.2px]">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminLayout({
  children,
  activeSection = "overview",
  mobileActiveSection,
  headerTitle,
  mobileHeader,
  desktopHeader,
}: {
  children: React.ReactNode;
  activeSection?: AdminSectionId;
  mobileActiveSection?: AdminSectionId | "app";
  headerTitle?: string;
  mobileHeader?: React.ReactNode;
  desktopHeader?: React.ReactNode;
}) {
  const activeItem = ADMIN_NAV_ITEMS.find((item) => item.id === activeSection);
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md bg-[#F8FAFC] md:mx-0 md:max-w-none">
      <DesktopSidebar activeSection={activeSection} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="md:hidden">{mobileHeader ?? <MobileHeader />}</div>
        <div className="hidden md:block">
          {desktopHeader ?? (
            <DesktopHeader
              title={headerTitle ?? activeItem?.label ?? "Dashboard Overview"}
            />
          )}
        </div>
        {children}
      </div>
      <MobileNavigation activeSection={mobileActiveSection ?? activeSection} />
    </div>
  );
}
