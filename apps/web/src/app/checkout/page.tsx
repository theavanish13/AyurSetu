"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Banknote,
  Check,
  CreditCard,
  Lock,
  MapPin,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  User,
  X,
  Zap,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { generateOrderNumber, useOrderStore } from "@/stores/order-store";
import { useUnifiedCart } from "@/lib/unified-cart";
import {
  COD_FEE,
  COUPONS,
  DELIVERY_OPTIONS,
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  INDIAN_STATES,
  STANDARD_SHIPPING_FEE,
  formatINR,
  priceOrder,
  type DeliveryMethod,
  type PaymentMethod,
} from "@/lib/checkout";

type Form = {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  pincode: string;
  city: string;
  state: string;
  gstin: string;
  notes: string;
};
type Errors = Partial<Record<keyof Form | "terms", string>>;

const EMPTY: Form = { name: "", email: "", phone: "", line1: "", line2: "", pincode: "", city: "", state: "", gstin: "", notes: "" };
const GSTIN_RE = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

function validate(f: Form, terms: boolean): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address";
  if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid 10-digit mobile number";
  if (f.line1.trim().length < 5) e.line1 = "Enter your house / street address";
  if (!/^[1-9][0-9]{5}$/.test(f.pincode.trim())) e.pincode = "Enter a valid 6-digit pincode";
  if (f.city.trim().length < 2) e.city = "Enter your city";
  if (!f.state) e.state = "Select your state";
  if (f.gstin.trim() && !GSTIN_RE.test(f.gstin.trim().toUpperCase())) e.gstin = "Enter a valid 15-character GSTIN";
  if (!terms) e.terms = "Please accept the terms to place your order";
  return e;
}

