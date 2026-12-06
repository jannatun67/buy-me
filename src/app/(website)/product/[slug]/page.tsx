import { ProductDetailsView } from "@/features/products/product-details-view";

export const instant = false;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { slug } = await params;

  return <ProductDetailsView slug={slug} />;
}
