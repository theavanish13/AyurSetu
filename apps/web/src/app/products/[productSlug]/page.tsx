import { redirect, notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/api/products";

interface ProductRouteProps {
  params: Promise<{
    productSlug: string;
  }>;
}

export default async function ProductRedirectPage({ params }: ProductRouteProps) {
  const { productSlug } = await params;
  const product = await getProductBySlug(productSlug);

  if (!product) {
    notFound();
  }

  // Canonical slug-based shop route redirection
  const targetCategory = product.categorySlug || "ayurvedic-medicines";
  redirect(`/shop/${targetCategory}/${product.slug}`);
}

