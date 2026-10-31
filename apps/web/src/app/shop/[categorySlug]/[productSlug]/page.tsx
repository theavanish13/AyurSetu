import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/api/products";
import { ProductDetailView } from "@/components/shop/ProductDetailView";

interface ProductPageProps {
  params: Promise<{
    categorySlug: string;
    productSlug: string;
  }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { productSlug } = await params;
  const product = await getProductBySlug(productSlug);

  if (!product) {
    return {
      title: "Product Not Found | AyurSetu Marketplace",
      description: "The requested Ayurvedic product could not be found.",
    };
  }

  return {
    title: `${product.title} - ${product.brand} | AyurSetu Marketplace`,
    description:
      product.shortDescription ||
      `Buy authentic ${product.title} (${product.size}) from ${product.brand}. Tested for purity and compliance with AYUSH standards.`,
    openGraph: {
      title: `${product.title} | AyurSetu Marketplace`,
      description: product.shortDescription,
      images: [
        {
          url: product.image,
          width: 800,
          height: 800,
          alt: product.title,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { productSlug } = await params;
  const product = await getProductBySlug(productSlug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}

