"use client";

import {
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Plus, UploadCloud } from "lucide-react";
import { AdminLayout } from "./admin-layout";
import { ProductImage } from "@/components/ui/product-image";

type Specification = {
  id: number;
  label: string;
  value: string;
};

const initialSpecifications: Specification[] = [
  { id: 1, label: "Display", value: "6.7-inch Super Retina XDR OLED, 120Hz" },
  { id: 2, label: "Processor", value: "Apple A17 Pro (3nm)" },
  { id: 3, label: "Storage", value: "256GB NVMe" },
];

export function AdminProductEditorView() {
  const router = useRouter();
  const [name, setName] = useState(
    "iPhone 15 Pro Max 256GB — Natural Titanium",
  );
  const [brand, setBrand] = useState("Apple");
  const [category, setCategory] = useState("Smartphones");
  const [model, setModel] = useState("A2849 (Global / SG)");
  const [status, setStatus] = useState("Active (Published)");
  const [description, setDescription] = useState(
    "Aerospace-grade titanium design, A17 Pro chip, 5x Telephoto camera, and USB-C with USB 3 speeds. Official & unofficial variants tracked across Bangladesh retailers.",
  );
  const [canonicalSku, setCanonicalSku] = useState("BM-APL-IP15PM-256");
  const [gtin, setGtin] = useState("0195949048562");
  const [mpn, setMpn] = useState("MU793LL/A");
  const [specifications, setSpecifications] = useState(initialSpecifications);
  const [imageSource, setImageSource] = useState(
    "/images/iphone-15-pro-max.png",
  );
  const [imageName, setImageName] = useState("product_iphone15.jpg");
  const [uploadError, setUploadError] = useState("");
  const [saveError, setSaveError] = useState("");

  const addSpecification = () => {
    setSpecifications((current) => [
      ...current,
      { id: Date.now(), label: "", value: "" },
    ]);
  };

  const updateSpecification = (
    id: number,
    key: "label" | "value",
    value: string,
  ) => {
    setSpecifications((current) =>
      current.map((spec) =>
        spec.id === id ? { ...spec, [key]: value } : spec,
      ),
    );
  };

  const loadImage = (file: File) => {
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setUploadError("Choose a PNG or JPG image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Image must be 5MB or smaller.");
      return;
    }

    setUploadError("");
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setImageSource(reader.result);
    };
    reader.onerror = () => setUploadError("Could not read the selected image.");
    reader.readAsDataURL(file);
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) loadImage(file);
  };

  const handleImageDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) loadImage(file);
  };

  const saveProduct = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const product = {
      id: `product-${Date.now()}`,
      name,
      mobileName: name,
      brand,
      category,
      sku: canonicalSku,
      mobileModel: model,
      price: 0,
      offers: 0,
      status:
        status === "Active (Published)"
          ? "Active"
          : status,
      image: "/images/placeholder.svg",
    };

    try {
      window.sessionStorage.setItem(
        "buy-me-admin-new-product",
        JSON.stringify(product),
      );
      router.push("/admin/products");
    } catch (error) {
      console.error("Could not save product to the mock catalog.", error);
      setSaveError("The product could not be saved in this browser session.");
    }
  };

  const mobileHeader = (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-[#172033] px-4 text-white">
      <div className="flex items-center gap-2">
        <Link
          href="/admin/products"
          aria-label="Back to Products"
          className="rounded-lg p-1.5 text-white hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <span className="text-sm leading-5 font-semibold">
          Add / Edit Product
        </span>
      </div>
      <button
        type="submit"
        form="product-form"
        className="rounded-lg bg-[#6C4CF1] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-white"
      >
        Save
      </button>
    </header>
  );

  const desktopHeader = (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Link
          href="/admin/products"
          aria-label="Back to Products"
          className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="text-lg leading-6 font-semibold text-[#172033]">
          Add / Edit Product
        </h1>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link
          href="/admin/products"
          className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs leading-4 font-medium text-[#172033] hover:bg-[#F1F5F9]"
        >
          Cancel
        </Link>
        <button
          type="submit"
          form="product-form"
          className="inline-flex items-center gap-2 rounded-lg bg-[#532CD8] px-4 py-2 text-xs leading-4 font-semibold text-white transition-colors hover:bg-[#6C4CF1]"
        >
          <Check className="h-4 w-4" />
          <span>Save Product</span>
        </button>
      </div>
    </header>
  );

  return (
    <AdminLayout
      activeSection="products"
      headerTitle="Add / Edit Product"
      mobileHeader={mobileHeader}
      desktopHeader={desktopHeader}
    >
      <main className="flex-1 p-4 pb-24 sm:p-6 md:pb-6">
        {saveError && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
          >
            {saveError}
          </p>
        )}
        <form
          id="product-form"
          onSubmit={saveProduct}
          className="grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="flex flex-col gap-6 lg:col-span-8">
            <section className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5">
              <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                Core Product Information
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="sm:col-span-2">
                  <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                    Product Name
                  </span>
                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                  />
                </label>
                <label>
                  <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                    Brand
                  </span>
                  <input
                    required
                    value={brand}
                    onChange={(event) => setBrand(event.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                  />
                </label>
                <label>
                  <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                    Category
                  </span>
                  <select
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                  >
                    <option>Smartphones</option>
                    <option>Laptops</option>
                    <option>Audio &amp; Headphones</option>
                    <option>Tablets</option>
                  </select>
                </label>
                <label>
                  <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                    Model Number
                  </span>
                  <input
                    value={model}
                    onChange={(event) => setModel(event.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[13px] leading-[18px] text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                  />
                </label>
                <label>
                  <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                    Catalog Status
                  </span>
                  <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                  >
                    <option>Active (Published)</option>
                    <option>Needs Review</option>
                    <option>Draft</option>
                  </select>
                </label>
                <label className="sm:col-span-2">
                  <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                    Description
                  </span>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    className="w-full resize-y rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                  />
                </label>
              </div>
            </section>

            <section className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                  Key Specifications
                </h2>
                <button
                  type="button"
                  onClick={addSpecification}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#F4F1FF] px-3 py-1.5 text-[11px] leading-[14px] font-semibold text-[#3B1FA8]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Spec Row
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {specifications.map((spec, index) => (
                  <div key={spec.id} className="contents">
                    <input
                      aria-label={`Spec Label ${index + 1}`}
                      value={spec.label}
                      onChange={(event) =>
                        updateSpecification(spec.id, "label", event.target.value)
                      }
                      placeholder="Specification"
                      className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs leading-4 font-medium text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                    />
                    <input
                      aria-label={`Spec Value ${index + 1}`}
                      value={spec.value}
                      onChange={(event) =>
                        updateSpecification(spec.id, "value", event.target.value)
                      }
                      placeholder="Value"
                      className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm leading-5 text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-4">
            <section className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5">
              <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                Product Images
              </h2>
              <div className="flex items-center gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                <ProductImage
                  src={imageSource}
                  alt="Primary product image"
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 rounded-lg border border-[#E2E8F0] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs leading-4 font-medium text-[#172033]">
                    {imageName}
                  </p>
                  <span className="mt-1 inline-flex rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D]">
                    Primary
                  </span>
                </div>
              </div>
              <label
                onDragOver={(event) => event.preventDefault()}
                onDrop={handleImageDrop}
                className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-4 py-6 text-center hover:border-[#532CD8]"
              >
                <UploadCloud className="h-5 w-5 text-[#532CD8]" />
                <span className="text-xs leading-4 font-semibold text-[#172033]">
                  Upload or Drop Images
                </span>
                <span className="text-xs leading-4 text-[#64748B]">
                  PNG, JPG up to 5MB
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={handleImageChange}
                  className="sr-only"
                  aria-label="Upload product image"
                />
              </label>
              {uploadError && (
                <p role="alert" className="text-xs leading-4 text-[#991B1B]">
                  {uploadError}
                </p>
              )}
            </section>

            <section className="flex flex-col gap-4 rounded-lg border border-[#E2E8F0] bg-white p-5">
              <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                Matching Identifiers
              </h2>
              <p className="text-xs leading-4 text-[#64748B]">
                Used to auto-match offers from Daraz, Pickaboo, and Star Tech
                feeds.
              </p>
              <label>
                <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                  Canonical SKU
                </span>
                <input
                  value={canonicalSku}
                  onChange={(event) => setCanonicalSku(event.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[13px] leading-[18px] text-[#172033] tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                  GTIN / EAN / UPC
                </span>
                <input
                  value={gtin}
                  onChange={(event) => setGtin(event.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[13px] leading-[18px] text-[#172033] tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                />
              </label>
              <label>
                <span className="mb-1.5 block text-xs leading-4 font-medium text-[#172033]">
                  MPN
                </span>
                <input
                  value={mpn}
                  onChange={(event) => setMpn(event.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 font-mono text-[13px] leading-[18px] text-[#172033] tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
                />
              </label>
            </section>
          </div>
        </form>
      </main>
    </AdminLayout>
  );
}
