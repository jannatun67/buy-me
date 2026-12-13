import { CategoryDetailsView } from "@/features/categories/category-details-view";

export const instant = false;

export default async function CategoryDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategoryDetailsView slug={slug} />;
}
