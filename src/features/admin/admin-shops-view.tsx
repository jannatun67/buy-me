"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  BadgeDollarSign,
  Check,
  Plus,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { AdminLayout } from "./admin-layout";
import { formatBDTPrice } from "@/lib/format-price";

type ConnectionStatus = "Connected" | "Throttled" | "Disconnected";
type ShopStatus = "Active" | "Inactive";

type Shop = {
  id: string;
  initials: string;
  name: string;
  domain: string;
  source: string;
  connection: ConnectionStatus;
  offers: number;
  status: ShopStatus;
};

type OfferStock = "In Stock" | "Low Stock" | "Out of Stock";

type Offer = {
  id: string;
  product: string;
  shop: string;
  updated: string;
  stock: OfferStock;
  price: number;
  delivery: number;
  storeUrl: string;
  desktopOnly?: boolean;
};

type ShopForm = Omit<Shop, "id" | "initials">;

const initialShops: Shop[] = [
  {
    id: "daraz",
    initials: "DZ",
    name: "Daraz Bangladesh",
    domain: "daraz.com.bd",
    source: "Partner Feed API",
    connection: "Connected",
    offers: 28410,
    status: "Active",
  },
  {
    id: "pickaboo",
    initials: "PK",
    name: "Pickaboo",
    domain: "pickaboo.com",
    source: "REST Webhook",
    connection: "Connected",
    offers: 12680,
    status: "Active",
  },
  {
    id: "star-tech",
    initials: "ST",
    name: "Star Tech",
    domain: "startech.com.bd",
    source: "Catalog XML Sync",
    connection: "Throttled",
    offers: 15920,
    status: "Active",
  },
  {
    id: "ryans",
    initials: "RY",
    name: "Ryans Computers",
    domain: "ryans.com",
    source: "Scheduled Scraper",
    connection: "Connected",
    offers: 7410,
    status: "Active",
  },
  {
    id: "gadget-gear",
    initials: "GG",
    name: "Gadget & Gear",
    domain: "gadgetandgear.com",
    source: "JSON Feed",
    connection: "Disconnected",
    offers: 4070,
    status: "Inactive",
  },
];

const initialOffers: Offer[] = [
  {
    id: "iphone-pickaboo",
    product: "iPhone 15 Pro Max 256GB",
    shop: "Pickaboo",
    updated: "Updated 4m ago",
    stock: "In Stock",
    price: 148500,
    delivery: 0,
    storeUrl: "https://pickaboo.com",
  },
  {
    id: "iphone-daraz-mall",
    product: "iPhone 15 Pro Max 256GB",
    shop: "Daraz Mall",
    updated: "Updated 6m ago",
    stock: "In Stock",
    price: 149900,
    delivery: 120,
    storeUrl: "https://www.daraz.com.bd",
    desktopOnly: true,
  },
  {
    id: "macbook-star-tech",
    product: "MacBook Air M3 13-inch",
    shop: "Star Tech",
    updated: "Updated 12m ago",
    stock: "Low Stock",
    price: 129500,
    delivery: 0,
    storeUrl: "https://www.startech.com.bd",
  },
  {
    id: "sony-gadget-gear",
    product: "Sony WH-1000XM5",
    shop: "Gadget & Gear",
    updated: "Updated 2h ago",
    stock: "Out of Stock",
    price: 35400,
    delivery: 100,
    storeUrl: "https://gadgetandgear.com",
  },
];

const emptyShop: ShopForm = {
  name: "",
  domain: "",
  source: "Partner Feed API",
  connection: "Connected",
  offers: 0,
  status: "Active",
};

