"use client";

import * as React from "react";
import { CategoryItem } from "@/lib/api/categories";
import { ShopProduct, ShopProductsResponse, getProducts } from "@/lib/api/products";
import { ShopHero } from "./ShopHero";
import { ShopFilters, ShopFilterState } from "./ShopFilters";
import { ShopToolbar } from "./ShopToolbar";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";
import { EmptyFilterResults } from "@ayursetu/ui";

export interface ShopContainerProps {
  initialCategories: CategoryItem[];
  initialData: ShopProductsResponse;
  initialCategorySlug?: string;
}

export function ShopContainer({
  initialCategories,
  initialData,
  initialCategorySlug = "all",
}: ShopContainerProps) {
  // Category selection
  const [selectedCategory, setSelectedCategory] = React.useState<string>(initialCategorySlug);

  // Filter state
  const [filterState, setFilterState] = React.useState<ShopFilterState>({
    categorySlugs: new Set(
      initialCategorySlug && initialCategorySlug !== "all" ? [initialCategorySlug] : []
    ),
    forms: new Set(),
    minPrice: "",
    maxPrice: "",
    verifiedOnly: false,
  });

  // Search & Sort state
  const [searchQuery, setSearchQuery] = React.useState("");
  const [sortValue, setSortValue] = React.useState("pop");

  // Quick view state
  const [quickViewProduct, setQuickViewProduct] = React.useState<ShopProduct | null>(null);

  // Wishlist state
  const [wishlist, setWishlist] = React.useState<Set<string | number>>(new Set());

  // Products state
  const [products, setProducts] = React.useState<ShopProduct[]>(initialData.products);
  const [isLoading, setIsLoading] = React.useState(false);

  // Sync when initialCategorySlug changes
  React.useEffect(() => {
    setSelectedCategory(initialCategorySlug);
    setFilterState((prev) => ({
      ...prev,
      categorySlugs: new Set(
        initialCategorySlug && initialCategorySlug !== "all" ? [initialCategorySlug] : []
      ),
    }));
  }, [initialCategorySlug]);

  // Fetch or filter products whenever criteria change
  React.useEffect(() => {
    let isCancelled = false;

    async function loadFilteredProducts() {
      setIsLoading(true);

      // Determine category filter
      let effectiveCategory = "";
      if (filterState.categorySlugs.size > 0) {
        effectiveCategory = Array.from(filterState.categorySlugs).join(",");
      } else if (selectedCategory && selectedCategory !== "all") {
        effectiveCategory = selectedCategory;
      }

      const formsString = Array.from(filterState.forms).join(",");

      const minP = filterState.minPrice ? Number(filterState.minPrice) : undefined;
      const maxP = filterState.maxPrice ? Number(filterState.maxPrice) : undefined;

      try {
        const res = await getProducts({
          categorySlug: effectiveCategory || undefined,
          dosageForm: formsString || undefined,
          minPrice: minP,
          maxPrice: maxP,
          verifiedOnly: filterState.verifiedOnly,
          q: searchQuery || undefined,
          sort: sortValue,
        });

        if (!isCancelled) {
          setProducts(res.products);
        }
      } catch (err) {
        console.error("Error updating shop products:", err);
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    const timer = setTimeout(() => {
      loadFilteredProducts();
    }, 150);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [selectedCategory, filterState, searchQuery, sortValue]);

  // Wishlist Toggle
  const handleToggleWishlist = (id: string | number) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSelectedCategory("all");
    setFilterState({
      categorySlugs: new Set(),
      forms: new Set(),
      minPrice: "",
      maxPrice: "",
      verifiedOnly: false,
    });
    setSearchQuery("");
    setSortValue("pop");
  };

  const handleHeroSelectCategory = (slug: string) => {
    setSelectedCategory(slug);
    setFilterState((prev) => {
      const nextSet = new Set<string>();
      if (slug !== "all") {
        nextSet.add(slug);
      }
      return {
        ...prev,
        categorySlugs: nextSet,
      };
    });
  };

  return (
    <>
      {/* 1. Page Hero Banner with Category Pills */}
      <ShopHero
        categories={initialCategories}
        selectedCategorySlug={selectedCategory}
        onSelectCategory={handleHeroSelectCategory}
      />

      {/* 2. Main Shop Layout with Sticky Filters & 3-Col Product Grid */}
      <section className="band tight">
        <div className="wrap shop-layout">
          {/* Left Column: Filters Sidebar */}
          <ShopFilters
            categories={initialCategories}
            filterState={filterState}
            onFilterChange={setFilterState}
            onReset={handleResetFilters}
          />

          {/* Right Column: Toolbar & Product Grid */}
          <div style={{ minWidth: 0 }}>
            <ShopToolbar
              currentCount={products.length}
              totalCount={initialData.meta?.total || products.length}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              sortValue={sortValue}
              onSortChange={setSortValue}
            />

            {isLoading ? (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 20,
                  opacity: 0.6,
                }}
              >
                {products.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onQuickView={setQuickViewProduct}
                    isWishlisted={wishlist.has(p.id)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
            ) : products.length > 0 ? (
              <div className="pgrid" id="pgrid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
                {products.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onQuickView={setQuickViewProduct}
                    isWishlisted={wishlist.has(p.id)}
                    onToggleWishlist={handleToggleWishlist}
                  />
                ))}
              </div>
            ) : (
              <EmptyFilterResults onReset={handleResetFilters} />
            )}
          </div>
        </div>
      </section>

      {/* Quick View Overlay Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </>
  );
}

