import { Metadata } from "next";
import { getCategories } from "@/lib/api/categories";
import { getProducts } from "@/lib/api/products";
import { ShopContainer } from "@/components/shop/ShopContainer";

export const metadata: Metadata = {
  title: "Shop Ayurvedic Products | AyurSetu Marketplace",
  description:
    "Explore authentic, lab-tested Ayurvedic formulations, classical medicines, and certified herbal supplements from verified AYUSH manufacturers across India.",
};

export default async function ShopPage() {
  const [categories, initialProducts] = await Promise.all([
    getCategories(),
    getProducts({ limit: 24, sort: "pop" }),
  ]);

  return (
    <ShopContainer
      initialCategories={categories}
      initialData={initialProducts}
      initialCategorySlug="all"
    />
  );
}

