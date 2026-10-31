import Link from "next/link";
import { Sprout, ArrowRight } from "lucide-react";

const POPULAR_CATEGORIES = [
  { name: "Herbal Formulations", href: "/#shop" },
  { name: "Raw Herbs & Extracts", href: "/#shop" },
  { name: "Classical Kashayams", href: "/#shop" },
  { name: "Medicated Oils & Ghritas", href: "/#shop" },
  { name: "AYUSH Regulatory Services", href: "/#services" },
];

export default function NotFound() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-dashed border-[#c9d6c6] bg-[#fbfdf9] px-6 py-20 text-center shadow-xs dark:border-[#2a4e3a] dark:bg-[#0c1f17]">
          {/* Authentic Botanical Leaf Icon */}
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#eff5e9] text-[#297148] dark:bg-[#163825] dark:text-[#4ade80]">
            <Sprout className="h-8 w-8" aria-hidden="true" />
          </div>

          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#0f2a1e] sm:text-4xl dark:text-[#eaf2ec]">
            Page not found
          </h1>

          <p className="mt-3 max-w-md text-base text-[#5a6a60] dark:text-[#9cb5a5]">
            The page you are looking for has moved, expired, or does not exist in the botanical directory.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md bg-[#0d3d29] px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#145537] focus:outline-none focus:ring-2 focus:ring-[#8b5a09]"
            >
              Go to Home
            </Link>
            <Link
              href="/#shop"
              className="inline-flex items-center gap-2 rounded-md border border-[#c9d6c6] bg-white px-6 py-3 text-sm font-medium text-[#0f2a1e] transition hover:bg-[#eff5e9] dark:border-[#2a4e3a] dark:bg-[#11251c] dark:text-[#eaf2ec]"
            >
              Shop Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Category Navigation */}
          <div className="mt-12 w-full max-w-lg border-t border-[#e2e9df] pt-6 dark:border-[#1e3e30]">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5a6a60] dark:text-[#9cb5a5]">
              Explore Ayurvedic Categories
            </span>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {POPULAR_CATEGORIES.map((cat) => (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className="rounded-full border border-[#c9d6c6] bg-white px-3.5 py-1 text-xs font-medium text-[#183d24] transition hover:border-[#297148] hover:bg-[#eff5e9] dark:border-[#2a4e3a] dark:bg-[#11251c] dark:text-[#a8d5b8]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