function ConnectionBadge({ status }: { status: ConnectionStatus }) {
  const styles: Record<ConnectionStatus, string> = {
    Connected: "bg-[#DCFCE7] text-[#14532D]",
    Throttled: "bg-[#FEF3C7] text-[#78350F]",
    Disconnected: "bg-[#FEE2E2] text-[#991B1B]",
  };
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function ShopStatusBadge({ status }: { status: ShopStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${
        status === "Active"
          ? "bg-[#DCFCE7] text-[#14532D]"
          : "bg-[#F1F5F9] text-[#475569]"
      }`}
    >
      {status}
    </span>
  );
}

function OfferStockBadge({ stock }: { stock: OfferStock }) {
  const styles: Record<OfferStock, string> = {
    "In Stock": "bg-[#DCFCE7] text-[#14532D]",
    "Low Stock": "bg-[#FEF3C7] text-[#78350F]",
    "Out of Stock": "bg-[#FEE2E2] text-[#991B1B]",
  };
  return (
    <span
      className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${styles[stock]}`}
    >
      {stock}
    </span>
  );
}

function ShopEditor({
  value,
  onClose,
  onSave,
}: {
  value: ShopForm;
  onClose: () => void;
  onSave: (shop: ShopForm) => void;
}) {
  const [form, setForm] = useState(value);
  const update = <K extends keyof ShopForm>(key: K, next: ShopForm[K]) =>
    setForm((current) => ({ ...current, [key]: next }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(form);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="shop-editor-title"
        onSubmit={submit}
        className="w-full max-w-lg space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2
            id="shop-editor-title"
            className="text-lg leading-6 font-semibold text-[#172033]"
          >
            {value.name ? "Edit Shop" : "Add Shop"}
          </h2>
          <button
            type="button"
            aria-label="Close shop form"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Shop name
            <input
              required
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Website URL
            <input
              required
              value={form.domain}
              onChange={(event) => update("domain", event.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Data source
            <input
              required
              value={form.source}
              onChange={(event) => update("source", event.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Tracked offers
            <input
              type="number"
              min="0"
              value={form.offers}
              onChange={(event) => update("offers", Number(event.target.value))}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            API connection
            <select
              value={form.connection}
              onChange={(event) =>
                update("connection", event.target.value as ConnectionStatus)
              }
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            >
              <option>Connected</option>
              <option>Throttled</option>
              <option>Disconnected</option>
            </select>
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Status
            <select
              value={form.status}
              onChange={(event) => update("status", event.target.value as ShopStatus)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </label>
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm font-medium text-[#475569]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#532CD8] px-3 py-2 text-sm font-medium text-white"
          >
            Save Shop
          </button>
        </div>
      </form>
    </div>
  );
}

function OfferPriceEditor({
  offer,
  onClose,
  onSave,
}: {
  offer: Offer;
  onClose: () => void;
  onSave: (price: number, delivery: number) => void;
}) {
  const [price, setPrice] = useState(String(offer.price));
  const [delivery, setDelivery] = useState(String(offer.delivery));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(Number(price), Number(delivery));
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="offer-editor-title"
        onSubmit={submit}
        className="w-full max-w-sm space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2
              id="offer-editor-title"
              className="text-lg leading-6 font-semibold text-[#172033]"
            >
              Edit Offer Price
            </h2>
            <p className="mt-1 text-xs text-[#64748B]">{offer.product}</p>
          </div>
          <button
            type="button"
            aria-label="Close offer editor"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <label className="block space-y-1 text-xs font-medium text-[#475569]">
          Price (BDT)
          <input
            required
            type="number"
            min="0"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
          />
        </label>
        <label className="block space-y-1 text-xs font-medium text-[#475569]">
          Delivery (BDT)
          <input
            required
            type="number"
            min="0"
            value={delivery}
            onChange={(event) => setDelivery(event.target.value)}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
          />
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm font-medium text-[#475569]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#532CD8] px-3 py-2 text-sm font-medium text-white"
          >
            Save Price
          </button>
        </div>
      </form>
    </div>
  );
}

export function AdminShopsView({
  mode = "shops",
}: {
  mode?: "shops" | "offers";
}) {
  const isShopManagement = mode === "shops";
  const [shops, setShops] = useState(initialShops);
  const [offers, setOffers] = useState(initialOffers);
  const [search, setSearch] = useState("");
  const [shopFilter, setShopFilter] = useState("All Shops");
  const [stockFilter, setStockFilter] = useState("All Stock States");
  const [shopEditor, setShopEditor] = useState<{
    id?: string;
    value: ShopForm;
  } | null>(null);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [synced, setSynced] = useState(false);

  const filteredOffers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return offers.filter(
      (offer) =>
        (!query ||
          offer.product.toLowerCase().includes(query) ||
          offer.shop.toLowerCase().includes(query)) &&
        (shopFilter === "All Shops" ||
          offer.shop.toLowerCase().includes(shopFilter.toLowerCase())) &&
        (stockFilter === "All Stock States" || offer.stock === stockFilter),
    );
  }, [offers, search, shopFilter, stockFilter]);

  const mobileOffers = filteredOffers.filter((offer) => !offer.desktopOnly);

  const openShopEditor = (shop?: Shop) => {
    setShopEditor({
      id: shop?.id,
      value: shop
        ? {
            name: shop.name,
            domain: shop.domain,
            source: shop.source,
            connection: shop.connection,
            offers: shop.offers,
            status: shop.status,
          }
        : emptyShop,
    });
  };

  const saveShop = (value: ShopForm) => {
    const initials = value.name
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    if (shopEditor?.id) {
      setShops((current) =>
        current.map((shop) =>
          shop.id === shopEditor.id ? { ...shop, ...value, initials } : shop,
        ),
      );
    } else {
      setShops((current) => [
        ...current,
        { id: `shop-${Date.now()}`, initials, ...value },
      ]);
    }
    setShopEditor(null);
  };

  const saveOfferPrice = (price: number, delivery: number) => {
    if (!editingOffer) return;
    setOffers((current) =>
      current.map((offer) =>
        offer.id === editingOffer.id ? { ...offer, price, delivery } : offer,
      ),
    );
    setEditingOffer(null);
  };

  return (
    <AdminLayout
      activeSection={isShopManagement ? "shops" : "product-offers"}
      mobileActiveSection="product-offers"
      headerTitle={
        isShopManagement
          ? "Shop Management"
          : "Product Offers & Price Verification"
      }
      mobileHeader={
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-[#172033] px-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#6C4CF1] text-white">
              <BadgeDollarSign className="h-4 w-4" />
            </span>
            <span className="text-base leading-[22px] font-semibold">
              Product Offers
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSynced(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#6C4CF1] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-white"
          >
            {synced ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            {synced ? "Synced" : "Sync"}
          </button>
        </header>
      }
      desktopHeader={
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <h1 className="text-lg leading-6 font-semibold text-[#172033]">
              {isShopManagement
                ? "Shop Management"
                : "Product Offers & Price Verification"}
            </h1>
            {isShopManagement ? (
              <span className="hidden whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D] tabular-nums sm:inline-flex">
                16 Active Merchants
              </span>
            ) : (
              <span className="hidden whitespace-nowrap rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#475569] tabular-nums sm:inline-flex">
                68,490 Live Offers
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              isShopManagement ? openShopEditor() : setSynced(true)
            }
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#532CD8] px-4 py-2 text-xs leading-4 font-semibold text-white transition-colors hover:bg-[#6C4CF1]"
          >
            {isShopManagement ? (
              <>
                <Plus className="h-4 w-4" />
                <span>Add Shop</span>
              </>
            ) : (
              <>
                {synced ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <RefreshCw className="h-4 w-4" />
                )}
                <span>{synced ? "Synced" : "Sync All Offers"}</span>
              </>
            )}
          </button>
        </header>
      }
    >
      <main className="flex-1 px-4 py-4 pb-24 md:flex md:flex-col md:gap-6 md:p-6">
        {!isShopManagement && (
          <section className="hidden flex-col items-stretch justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-white p-4 md:flex md:flex-row md:items-center">
            <label className="relative w-full max-w-md flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                aria-label="Search product offers"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search product or shop offer..."
                className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-sm leading-5 text-[#172033] placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
              />
            </label>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter by Shop"
                value={shopFilter}
                onChange={(event) => setShopFilter(event.target.value)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs leading-4 font-medium text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
              >
                <option>All Shops</option>
                <option>Daraz</option>
                <option>Pickaboo</option>
                <option>Star Tech</option>
                <option>Ryans</option>
              </select>
              <select
                aria-label="Filter by Availability"
                value={stockFilter}
                onChange={(event) => setStockFilter(event.target.value)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs leading-4 font-medium text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
              >
                <option>All Stock States</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Out of Stock</option>
              </select>
            </div>
          </section>
        )}
        {isShopManagement ? (
          <section
            aria-label="Shop management"
            className="hidden overflow-hidden rounded-lg border border-[#E2E8F0] bg-white md:block"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <tr>
                  {[
                    "Shop",
                    "Website URL",
                    "Data Source",
                    "API Connection",
                    "Tracked Offers",
                    "Status",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`px-4 py-3 text-xs leading-4 font-semibold text-[#475569] ${
                        heading === "Actions" ? "text-right" : ""
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {shops.map((shop) => (
                  <tr key={shop.id}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm leading-5 font-semibold ${
                            shop.status === "Active"
                              ? "bg-[#F4F1FF] text-[#3B1FA8]"
                              : "bg-[#F1F5F9] text-[#475569]"
                          }`}
                        >
                          {shop.initials}
                        </span>
                        <span className="text-sm leading-5 font-semibold text-[#172033]">
                          {shop.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[13px] leading-[18px] font-medium text-[#475569]">
                      {shop.domain}
                    </td>
                    <td className="px-4 py-3.5 text-sm leading-5 text-[#172033]">
                      {shop.source}
                    </td>
                    <td className="px-4 py-3.5">
                      <ConnectionBadge status={shop.connection} />
                    </td>
                    <td className="px-4 py-3.5 text-sm leading-5 text-[#172033] tabular-nums">
                      {shop.offers.toLocaleString("en-US")}
                    </td>
                    <td className="px-4 py-3.5">
                      <ShopStatusBadge status={shop.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => openShopEditor(shop)}
                        className="whitespace-nowrap rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-[#172033] hover:bg-[#F1F5F9]"
                      >
                        Edit Shop
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </section>
        ) : (
          <section
            aria-label="Product offers"
            className="hidden overflow-hidden rounded-lg border border-[#E2E8F0] bg-white md:block"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1120px] border-collapse text-left">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <tr>
                    {[
                      "Product Name",
                      "Shop",
                      "Product Price",
                      "Delivery",
                      "Total Price",
                      "Availability",
                      "Last Updated",
                      "Actions",
                    ].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className={`px-4 py-3 text-xs leading-4 font-semibold text-[#475569] ${
                          heading === "Actions" ? "text-right" : ""
                        }`}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredOffers.map((offer) => (
                    <tr key={offer.id}>
                      <td className="px-4 py-3 text-sm leading-5 font-semibold text-[#172033]">
                        {offer.product}
                      </td>
                      <td className="px-4 py-3 text-sm leading-5 text-[#172033]">
                        {offer.shop}
                      </td>
                      <td className="px-4 py-3 text-sm leading-5 text-[#172033] tabular-nums">
                        {formatBDTPrice(offer.price)}
                      </td>
                      <td
                        className={`px-4 py-3 text-sm leading-5 tabular-nums ${
                          offer.delivery === 0
                            ? "text-[#006027]"
                            : "text-[#172033]"
                        }`}
                      >
                        {offer.delivery === 0
                          ? "Free"
                          : formatBDTPrice(offer.delivery)}
                      </td>
                      <td
                        className={`px-4 py-3 text-sm leading-5 font-semibold tabular-nums ${
                          offer.stock === "Out of Stock"
                            ? "text-[#172033]"
                            : "text-[#006027]"
                        }`}
                      >
                        {formatBDTPrice(offer.price + offer.delivery)}
                      </td>
                      <td className="px-4 py-3">
                        <OfferStockBadge stock={offer.stock} />
                      </td>
                      <td className="px-4 py-3 text-xs leading-4 text-[#64748B]">
                        {offer.updated.replace(/^Updated\s+/i, "")}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <a
                            href={offer.storeUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[11px] leading-[14px] font-semibold text-[#532CD8] hover:underline"
                          >
                            URL
                          </a>
                          <button
                            type="button"
                            onClick={() => setEditingOffer(offer)}
                            className="whitespace-nowrap rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-[11px] leading-[14px] font-semibold text-[#172033] hover:bg-[#F1F5F9]"
                          >
                            Edit Price
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredOffers.length === 0 && (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-4 py-10 text-center text-sm text-[#475569]"
                      >
                        No offers match these filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section
          aria-label="Product offers"
          className="flex flex-col gap-3 md:hidden"
        >
          <label className="relative block">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              aria-label="Search offers"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search product or shop..."
              className="w-full rounded-lg border border-[#E2E8F0] bg-white py-2.5 pr-3 pl-9 text-sm leading-5 text-[#172033] placeholder:text-[#64748B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
            />
          </label>

          {mobileOffers.map((offer) => {
            const total = offer.price + offer.delivery;
            return (
              <article
                key={offer.id}
                className="flex flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-sm leading-5 font-semibold text-[#172033]">
                      {offer.product}
                    </h2>
                    <p className="text-xs leading-4 text-[#64748B]">
                      {offer.shop} · {offer.updated}
                    </p>
                  </div>
                  <OfferStockBadge stock={offer.stock} />
                </div>
                <div className="grid grid-cols-3 gap-2 border-t border-[#E2E8F0] pt-2">
                  <div>
                    <span className="block text-[11px] leading-[14px] font-semibold text-[#64748B]">
                      Price
                    </span>
                    <span className="text-xs leading-4 text-[#172033] tabular-nums">
                      {formatBDTPrice(offer.price)}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] leading-[14px] font-semibold text-[#64748B]">
                      Delivery
                    </span>
                    <span
                      className={`text-xs leading-4 tabular-nums ${
                        offer.delivery === 0
                          ? "text-[#006027]"
                          : "text-[#172033]"
                      }`}
                    >
                      {offer.delivery === 0
                        ? "Free"
                        : formatBDTPrice(offer.delivery)}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11px] leading-[14px] font-semibold text-[#64748B]">
                      Total
                    </span>
                    <span
                      className={`text-sm leading-5 font-semibold tabular-nums ${
                        offer.stock !== "Out of Stock"
                          ? "text-[#006027]"
                          : "text-[#172033]"
                      }`}
                    >
                      {formatBDTPrice(total)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-end gap-3 pt-1">
                  <a
                    href={offer.storeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] leading-[14px] font-semibold text-[#532CD8]"
                  >
                    Store URL
                  </a>
                  <button
                    type="button"
                    onClick={() => setEditingOffer(offer)}
                    className="rounded-lg border border-[#E2E8F0] px-2.5 py-1 text-[11px] leading-[14px] font-semibold text-[#172033]"
                  >
                    Edit Price
                  </button>
                </div>
              </article>
            );
          })}
          {mobileOffers.length === 0 && (
            <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-white px-4 py-8 text-center text-sm text-[#64748B]">
              No matching offers found.
            </div>
          )}
        </section>
      </main>
      {shopEditor && (
        <ShopEditor
          value={shopEditor.value}
          onClose={() => setShopEditor(null)}
          onSave={saveShop}
        />
      )}
      {editingOffer && (
        <OfferPriceEditor
          offer={editingOffer}
          onClose={() => setEditingOffer(null)}
          onSave={saveOfferPrice}
        />
      )}
    </AdminLayout>
  );
}