export default function CheckoutPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const addOrder = useOrderStore((s) => s.addOrder);
  const { lines, subtotal, setQty, remove, clear } = useUnifiedCart();

  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [delivery, setDelivery] = useState<DeliveryMethod>("STANDARD");
  const [payment, setPayment] = useState<PaymentMethod>("ONLINE");
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<string | null>(null);
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [terms, setTerms] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [prefilled, setPrefilled] = useState(false);

  useEffect(() => setMounted(true), []);

  // Prefill contact details once from the signed-in account.
  useEffect(() => {
    if (!mounted || prefilled || !user) return;
    setForm((f) => ({
      ...f,
      name: f.name || user.name || "",
      email: f.email || user.email || "",
      phone: f.phone || user.phone || "",
    }));
    setPrefilled(true);
  }, [mounted, prefilled, user]);

  const pricing = useMemo(
    () => priceOrder(subtotal, { couponCode: coupon, delivery, payment }),
    [subtotal, coupon, delivery, payment],
  );

  const set = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = key === "pincode" ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const applyCoupon = (e?: React.SyntheticEvent) => {
    e?.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    const c = COUPONS[code];
    if (!c) {
      setCouponMsg({ ok: false, text: "That code is not valid." });
      return;
    }
    if (subtotal < c.min) {
      setCouponMsg({ ok: false, text: `Add items worth ${formatINR(c.min)} to use this code.` });
      return;
    }
    setCoupon(code);
    setCouponMsg({ ok: true, text: `${code} applied: ${c.label}` });
    setCouponInput("");
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form, terms);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`co-${first}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setPlacing(true);
    const orderNumber = generateOrderNumber();
    addOrder({
      orderNumber,
      placedAt: new Date().toISOString(),
      userId: user?.id ?? null,
      status: "PLACED",
      paymentMethod: payment,
      paymentStatus: payment === "COD" ? "PAY_ON_DELIVERY" : "PENDING",
      delivery,
      couponCode: coupon,
      contact: { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() },
      address: {
        line1: form.line1.trim(),
        line2: form.line2.trim(),
        city: form.city.trim(),
        state: form.state,
        pincode: form.pincode.trim(),
      },
      gstin: form.gstin.trim() ? form.gstin.trim().toUpperCase() : null,
      notes: form.notes.trim() || null,
      items: lines.map((l) => ({ productId: l.productId, name: l.name, price: l.price, qty: l.qty, image: l.image })),
      pricing,
    });
    clear();
    router.push(`/checkout/success?order=${encodeURIComponent(orderNumber)}`);
  };

  if (!mounted) {
    return (
      <section className="band">
        <div className="wrap muted">Loading your cart…</div>
      </section>
    );
  }

  if (lines.length === 0 && !placing) {
    return (
      <section className="band">
        <div className="wrap" style={{ maxWidth: 560 }}>
          <div className="card" style={{ alignItems: "center", textAlign: "center", padding: 40, gap: 14 }}>
            <span className="co-empty-icon">
              <ShoppingBag size={32} />
            </span>
            <h1 style={{ fontSize: 26 }}>Your cart is empty</h1>
            <p className="muted" style={{ margin: 0 }}>
              Browse verified Ayurvedic products and add them to your cart to check out.
            </p>
            <Link href="/shop" className="btn btn-primary">
              Start shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const field = (key: keyof Form, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className={`co-field${errors[key] ? " err" : ""}`} id={`co-${key}`}>
      <span>{label}</span>
      <input value={form[key]} onChange={set(key)} aria-invalid={Boolean(errors[key])} {...props} />
      {errors[key] && <em>{errors[key]}</em>}
    </label>
  );

  const freeProgress = Math.min(100, ((subtotal - pricing.discount) / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="co">
      <section className="co-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Cart &amp; Checkout</span>
          </nav>
          <h1>Checkout</h1>
          <ol className="co-steps" aria-label="Checkout progress">
            <li className="done">
              <span>
                <Check size={14} />
              </span>
              Cart
            </li>
            <li className="on">
              <span>2</span>Details &amp; payment
            </li>
            <li>
              <span>3</span>Confirmation
            </li>
          </ol>
        </div>
      </section>

      <form className="wrap co-grid" onSubmit={placeOrder} noValidate>
        <div className="co-main">
          {/* 1. Cart */}
          <section className="co-card">
            <h2>
              <Package size={20} /> Your items <small>({lines.reduce((n, l) => n + l.qty, 0)})</small>
            </h2>
            <ul className="co-lines">
              {lines.map((line) => (
                <li key={line.key}>
                  {line.image ? <img src={line.image} alt="" /> : <span className="co-noimg" />}
                  <div className="co-line-info">
                    <b>{line.name}</b>
                    <span>{formatINR(line.price)} each</span>
                  </div>
                  <div className="co-qty" role="group" aria-label={`Quantity for ${line.name}`}>
                    <button type="button" aria-label="Decrease quantity" onClick={() => setQty(line, line.qty - 1)}>
                      <Minus size={14} />
                    </button>
                    <span>{line.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={line.maxStock !== undefined && line.qty >= line.maxStock}
                      onClick={() => setQty(line, line.qty + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <b className="co-line-total">{formatINR(line.price * line.qty)}</b>
                  <button type="button" className="co-remove" aria-label={`Remove ${line.name}`} onClick={() => remove(line)}>
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Contact */}
          <section className="co-card">
            <h2>
              <User size={20} /> Contact details
            </h2>
            {!user && (
              <p className="co-hint">
                Have an account? <Link href="/login?next=/checkout">Log in</Link> to fill this in automatically and see the order in My Account.
              </p>
            )}
            <div className="co-row">
              {field("name", "Full name", { autoComplete: "name" })}
              {field("phone", "Mobile number", { type: "tel", autoComplete: "tel", placeholder: "+91 98765 43210" })}
            </div>
            {field("email", "Email address", { type: "email", autoComplete: "email" })}
          </section>

          {/* 3. Address */}
          <section className="co-card">
            <h2>
              <MapPin size={20} /> Shipping address
            </h2>
            {field("line1", "Address line 1", { autoComplete: "address-line1", placeholder: "House no., building, street" })}
            {field("line2", "Address line 2 (optional)", { autoComplete: "address-line2", placeholder: "Area, landmark" })}
            <div className="co-row three">
              {field("pincode", "Pincode", { inputMode: "numeric", autoComplete: "postal-code" })}
              {field("city", "City", { autoComplete: "address-level2" })}
              <label className={`co-field${errors.state ? " err" : ""}`} id="co-state">
                <span>State</span>
                <select value={form.state} onChange={set("state")} aria-invalid={Boolean(errors.state)}>
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                {errors.state && <em>{errors.state}</em>}
              </label>
            </div>
            {field("gstin", "GSTIN (optional, for business invoices)", { maxLength: 15, style: { textTransform: "uppercase" } })}
          </section>

          {/* 4. Delivery */}
          <section className="co-card">
            <h2>
              <Truck size={20} /> Delivery method
            </h2>
            <div className="co-options">
              {(["STANDARD", "EXPRESS"] as DeliveryMethod[]).map((m) => {
                const free = m === "STANDARD" && subtotal - pricing.discount >= FREE_SHIPPING_THRESHOLD;
                return (
                  <label key={m} className={`co-option${delivery === m ? " on" : ""}`}>
                    <input type="radio" name="delivery" checked={delivery === m} onChange={() => setDelivery(m)} />
                    <span className="co-radio" />
                    <span className="co-option-copy">
                      <b>
                        {m === "EXPRESS" && <Zap size={14} />} {DELIVERY_OPTIONS[m].label}
                      </b>
                      <small>Arrives in {DELIVERY_OPTIONS[m].eta}</small>
                    </span>
                    <b className="co-option-price">
                      {m === "EXPRESS" ? formatINR(EXPRESS_SHIPPING_FEE) : free ? "FREE" : formatINR(STANDARD_SHIPPING_FEE)}
                    </b>
                  </label>
                );
              })}
            </div>
          </section>

          {/* 5. Payment */}
          <section className="co-card">
            <h2>
              <CreditCard size={20} /> Payment method
            </h2>
            <div className="co-options">
              <label className={`co-option${payment === "ONLINE" ? " on" : ""}`}>
                <input type="radio" name="payment" checked={payment === "ONLINE"} onChange={() => setPayment("ONLINE")} />
                <span className="co-radio" />
                <span className="co-option-copy">
                  <b>
                    <CreditCard size={14} /> Pay online
                  </b>
                  <small>UPI, cards and net banking. A secure payment link is sent once your order is confirmed.</small>
                </span>
              </label>
              <label className={`co-option${payment === "COD" ? " on" : ""}`}>
                <input type="radio" name="payment" checked={payment === "COD"} onChange={() => setPayment("COD")} />
                <span className="co-radio" />
                <span className="co-option-copy">
                  <b>
                    <Banknote size={14} /> Cash on delivery
                  </b>
                  <small>Pay when your order arrives.</small>
                </span>
                <b className="co-option-price">+{formatINR(COD_FEE)}</b>
              </label>
            </div>
            <label className="co-field" style={{ marginTop: 14 }}>
              <span>Order notes (optional)</span>
              <textarea rows={2} maxLength={300} value={form.notes} onChange={set("notes")} placeholder="Delivery instructions, preferred time…" />
            </label>
          </section>
        </div>

        {/* Summary */}
        <aside className="co-summary">
          <div className="co-card">
            <h2>Order summary</h2>

            <div className="co-free">
              {pricing.freeShippingGap > 0 ? (
                <span>
                  Add <b>{formatINR(pricing.freeShippingGap)}</b> more for free standard delivery
                </span>
              ) : (
                <span>
                  <BadgeCheck size={14} /> You&apos;ve unlocked free standard delivery
                </span>
              )}
              <div className="co-bar">
                <i style={{ width: `${freeProgress}%` }} />
              </div>
            </div>

            <div className="co-coupon">
              <Tag size={16} />
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") applyCoupon(e);
                }}
                placeholder="Coupon code"
                aria-label="Coupon code"
              />
              <button type="button" onClick={applyCoupon}>
                Apply
              </button>
            </div>
            {couponMsg && <p className={`co-coupon-msg ${couponMsg.ok ? "ok" : "bad"}`}>{couponMsg.text}</p>}
            {coupon && (
              <p className="co-applied">
                <span>
                  <Tag size={13} /> {coupon}
                </span>
                <button
                  type="button"
                  aria-label="Remove coupon"
                  onClick={() => {
                    setCoupon(null);
                    setCouponMsg(null);
                  }}
                >
                  <X size={14} />
                </button>
              </p>
            )}

            <div className="co-sums">
              <div>
                <span>Subtotal</span>
                <span>{formatINR(pricing.subtotal)}</span>
              </div>
              {pricing.discount > 0 && (
                <div className="disc">
                  <span>Discount ({coupon})</span>
                  <span>−{formatINR(pricing.discount)}</span>
                </div>
              )}
              <div>
                <span>Shipping</span>
                <span>{pricing.shipping === 0 ? "FREE" : formatINR(pricing.shipping)}</span>
              </div>
              {pricing.codFee > 0 && (
                <div>
                  <span>Cash on delivery fee</span>
                  <span>{formatINR(pricing.codFee)}</span>
                </div>
              )}
              <div>
                <span>GST (12%)</span>
                <span>{formatINR(pricing.tax)}</span>
              </div>
              <div className="total">
                <span>Total</span>
                <span>{formatINR(pricing.total)}</span>
              </div>
            </div>

            <label className={`co-terms${errors.terms ? " err" : ""}`} id="co-terms">
              <input
                type="checkbox"
                checked={terms}
                onChange={(e) => {
                  setTerms(e.target.checked);
                  if (e.target.checked) setErrors((er) => ({ ...er, terms: undefined }));
                }}
              />
              <span>
                I agree to the <Link href="/help">Terms of Use</Link> and <Link href="/help">Shipping &amp; Returns</Link> policy.
              </span>
            </label>
            {errors.terms && <em className="co-terms-err">{errors.terms}</em>}

            <button type="submit" className="btn btn-primary btn-block co-place" disabled={placing}>
              <Lock size={16} /> {placing ? "Placing order…" : `Place order · ${formatINR(pricing.total)}`}
            </button>

            <ul className="co-trust">
              <li>
                <ShieldCheck size={16} /> Verified AYUSH-compliant sellers
              </li>
              <li>
                <Truck size={16} /> Tracked delivery across India
              </li>
            </ul>
          </div>
        </aside>
      </form>
    </div>
  );
}
