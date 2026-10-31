"use client";

import * as React from "react";
import { cn } from "@ayursetu/utils";
import { ShoppingCart, PackageOpen, Search, Heart, ShieldAlert, SlidersHorizontal } from "lucide-react";

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

/**
 * Standard AyurSetu Empty State container.
 * Matches prototype .empty styling: dashed botanical border, soft parchment ground, leaf-colored emblem.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  children,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      role="region"
      aria-label={typeof title === "string" ? title : "Empty content"}
      className={cn(
        "flex flex-col items-center justify-center rounded-[14px] border border-dashed border-[#c9d6c6] bg-[#fbfdf9] px-5 py-14 text-center dark:border-[#2a4e3a] dark:bg-[#0c1f17]",
        className,
      )}
      data-testid="empty-state"
      {...props}
    >
      {icon && (
        <div className="mb-3 text-[#297148] dark:text-[#4ade80]">
          {icon}
        </div>
      )}

      {typeof title === "string" ? (
        <h3 className="font-serif text-xl font-semibold text-[#0f2a1e] dark:text-[#eaf2ec]">
          {title}
        </h3>
      ) : (
        title
      )}

      {description && (
        <p className="mt-2 max-w-md text-sm text-[#5a6a60] dark:text-[#9cb5a5]">
          {description}
        </p>
      )}

      {action && <div className="mt-5 flex flex-wrap items-center justify-center gap-3">{action}</div>}

      {children}
    </div>
  );
}

/**
 * Empty Cart view matching prototype AyurSetu cart page.
 */
export function EmptyCart({
  onBrowseShop,
  browseHref = "/shop",
  className,
}: {
  onBrowseShop?: () => void;
  browseHref?: string;
  className?: string;
}) {
  return (
    <EmptyState
      icon={<ShoppingCart className="h-10 w-10 text-[#297148]" aria-hidden="true" />}
      title="Your cart is empty"
      description="Browse authentic products from verified Ayurvedic manufacturers and GMP-certified practitioners."
      action={
        onBrowseShop ? (
          <button
            type="button"
            onClick={onBrowseShop}
            className="inline-flex items-center gap-2 rounded-md bg-[#0d3d29] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#145537] focus:outline-none focus:ring-2 focus:ring-[#8b5a09]"
          >
            Start Shopping →
          </button>
        ) : (
          <a
            href={browseHref}
            className="inline-flex items-center gap-2 rounded-md bg-[#0d3d29] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#145537] focus:outline-none focus:ring-2 focus:ring-[#8b5a09]"
          >
            Start Shopping →
          </a>
        )
      }
      className={className}
    />
  );
}

/**
 * Empty B2B Quote Tray view matching prototype RFQ wholesale tray.
 */
export function EmptyQuoteTray({
  className,
}: {
  className?: string;
}) {
  return (
    <EmptyState
      icon={<PackageOpen className="h-9 w-9 text-[#297148]" aria-hidden="true" />}
      title="No products in your quote list"
      description="Add products from the wholesale catalogue above with valid MOQ requirements to request manufacturer pricing."
      className={cn("py-8", className)}
    />
  );
}

/**
 * Empty Search Results matching prototype search results view.
 */
export function EmptySearchResults({
  query,
  onReset,
  categories = ["Herbal Formulations", "Raw Herbs & Extracts", "Classical Kashayams", "Medicated Oils"],
  onSelectCategory,
  className,
}: {
  query?: string;
  onReset?: () => void;
  categories?: string[];
  onSelectCategory?: (category: string) => void;
  className?: string;
}) {
  return (
    <EmptyState
      icon={<Search className="h-10 w-10 text-[#297148]" aria-hidden="true" />}
      title={query ? `No results for "${query}"` : "No results for that search"}
      description="Check the spelling, verify Latin botanical names, or browse by statutory category instead."
      action={
        onReset ? (
          <button
            type="button"
            onClick={onReset}
            className="rounded-md border border-[#c9d6c6] bg-white px-4 py-2 text-sm font-medium text-[#0f2a1e] hover:bg-[#eff5e9] dark:border-[#2a4e3a] dark:bg-[#11251c] dark:text-[#eaf2ec]"
          >
            Clear all filters
          </button>
        ) : undefined
      }
      className={className}
    >
      {categories.length > 0 && (
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory?.(cat)}
              className="rounded-full border border-[#c9d6c6] bg-white px-3.5 py-1 text-xs font-medium text-[#183d24] transition hover:border-[#297148] hover:bg-[#eff5e9] dark:border-[#2a4e3a] dark:bg-[#11251c] dark:text-[#a8d5b8]"
            >
              {cat}
            </button>
          ))}
        </div>
      )}
    </EmptyState>
  );
}

/**
 * Empty Wishlist view matching prototype account wishlist.
 */
export function EmptyWishlist({
  browseHref = "/shop",
  className,
}: {
  browseHref?: string;
  className?: string;
}) {
  return (
    <EmptyState
      icon={<Heart className="h-10 w-10 text-[#297148]" aria-hidden="true" />}
      title="No saved products yet"
      description="Tap the heart icon on any classical formulation or bulk herb to save it for quick reference."
      action={
        <a
          href={browseHref}
          className="inline-flex items-center gap-2 rounded-md bg-[#0d3d29] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#145537]"
        >
          Browse Products
        </a>
      }
      className={className}
    />
  );
}

/**
 * Empty Regulatory / Audit Cases view for Admin and Practitioner portals.
 */
export function EmptyCases({
  title = "No regulatory cases found",
  description = "No licensing dossiers or laboratory COA verifications match your active queue filter.",
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  return (
    <EmptyState
      icon={<ShieldAlert className="h-10 w-10 text-[#8b5a09]" aria-hidden="true" />}
      title={title}
      description={description}
      className={className}
    />
  );
}

/**
 * Filter Empty State matching prototype filter reset card.
 */
export function EmptyFilterResults({
  onReset,
  className,
}: {
  onReset: () => void;
  className?: string;
}) {
  return (
    <EmptyState
      icon={<SlidersHorizontal className="h-10 w-10 text-[#297148]" aria-hidden="true" />}
      title="No products match these filters"
      description="Try relaxing your price range, form filter, or AYUSH verification requirement."
      action={
        <button
          type="button"
          onClick={onReset}
          className="rounded-md border border-[#c9d6c6] bg-white px-4 py-2 text-sm font-medium text-[#0f2a1e] hover:bg-[#eff5e9] dark:border-[#2a4e3a] dark:bg-[#11251c] dark:text-[#eaf2ec]"
        >
          Clear all filters
        </button>
      }
      className={className}
    />
  );
}
