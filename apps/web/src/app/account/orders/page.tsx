"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Package, Search, SlidersHorizontal, X } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useOrderStore, type OrderStatus, type PlacedOrder } from "@/stores/order-store";
import { DELIVERY_OPTIONS, formatINR } from "@/lib/checkout";

const STATUS_OPTIONS: Array<{ key: OrderStatus; label: string }> = [
  { key: "PLACED", label: "Order placed" },
  { key: "ON_THE_WAY", label: "On the way" },
  { key: "DELIVERED", label: "Delivered" },
  { key: "CANCELLED", label: "Cancelled" },
  { key: "RETURNED", label: "Returned" },
];

const STATUS_CHIP: Record<OrderStatus, string> = {
  PLACED: "chip",
  ON_THE_WAY: "chip blue",
  DELIVERED: "chip",
  CANCELLED: "chip red",
  RETURNED: "chip amber",
};

type TimeKey = "LAST_30" | `Y${number}` | "OLDER";

const DAY = 24 * 60 * 60 * 1000;

function matchesTime(order: PlacedOrder, key: TimeKey, thisYear: number): boolean {
  const placed = new Date(order.placedAt);
  if (key === "LAST_30") return Date.now() - placed.getTime() <= 30 * DAY;
  if (key === "OLDER") return placed.getFullYear() < thisYear - 1;
  return placed.getFullYear() === Number(key.slice(1));
}

export default function OrdersPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const orders = useOrderStore((s) => s.orders);

  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [statuses, setStatuses] = useState<OrderStatus[]>([]);
  const [times, setTimes] = useState<TimeKey[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (mounted && !user) router.replace("/login?next=/account/orders");
  }, [mounted, user, router]);

  const thisYear = new Date().getFullYear();
  const timeOptions: Array<{ key: TimeKey; label: string }> = [
    { key: "LAST_30", label: "Last 30 days" },
    { key: `Y${thisYear}`, label: String(thisYear) },
    { key: `Y${thisYear - 1}`, label: String(thisYear - 1) },
    { key: "OLDER", label: "Older" },
  ];

  const mine = useMemo(
    () => (user ? orders.filter((o) => o.userId === user.id || o.contact.email === user.email) : []),
    [orders, user],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mine.filter((o) => {
      if (statuses.length && !statuses.includes(o.status)) return false;
      if (times.length && !times.some((t) => matchesTime(o, t, thisYear))) return false;
      if (!q) return true;
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.items.some((it) => it.name.toLowerCase().includes(q)) ||
        o.address.city.toLowerCase().includes(q) ||
        o.address.pincode.includes(q)
      );
    });
  }, [mine, query, statuses, times, thisYear]);

  if (!mounted || !user) return null;

  const toggle = <T,>(list: T[], setList: (v: T[]) => void, value: T) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const activeFilters = statuses.length + times.length;
  const clearAll = () => {
    setStatuses([]);
    setTimes([]);
    setQuery("");
  };

  return (
    <section className="band" style={{ paddingBlock: "40px 72px" }}>
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/account">My Account</Link>
          <span>/</span>
          <span aria-current="page">Your Orders</span>
        </nav>
        <h1 style={{ fontSize: 30, margin: "10px 0 22px" }}>Your Orders</h1>

        <div className="ord-layout">
          {/* Filters */}
          <aside className={`ord-filters${filtersOpen ? " open" : ""}`} aria-label="Order filters">
            <div className="ord-filters-head">
              <h2>Filters</h2>
              {activeFilters > 0 && (
                <button type="button" onClick={() => (setStatuses([]), setTimes([]))}>
                  Clear all
                </button>
              )}
            </div>

            <fieldset>
              <legend>Order status</legend>
              {STATUS_OPTIONS.map((o) => (
                <label key={o.key} className="ord-check">
                  <input type="checkbox" checked={statuses.includes(o.key)} onChange={() => toggle(statuses, setStatuses, o.key)} />
                  <span>{o.label}</span>
                  <small>{mine.filter((x) => x.status === o.key).length}</small>
                </label>
              ))}
            </fieldset>

            <fieldset>
              <legend>Order time</legend>
              {timeOptions.map((o) => (
                <label key={o.key} className="ord-check">
                  <input type="checkbox" checked={times.includes(o.key)} onChange={() => toggle(times, setTimes, o.key)} />
                  <span>{o.label}</span>
                </label>
              ))}
            </fieldset>
          </aside>

          {/* Results */}
          <div className="ord-results">
            <div className="ord-searchbar">
              <label className="ord-search">
                <Search size={18} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search your orders by order number, product or city"
                  aria-label="Search your orders"
                />
                {query && (
                  <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
                    <X size={16} />
                  </button>
                )}
              </label>
              <button type="button" className="ord-filter-toggle" onClick={() => setFiltersOpen((o) => !o)} aria-expanded={filtersOpen}>
                <SlidersHorizontal size={16} /> Filters{activeFilters > 0 ? ` (${activeFilters})` : ""}
              </button>
            </div>

            {mine.length > 0 && (
              <p className="muted" style={{ margin: "0 0 12px", fontSize: 13.5 }}>
                Showing {filtered.length} of {mine.length} order{mine.length === 1 ? "" : "s"}
              </p>
            )}

            {filtered.length === 0 ? (
              <div className="card" style={{ alignItems: "center", textAlign: "center", padding: 36, gap: 12 }}>
                <span className="co-empty-icon">
                  <Package size={30} />
                </span>
                {mine.length === 0 ? (
                  <>
                    <b style={{ fontSize: 18 }}>No orders yet</b>
                    <p className="muted" style={{ margin: 0 }}>
                      Orders you place will appear here with live status.
                    </p>
                    <Link className="btn btn-primary" href="/shop">
                      Start shopping
                    </Link>
                  </>
                ) : (
                  <>
                    <b style={{ fontSize: 18 }}>No orders match your search</b>
                    <p className="muted" style={{ margin: 0 }}>
                      Try a different keyword or clear some filters.
                    </p>
                    <button type="button" className="btn btn-outline" onClick={clearAll}>
                      Clear search &amp; filters
                    </button>
                  </>
                )}
              </div>
            ) : (
              <div style={{ display: "grid", gap: 14 }}>
                {filtered.map((o) => (
                  <div key={o.orderNumber} className="ord-card">
                    <div className="ord-top">
                      <div>
                        <b>{o.orderNumber}</b>
                        <br />
                        <small>
                          Placed {new Date(o.placedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })} ·{" "}
                          {o.paymentMethod === "COD" ? "Cash on delivery" : "Online payment pending"} · {DELIVERY_OPTIONS[o.delivery].label}
                        </small>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <span className={STATUS_CHIP[o.status]}>{STATUS_OPTIONS.find((s) => s.key === o.status)?.label}</span>
                        <div>
                          <b>{formatINR(o.pricing.total)}</b>
                        </div>
                      </div>
                    </div>
                    <div className="ord-thumbs">
                      {o.items.slice(0, 6).map((it) =>
                        it.image ? <img key={String(it.productId)} src={it.image} alt={it.name} title={it.name} /> : null,
                      )}
                      <span className="muted" style={{ fontSize: 13 }}>
                        {o.items.map((it) => it.name).slice(0, 2).join(", ")}
                        {o.items.length > 2 ? ` +${o.items.length - 2} more` : ""}
                      </span>
                    </div>
                    <Link className="link" href={`/checkout/success?order=${encodeURIComponent(o.orderNumber)}`}>
                      View order details
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
