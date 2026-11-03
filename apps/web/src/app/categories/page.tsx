import type { Metadata } from "next";
import Link from "next/link";
import { getCategories } from "@/lib/api/categories";
import { CATS, IMG } from "@/lib/prototype-data";

export const metadata: Metadata = {
  title: "All Categories | AyurSetu Marketplace",
  description:
    "Browse every AyurSetu category: Ayurvedic medicines, herbal supplements, oils, personal care and more from verified AYUSH manufacturers.",
};

export const dynamic = "force-dynamic";

const IMG_BY_TITLE = new Map(CATS.map(([title, key]) => [title, key]));

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <section className="band tight" style={{ paddingTop: "20px" }}>
      <div className="wrap">
        <div className="sec-head">
          <h2>All Categories</h2>
          <Link className="link" href="/shop">
            Browse all products
          </Link>
        </div>
        <p style={{ margin: "0 0 20px", color: "var(--muted, #5b6b5f)" }}>
          {categories.length} categories of authentic, verified Ayurvedic products.
        </p>
        <div
          className="cats"
          style={{ gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}
        >
          {categories.map((c) => {
            const key = IMG_BY_TITLE.get(c.title);
            const src = (key && IMG[key]) || c.iconUrl || null;
            return (
              <Link className="cat" href={`/shop/${c.slug}`} key={c.id}>
                {src && <img src={src} alt={c.title} loading="lazy" />}
                <span>{c.title}</span>
                {typeof c.productCount === "number" && (
                  <small style={{ paddingBottom: 12, color: "#6b7a6f", fontSize: 12 }}>
                    {c.productCount} {c.productCount === 1 ? "product" : "products"}
                  </small>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
