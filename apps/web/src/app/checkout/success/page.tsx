"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, MapPin, Package, Truck } from "lucide-react";
import { useOrderStore } from "@/stores/order-store";
import { DELIVERY_OPTIONS, formatINR } from "@/lib/checkout";

function Confirmation() {
  const params = useSearchParams();
  const number = params.get("order");
  const order = useOrderStore((s) => s.orders.find((o) => o.orderNumber === number));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (!order) {
    return (
      <section className="band">
        <div className="wrap" style={{ maxWidth: 560 }}>
          <div className="card" style={{ textAlign: "center", alignItems: "center", gap: 14, padding: 40 }}>
            <h1 style={{ fontSize: 26 }}>We couldn&apos;t find that order</h1>
            <p className="muted" style={{ margin: 0 }}>
              Orders are stored on the device they were placed from.
            </p>
            <Link href="/shop" className="btn btn-primary">
              Continue shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const placed = new Date(order.placedAt);
  const a = order.address;

  return (
    <section className="band">
      <div className="wrap" style={{ maxWidth: 860 }}>
        <div className="co-done">
          <span className="co-done-icon">
            <CheckCircle2 size={44} />
          </span>
          <h1>Thank you, {order.contact.name.split(" ")[0]}!</h1>
          <p>
            Your order <b>{order.orderNumber}</b> has been placed. A confirmation will be sent to <b>{order.contact.email}</b>.
          </p>
          <div className="co-done-meta">
            <span>
              <small>Placed on</small>
              <b>{placed.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</b>
            </span>
            <span>
              <small>Payment</small>
              <b>{order.paymentMethod === "COD" ? "Cash on delivery" : "Online (link to follow)"}</b>
            </span>
            <span>
              <small>Delivery</small>
              <b>{DELIVERY_OPTIONS[order.delivery].eta}</b>
            </span>
            <span>
              <small>Total</small>
              <b>{formatINR(order.pricing.total)}</b>
            </span>
          </div>
        </div>

        <div className="co-done-grid">
          <div className="co-card">
            <h2>
              <Package size={20} /> Items
            </h2>
            <ul className="co-lines">
              {order.items.map((it) => (
                <li key={String(it.productId)}>
                  {it.image ? <img src={it.image} alt="" /> : <span className="co-noimg" />}
                  <div className="co-line-info">
                    <b>{it.name}</b>
                    <span>
                      {formatINR(it.price)} × {it.qty}
                    </span>
                  </div>
                  <b className="co-line-total">{formatINR(it.price * it.qty)}</b>
                </li>
              ))}
            </ul>
            <div className="co-sums">
              <div>
                <span>Subtotal</span>
                <span>{formatINR(order.pricing.subtotal)}</span>
              </div>
              {order.pricing.discount > 0 && (
                <div className="disc">
                  <span>Discount ({order.couponCode})</span>
                  <span>−{formatINR(order.pricing.discount)}</span>
                </div>
              )}
              <div>
                <span>Shipping</span>
                <span>{order.pricing.shipping === 0 ? "FREE" : formatINR(order.pricing.shipping)}</span>
              </div>
              {order.pricing.codFee > 0 && (
                <div>
                  <span>Cash on delivery fee</span>
                  <span>{formatINR(order.pricing.codFee)}</span>
                </div>
              )}
              <div>
                <span>GST (12%)</span>
                <span>{formatINR(order.pricing.tax)}</span>
              </div>
              <div className="total">
                <span>Total</span>
                <span>{formatINR(order.pricing.total)}</span>
              </div>
            </div>
          </div>

          <div className="co-card">
            <h2>
              <MapPin size={20} /> Shipping to
            </h2>
            <address style={{ fontStyle: "normal", lineHeight: 1.6 }}>
              <b>{order.contact.name}</b>
              <br />
              {a.line1}
              {a.line2 ? `, ${a.line2}` : ""}
              <br />
              {a.city}, {a.state} {a.pincode}
              <br />
              {order.contact.phone}
            </address>
            <h2 style={{ marginTop: 18 }}>
              <Truck size={20} /> What happens next
            </h2>
            <ol className="co-next">
              <li>We confirm your order and prepare it for dispatch.</li>
              <li>
                {order.paymentMethod === "COD"
                  ? "Keep the amount ready to pay on delivery."
                  : "You receive a secure payment link to complete payment."}
              </li>
              <li>Your order ships with tracking and arrives in {DELIVERY_OPTIONS[order.delivery].eta}.</li>
            </ol>
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
          <Link href="/account/orders" className="btn btn-primary">
            View my orders
          </Link>
          <Link href="/shop" className="btn btn-outline">
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={null}>
      <Confirmation />
    </Suspense>
  );
}
