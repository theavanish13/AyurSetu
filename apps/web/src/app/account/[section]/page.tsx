"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { useAuthStore } from "@/stores/auth-store";
import { useAppStore } from "@/stores/app-store";
import { IMG, PRODUCTS } from "@/lib/prototype-data";

const SECTIONS: Record<string, { title: string; empty: string; cta?: [string, string] }> = {
  orders: {
    title: "Your Orders",
    empty: "You have not placed any orders yet. Orders you place will appear here with live status.",
    cta: ["Start shopping", "/shop"],
  },
  coupons: {
    title: "Coupons",
    empty: "No coupons available right now. Offers and promo codes will show up here.",
    cta: ["Browse products", "/shop"],
  },
  addresses: {
    title: "Saved Addresses",
    empty: "You have no saved addresses. Addresses you use at checkout will be saved here.",
  },
  notifications: {
    title: "Notifications",
    empty: "You are all caught up. Order, enquiry and account updates will appear here.",
  },
  wishlist: {
    title: "Your Wishlist",
    empty: "Your wishlist is empty. Tap the heart on any product to save it.",
    cta: ["Explore products", "/shop"],
  },
};

export default function AccountSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = use(params);
  const config = SECTIONS[section];
  if (!config) notFound();

  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const wishlist = useAppStore((s) => s.wishlist);
  const toggleWishlist = useAppStore((s) => s.toggleWishlist);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !user) router.replace(`/login?next=/account/${section}`);
  }, [mounted, user, router, section]);

  if (!mounted || !user) return null;

  const wished = section === "wishlist" ? PRODUCTS.filter((p) => wishlist.includes(p.id)) : [];

  return (
    <section className="band">
      <div className="wrap" style={{ maxWidth: 900 }}>
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / <Link href="/account">My Account</Link> / <span>{config.title}</span>
        </nav>
        <h1 style={{ fontSize: 30, margin: "10px 0 20px" }}>{config.title}</h1>

        {section === "wishlist" && wished.length > 0 ? (
          <div style={{ display: "grid", gap: 12 }}>
            {wished.map((p) => (
              <div key={p.id} className="card" style={{ flexDirection: "row", alignItems: "center", gap: 14, padding: 14 }}>
                {IMG[p.img] && (
                  <img src={IMG[p.img]} alt={p.name} style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 10 }} />
                )}
                <div style={{ flex: 1 }}>
                  <b>{p.name}</b>
                  <div className="muted" style={{ fontSize: 13 }}>
                    {p.brand} · ₹{p.price}
                  </div>
                </div>
                <button type="button" className="btn btn-ghost" onClick={() => toggleWishlist(p.id)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="card" style={{ padding: 32, textAlign: "center", gap: 14, alignItems: "center" }}>
            <p className="muted" style={{ margin: 0, maxWidth: 460 }}>
              {config.empty}
            </p>
            {config.cta && (
              <Link className="btn btn-gold" href={config.cta[1]}>
                {config.cta[0]}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
