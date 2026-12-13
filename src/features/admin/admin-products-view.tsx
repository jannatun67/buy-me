"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { AdminLayout } from "./admin-layout";
import { ProductImage } from "@/components/ui/product-image";
import { formatBDTPrice } from "@/lib/format-price";

type ProductStatus = "Active" | "Needs Review" | "Draft";
type StatusFilter = "all" | "active" | "review" | "draft";
type ProductRecord = {
  id: string;
  name: string;
  mobileName: string;
  brand: string;
  category: string;
  sku: string;
  mobileModel: string;
  price: number;
  offers: number;
  status: ProductStatus;
  image: string;
};
type ProductFormState = Omit<ProductRecord, "id" | "image">;

const initialProducts: ProductRecord[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max 256GB",
    mobileName: "iPhone 15 Pro Max 256GB",
    brand: "Apple",
    category: "Smartphones",
    sku: "A2849-256",
    mobileModel: "A2849",
    price: 148500,
    offers: 6,
    status: "Active",
    image: "/images/iphone-15-pro-max.png",
  },
  {
    id: "macbook-air-m3",
    name: "MacBook Air M3 13-inch 8/256GB",
    mobileName: "MacBook Air M3 13-inch",
    brand: "Apple",
    category: "Laptops",
    sku: "MRXN3-LL/A",
    mobileModel: "MRXN3",
    price: 129500,
    offers: 5,
    status: "Active",
    image: "/images/macbook-air-m3.png",
  },
  {
    id: "galaxy-s24-ultra",
    name: "Samsung Galaxy S24 Ultra 12/256GB",
    mobileName: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Smartphones",
    sku: "SM-S928B",
    mobileModel: "SM-S928B",
    price: 118900,
    offers: 5,
    status: "Active",
    image: "/images/galaxy-s24-ultra.png",
  },
  {
    id: "sony-wh-1000xm5",
    name: "Sony WH-1000XM5 Wireless ANC",
    mobileName: "Sony WH-1000XM5 ANC",
    brand: "Sony",
    category: "Audio & Headphones",
    sku: "WH1000XM5/B",
    mobileModel: "WH1000XM5",
    price: 34900,
    offers: 4,
    status: "Needs Review",
    image: "/images/sony-wh-1000xm5.png",
  },
  {
    id: "asus-rog-zephyrus-g16",
    name: "ASUS ROG Zephyrus G16 OLED",
    mobileName: "ASUS ROG Zephyrus G16 OLED",
    brand: "ASUS",
    category: "Laptops",
    sku: "GU605MI-QR0",
    mobileModel: "GU605MI",
    price: 215000,
    offers: 3,
    status: "Active",
    image: "/images/asus-rog-zephyrus-g16.png",
  },
];

function isProductRecord(value: unknown): value is ProductRecord {
  if (typeof value !== "object" || value === null) return false;
  const product = value as Record<string, unknown>;
  return (
    typeof product.id === "string" &&
    typeof product.name === "string" &&
    typeof product.mobileName === "string" &&
    typeof product.brand === "string" &&
    typeof product.category === "string" &&
    typeof product.sku === "string" &&
    typeof product.mobileModel === "string" &&
    typeof product.price === "number" &&
    typeof product.offers === "number" &&
    ["Active", "Needs Review", "Draft"].includes(String(product.status)) &&
    typeof product.image === "string"
  );
}

const defaultForm: ProductFormState = {
  name: "",
  mobileName: "",
  brand: "",
  category: "Smartphones",
  sku: "",
  mobileModel: "",
  price: 0,
  offers: 0,
  status: "Active",
};

function ProductStatusBadge({
  status,
  compact = false,
}: {
  status: ProductStatus;
  compact?: boolean;
}) {
  const isReview = status === "Needs Review";
  const isDraft = status === "Draft";
  return (
    <span
      className={`inline-flex shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold ${
        isReview
          ? "bg-[#FEF3C7] text-[#78350F]"
          : isDraft
            ? "bg-[#F1F5F9] text-[#475569]"
            : "bg-[#DCFCE7] text-[#14532D]"
      }`}
    >
      {compact && isReview ? "Review" : status}
    </span>
  );
}

