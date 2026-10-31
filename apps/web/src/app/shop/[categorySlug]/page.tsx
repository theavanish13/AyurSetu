import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategories, getCategoryBySlug } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/products";
import { ShopContainer } from "@/components/shop/ShopContainer";

interface CategoryShopPageProps {
  params: Promise<{
    categorySlug: string;
  }>;
}

export async function generateMetadata({ params }: CategoryShopPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);

  if (!category) {
    return {
      title: "Category Not Found | AyurSetu Marketplace",
    };
  }

  return {
    title: `${category.title} | AyurSetu Marketplace`,
    description:
      category.description ||
      `Explore authentic Ayurvedic formulations under ${category.title} licensed under AYUSH statutory standards.`,
  };
}

export default async function CategoryShopPage({ params }: CategoryShopPageProps) {
  const { categorySlug } = await params;
  const [categories, category] = await Promise.all([
    getCategories(),
    getCategoryBySlug(categorySlug),
  ]);

  if (!category && categorySlug !== "all") {
    notFound();
  }

  const initialProducts = await getProducts({
    categorySlug,
    limit: 24,
    sort: "pop",
  });

  return (
    <ShopContainer
      initialCategories={categories}
      initialData={initialProducts}
      initialCategorySlug={categorySlug}
    />
  );
}