function ProductEditor({
  initialValue,
  onClose,
  onSave,
}: {
  initialValue: ProductFormState;
  onClose: () => void;
  onSave: (value: ProductFormState) => void;
}) {
  const [form, setForm] = useState(initialValue);
  const setField = <K extends keyof ProductFormState>(
    key: K,
    value: ProductFormState[K],
  ) => setForm((current) => ({ ...current, [key]: value }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-editor-title"
        className="w-full max-w-lg space-y-4 rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2
            id="product-editor-title"
            className="text-lg leading-6 font-semibold text-[#172033]"
          >
            {initialValue.name ? "Edit Product" : "Add Product"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product form"
            className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs font-medium text-[#475569] sm:col-span-2">
            Product name
            <input
              required
              value={form.name}
              onChange={(event) => {
                setField("name", event.target.value);
                setField("mobileName", event.target.value);
              }}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Brand
            <input
              required
              value={form.brand}
              onChange={(event) => setField("brand", event.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Category
            <select
              value={form.category}
              onChange={(event) => setField("category", event.target.value)}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            >
              <option>Smartphones</option>
              <option>Laptops</option>
              <option>Audio &amp; Headphones</option>
              <option>Tablets</option>
            </select>
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Model / SKU
            <input
              required
              value={form.sku}
              onChange={(event) => {
                setField("sku", event.target.value);
                setField("mobileModel", event.target.value);
              }}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Lowest price (BDT)
            <input
              type="number"
              min="0"
              required
              value={form.price || ""}
              onChange={(event) => setField("price", Number(event.target.value))}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Offers
            <input
              type="number"
              min="0"
              value={form.offers}
              onChange={(event) => setField("offers", Number(event.target.value))}
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            />
          </label>
          <label className="space-y-1 text-xs font-medium text-[#475569]">
            Status
            <select
              value={form.status}
              onChange={(event) =>
                setField("status", event.target.value as ProductStatus)
              }
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#172033]"
            >
              <option>Active</option>
              <option>Needs Review</option>
              <option>Draft</option>
            </select>
          </label>
        </div>

        <div className="flex justify-end gap-2 border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm font-medium text-[#172033]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-lg bg-[#532CD8] px-3.5 py-2 text-sm font-medium text-white"
          >
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}

export function AdminProductsView() {
  const [products, setProducts] = useState(initialProducts);
  const [storageError, setStorageError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [brand, setBrand] = useState("All Brands");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductRecord | null>(null);
  const [formValue, setFormValue] = useState<ProductFormState>(defaultForm);
  const [deletingProduct, setDeletingProduct] = useState<ProductRecord | null>(null);

  useEffect(() => {
    const storedProduct = window.sessionStorage.getItem(
      "buy-me-admin-new-product",
    );
    if (!storedProduct) return;

    try {
      const product: unknown = JSON.parse(storedProduct);
      if (!isProductRecord(product)) {
        throw new Error("Stored product data did not match the catalog shape.");
      }
      // Syncing once from sessionStorage after mount avoids a hydration
      // mismatch, since sessionStorage is only available on the client.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProducts((current) =>
        current.some((item) => item.id === product.id)
          ? current
          : [product, ...current],
      );
      window.sessionStorage.removeItem("buy-me-admin-new-product");
    } catch (error) {
      console.error("Could not load the saved product into the mock catalog.", error);
      setStorageError("A saved product could not be loaded into the catalog.");
      window.sessionStorage.removeItem("buy-me-admin-new-product");
    }
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesSearch =
        !query ||
        [product.name, product.mobileName, product.sku, product.mobileModel]
          .some((value) => value.toLowerCase().includes(query));
      const matchesCategory =
        category === "All Categories" || product.category === category;
      const matchesBrand = brand === "All Brands" || product.brand === brand;
      const matchesStatus =
        status === "all" ||
        (status === "active" && product.status === "Active") ||
        (status === "review" && product.status === "Needs Review") ||
        (status === "draft" && product.status === "Draft");
      return matchesSearch && matchesCategory && matchesBrand && matchesStatus;
    });
  }, [brand, category, products, search, status]);

  const openAddProduct = () => {
    setEditingProduct(null);
    setFormValue(defaultForm);
    setEditorOpen(true);
  };

  const openEditProduct = (product: ProductRecord) => {
    setEditingProduct(product);
    setFormValue({
      name: product.name,
      mobileName: product.mobileName,
      brand: product.brand,
      category: product.category,
      sku: product.sku,
      mobileModel: product.mobileModel,
      price: product.price,
      offers: product.offers,
      status: product.status,
    });
    setEditorOpen(true);
  };

  const saveProduct = (value: ProductFormState) => {
    if (!Number.isFinite(value.price) || value.price < 0) return;
    if (editingProduct) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingProduct.id ? { ...product, ...value } : product,
        ),
      );
    } else {
      setProducts((current) => [
        {
          ...value,
          id: `product-${Date.now()}`,
          image: "/images/placeholder.svg",
        },
        ...current,
      ]);
    }
    setEditorOpen(false);
  };

  const removeProduct = () => {
    if (!deletingProduct) return;
    setProducts((current) =>
      current.filter((product) => product.id !== deletingProduct.id),
    );
    setDeletingProduct(null);
  };

  const mobileFilters: { label: string; value: StatusFilter }[] = [
    { label: "All (14,820)", value: "all" },
    { label: "Active", value: "active" },
    { label: "Needs Review", value: "review" },
  ];

  const addButton = (
    <Link
      href="/admin/products/new"
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#532CD8] px-4 py-2 text-xs leading-4 font-medium text-white transition-colors hover:bg-[#6C4CF1]"
    >
      <Plus className="h-4 w-4" />
      <span>Add Product</span>
    </Link>
  );

  return (
    <AdminLayout
      activeSection="products"
      headerTitle="Product Management"
      mobileHeader={
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-[#172033] px-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#6C4CF1]">
              <Package className="h-4 w-4" />
            </span>
            <span className="text-base leading-[22px] font-semibold">Products</span>
          </div>
          <button
            type="button"
            onClick={openAddProduct}
            className="inline-flex items-center gap-1 rounded-lg bg-[#6C4CF1] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" />
            Add
          </button>
        </header>
      }
      desktopHeader={
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <h1 className="text-lg leading-6 font-semibold text-[#172033]">
              Product Management
            </h1>
            <span className="hidden whitespace-nowrap rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#475569] tabular-nums sm:inline-flex">
              14,820 Catalog Items
            </span>
          </div>
          {addButton}
        </header>
      }
    >
      <main className="flex-1 space-y-4 p-4 pb-24 md:space-y-6 md:p-6 md:pb-6">
        {storageError && (
          <p
            role="alert"
            className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
          >
            {storageError}
          </p>
        )}
        <div className="relative md:hidden">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#475569]" />
          <input
            type="search"
            aria-label="Search products"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search product, model, or SKU..."
            className="w-full rounded-lg border border-[#E2E8F0] bg-white py-2.5 pr-3 pl-9 text-sm leading-5 text-[#172033] placeholder:text-[#475569] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
          />
        </div>

        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:hidden">
          {mobileFilters.map((filter) => (
            <button
              type="button"
              key={filter.value}
              onClick={() => setStatus(filter.value)}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] leading-[14px] font-semibold ${
                status === filter.value
                  ? "bg-[#532CD8] text-white"
                  : "border border-[#E2E8F0] bg-white text-[#172033]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <section className="hidden flex-col items-stretch justify-between gap-4 rounded-lg border border-[#E2E8F0] bg-white p-4 md:flex md:flex-row md:items-center">
          <div className="relative w-full max-w-md flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#475569]" />
            <input
              type="search"
              aria-label="Search products by name, model, or SKU"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by product name, model, or SKU..."
              className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-sm leading-5 text-[#172033] placeholder:text-[#475569] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by Category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs leading-4 font-medium text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
            >
              <option>All Categories</option>
              <option>Smartphones</option>
              <option>Laptops</option>
              <option>Audio &amp; Headphones</option>
              <option>Tablets</option>
            </select>
            <select
              aria-label="Filter by Brand"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs leading-4 font-medium text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
            >
              <option>All Brands</option>
              <option>Apple</option>
              <option>Samsung</option>
              <option>ASUS</option>
              <option>Sony</option>
            </select>
            <select
              aria-label="Filter by Status"
              value={status}
              onChange={(event) => setStatus(event.target.value as StatusFilter)}
              className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs leading-4 font-medium text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="review">Needs Review</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </section>

        <section className="hidden overflow-hidden rounded-lg border border-[#E2E8F0] bg-white md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] border-collapse text-left">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <tr>
                  {["Product", "Brand", "Category", "Model / SKU", "Offers", "Status", "Actions"].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`px-4 py-3 text-xs leading-4 font-medium text-[#475569] ${
                        heading === "Actions" ? "text-right" : ""
                      }`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-[#F8FAFC]/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <ProductImage
                          src={product.image}
                          alt={product.name}
                          width={44}
                          height={44}
                          className="h-11 w-11 shrink-0 rounded-lg border border-[#E2E8F0] object-cover"
                          sizes="44px"
                        />
                        <div>
                          <p className="text-sm leading-5 font-semibold text-[#172033]">
                            {product.name}
                          </p>
                          <p className="text-xs leading-4 text-[#475569] tabular-nums">
                            From {formatBDTPrice(product.price)}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm leading-5 text-[#172033]">
                      {product.brand}
                    </td>
                    <td className="px-4 py-3 text-sm leading-5 text-[#475569]">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 font-mono text-[13px] leading-[18px] text-[#172033] tabular-nums">
                      {product.sku}
                    </td>
                    <td className="px-4 py-3 text-sm leading-5 text-[#172033] tabular-nums">
                      {product.offers} shops
                    </td>
                    <td className="px-4 py-3">
                      <ProductStatusBadge status={product.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditProduct(product)}
                          aria-label={`Edit ${product.name}`}
                          className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F4F1FF] hover:text-[#532CD8]"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingProduct(product)}
                          aria-label={`Delete ${product.name}`}
                          className="rounded-lg p-1.5 text-[#475569] hover:bg-[#FEE2E2] hover:text-[#BA1A1A]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-sm text-[#475569]"
                    >
                      No products match these filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="flex flex-col gap-3 md:hidden">
          {filteredProducts.slice(0, 4).map((product) => (
            <article
              key={product.id}
              className="flex items-center gap-3 rounded-lg border border-[#E2E8F0] bg-white p-3.5"
            >
              <ProductImage
                src={product.image}
                alt={product.mobileName}
                width={56}
                height={56}
                className="h-14 w-14 shrink-0 rounded-lg border border-[#E2E8F0] object-cover"
                sizes="56px"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="truncate text-sm leading-5 font-semibold text-[#172033]">
                    {product.mobileName}
                  </h2>
                  <ProductStatusBadge status={product.status} compact />
                </div>
                <p className="truncate text-xs leading-4 text-[#475569]">
                  {product.brand} · {product.category} ·{" "}
                  <span className="font-mono">{product.mobileModel}</span>
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <span className="truncate text-sm leading-5 font-semibold text-[#006027] tabular-nums">
                    {formatBDTPrice(product.price)} ({product.offers} shops)
                  </span>
                  <button
                    type="button"
                    onClick={() => openEditProduct(product)}
                    className="shrink-0 text-[11px] leading-[14px] font-semibold text-[#532CD8]"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </article>
          ))}
          {filteredProducts.length === 0 && (
            <p className="rounded-lg border border-dashed border-[#E2E8F0] bg-white p-6 text-center text-sm text-[#475569]">
              No products match these filters.
            </p>
          )}
        </section>
      </main>

      {editorOpen && (
        <ProductEditor
          initialValue={formValue}
          onClose={() => setEditorOpen(false)}
          onSave={saveProduct}
        />
      )}

      {deletingProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4">
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-product-title"
            className="w-full max-w-sm rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xl"
          >
            <h2
              id="delete-product-title"
              className="text-base leading-[22px] font-semibold text-[#172033]"
            >
              Delete product?
            </h2>
            <p className="mt-2 text-sm leading-5 text-[#475569]">
              Remove {deletingProduct.name} from this mock catalog?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeletingProduct(null)}
                className="rounded-lg border border-[#E2E8F0] px-3.5 py-2 text-sm font-medium text-[#172033]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={removeProduct}
                className="rounded-lg bg-[#BA1A1A] px-3.5 py-2 text-sm font-medium text-white"
              >
                Delete
              </button>
            </div>
          </section>
        </div>
      )}
    </AdminLayout>
  );
}
