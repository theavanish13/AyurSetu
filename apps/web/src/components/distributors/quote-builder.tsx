"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { FormNotice } from "@/components/auth/auth-shell";
import { describeApiError } from "@/lib/api/errors";
import {
  BUYER_TYPE_LABELS,
  isUuid,
  submitWholesaleEnquiry,
  type CatalogueItem,
  type CatalogueResponse,
  type WholesaleBuyerType,
} from "@/lib/api/distributors";

interface QuoteLine {
  key: string;
  productId?: string;
  name: string;
  quantity: number;
}

interface BuilderCtx {
  lines: QuoteLine[];
  add: (item: CatalogueItem) => void;
  has: (item: CatalogueItem) => boolean;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const Ctx = createContext<BuilderCtx | null>(null);

function useBuilder() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Quote builder components must be rendered inside <QuoteBuilderProvider>");
  return ctx;
}

export function QuoteBuilderProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<QuoteLine[]>([]);

  const add = useCallback((item: CatalogueItem) => {
    setLines((cur) =>
      cur.some((l) => l.key === item.id)
        ? cur
        : [...cur, { key: item.id, productId: isUuid(item.id) ? item.id : undefined, name: item.title, quantity: item.moq }],
    );
  }, []);

  const value = useMemo<BuilderCtx>(
    () => ({
      lines,
      add,
      has: (item) => lines.some((l) => l.key === item.id),
      setQty: (key, qty) => setLines((cur) => cur.map((l) => (l.key === key ? { ...l, quantity: qty } : l))),
      remove: (key) => setLines((cur) => cur.filter((l) => l.key !== key)),
      clear: () => setLines([]),
    }),
    [lines, add],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// ---------------------------------------------------------------------------

export function CatalogueSection({ catalogue }: { catalogue: CatalogueResponse }) {
  const { add, has } = useBuilder();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalogue.items.filter(
      (i) =>
        (category === "all" || i.categorySlug === category) &&
        (!q || `${i.title} ${i.manufacturer}`.toLowerCase().includes(q)),
    );
  }, [catalogue.items, category, query]);

  const cats = useMemo(() => {
    const present = new Set(catalogue.items.map((i) => i.categorySlug));
    return catalogue.categories.filter((c) => present.has(c.slug || c.id));
  }, [catalogue]);

  return (
    <>
      <div style={{ display: "flex", gap: 16, justifyContent: "space-between", flexWrap: "wrap", alignItems: "center", marginBottom: 20 }}>
        <div className="chips-row" role="tablist" aria-label="Filter by category">
          <button type="button" role="tab" aria-selected={category === "all"} className={`chip-btn ${category === "all" ? "on" : ""}`} onClick={() => setCategory("all")}>
            All
          </button>
          {cats.map((c) => {
            const slug = c.slug || c.id;
            return (
              <button key={slug} type="button" role="tab" aria-selected={category === slug} className={`chip-btn ${category === slug ? "on" : ""}`} onClick={() => setCategory(slug)}>
                {c.title}
              </button>
            );
          })}
        </div>
        <label className="kh-search">
          <Icon name="search" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products or manufacturers…" aria-label="Search wholesale catalogue" />
        </label>
      </div>

      <div className="tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>Product</th>
              <th>Manufacturer</th>
              <th>MOQ</th>
              <th>MOQ price</th>
              <th>5× MOQ price</th>
              <th>Category</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: 32 }} className="muted">
                  No products match. Try a different category or search.
                </td>
              </tr>
            )}
            {visible.map((p) => {
              const added = has(p);
              return (
                <tr key={p.id}>
                  <td>
                    <div className="prod">
                      {p.image ? (
                        <img src={p.image} alt="" />
                      ) : null}
                      <div>
                        <b>{p.title}</b>
                        <div className="muted" style={{ fontSize: 12.5 }}>{p.packagingSize}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {p.manufacturer}
                    {p.isVerified && <span className="chip" style={{ marginLeft: 6 }}>Verified</span>}
                  </td>
                  <td>{p.moq} units</td>
                  <td><b>{inr(p.moqPrice)}</b></td>
                  <td>{inr(p.fiveXPrice)}</td>
                  <td><span className="chip">{p.category}</span></td>
                  <td>
                    <button type="button" className="link" disabled={added} onClick={() => add(p)} style={{ opacity: added ? 0.6 : 1 }}>
                      {added ? "Added" : <><Icon name="plus" /> Add to quote</>}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

// ---------------------------------------------------------------------------

export function QuoteForm({ catalogue }: { catalogue: CatalogueResponse }) {
  const { lines, add, setQty, remove, clear } = useBuilder();
  const [pick, setPick] = useState("");
  const [form, setForm] = useState({
    businessName: "",
    contactPerson: "",
    mobile: "",
    email: "",
    deliveryCity: "",
    businessType: "DISTRIBUTOR" as WholesaleBuyerType,
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<{ referenceNumber: string; message: string } | null>(null);

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const addPicked = () => {
    const item = catalogue.items.find((i) => i.id === pick);
    if (item) add(item);
    setPick("");
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (form.businessName.trim().length < 2) e.businessName = "Enter your business name.";
    if (form.contactPerson.trim().length < 2) e.contactPerson = "Enter a contact person.";
    if (!/^\+?[0-9][0-9\s-]{8,17}$/.test(form.mobile.trim())) e.mobile = "Enter a valid mobile number.";
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (lines.length === 0) e.items = "Add at least one product from the catalogue above or the list below.";
    if (lines.some((l) => !Number.isInteger(l.quantity) || l.quantity < 1)) e.items = "Every product needs a quantity of at least 1.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    setSubmitError(null);
    try {
      const res = await submitWholesaleEnquiry({
        businessName: form.businessName.trim(),
        contactPerson: form.contactPerson.trim(),
        mobile: form.mobile.trim(),
        email: form.email.trim() || undefined,
        deliveryCity: form.deliveryCity.trim() || undefined,
        businessType: form.businessType,
        message: form.message.trim() || undefined,
        items: lines.map((l) => ({ productId: l.productId, productName: l.name, quantity: l.quantity })),
      });
      setResult({ referenceNumber: res.referenceNumber, message: res.message });
      clear();
    } catch (err) {
      setSubmitError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const fieldErr = (k: string) => errors[k] && <span className="hint" style={{ color: "var(--bad)" }}>{errors[k]}</span>;

  if (result) {
    return (
      <div className="card success" id="quote-form">
        <div className="big">
          <Icon name="check" />
        </div>
        <h2>Enquiry submitted</h2>
        <p className="muted" style={{ maxWidth: "52ch" }}>{result.message}</p>
        <span className="ref">{result.referenceNumber}</span>
        <p className="muted" style={{ fontSize: 13 }}>Keep this reference. You will need it, with your mobile number, to see quotes.</p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
          <Link className="btn btn-primary" href={`/distributors/track?ref=${encodeURIComponent(result.referenceNumber)}`}>
            Track this enquiry <Icon name="arrow" />
          </Link>
          <button type="button" className="btn btn-outline" onClick={() => setResult(null)}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="card form" id="quote-form" onSubmit={submit} noValidate style={{ padding: 30 }}>
      {submitError && (
        <div className="field full">
          <FormNotice>{submitError}</FormNotice>
        </div>
      )}

      <div className="field">
        <label htmlFor="w-biz">Business name <i>*</i></label>
        <input id="w-biz" className="input" autoComplete="organization" value={form.businessName} onChange={(e) => set("businessName", e.target.value)} />
        {fieldErr("businessName")}
      </div>
      <div className="field">
        <label htmlFor="w-contact">Contact person <i>*</i></label>
        <input id="w-contact" className="input" autoComplete="name" value={form.contactPerson} onChange={(e) => set("contactPerson", e.target.value)} />
        {fieldErr("contactPerson")}
      </div>
      <div className="field">
        <label htmlFor="w-mobile">Mobile <i>*</i></label>
        <input id="w-mobile" className="input" type="tel" autoComplete="tel" placeholder="+91 98765 43210" value={form.mobile} onChange={(e) => set("mobile", e.target.value)} />
        {fieldErr("mobile")}
      </div>
      <div className="field">
        <label htmlFor="w-email">Email</label>
        <input id="w-email" className="input" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
        {fieldErr("email")}
      </div>

      <div className="field full">
        <label>Products <i>*</i></label>
        {lines.length === 0 ? (
          <p className="muted" style={{ fontSize: 14 }}>
            No products yet. Use “Add to quote” in the catalogue, or pick one below.
          </p>
        ) : (
          <div style={{ display: "grid", gap: 8 }}>
            {lines.map((l) => (
              <div key={l.key} style={{ display: "flex", gap: 10, alignItems: "center", border: "1px solid var(--line)", borderRadius: 10, padding: "8px 12px", background: "#fff" }}>
                <b style={{ flex: 1, minWidth: 0 }}>{l.name}</b>
                <label className="muted" style={{ fontSize: 12.5 }} htmlFor={`qty-${l.key}`}>Qty</label>
                <input
                  id={`qty-${l.key}`}
                  type="number"
                  min={1}
                  className="input"
                  style={{ width: 96, height: 38 }}
                  value={Number.isFinite(l.quantity) ? l.quantity : ""}
                  onChange={(e) => setQty(l.key, parseInt(e.target.value, 10))}
                />
                <button type="button" aria-label={`Remove ${l.name}`} className="link" onClick={() => remove(l.key)}>
                  <Icon name="x" />
                </button>
              </div>
            ))}
          </div>
        )}
        {fieldErr("items")}
      </div>

      <div className="field full">
        <label htmlFor="w-pick">Add another product</label>
        <div style={{ display: "flex", gap: 8 }}>
          <select id="w-pick" style={{ flex: 1 }} value={pick} onChange={(e) => setPick(e.target.value)}>
            <option value="">Select a product…</option>
            {catalogue.items.map((p) => (
              <option key={p.id} value={p.id}>{p.title} ({p.manufacturer})</option>
            ))}
          </select>
          <button type="button" className="btn btn-outline" onClick={addPicked} disabled={!pick}>
            <Icon name="plus" /> Add
          </button>
        </div>
      </div>

      <div className="field">
        <label htmlFor="w-city">Delivery city</label>
        <input id="w-city" className="input" value={form.deliveryCity} onChange={(e) => set("deliveryCity", e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="w-type">Business type</label>
        <select id="w-type" value={form.businessType} onChange={(e) => set("businessType", e.target.value)}>
          {(Object.keys(BUYER_TYPE_LABELS) as WholesaleBuyerType[]).map((t) => (
            <option key={t} value={t}>{BUYER_TYPE_LABELS[t]}</option>
          ))}
        </select>
      </div>
      <div className="field full">
        <label htmlFor="w-msg">Message</label>
        <textarea id="w-msg" placeholder="Packaging, delivery timeline or other requirements" maxLength={2000} value={form.message} onChange={(e) => set("message", e.target.value)} />
      </div>

      <button type="submit" className="btn btn-primary field full" disabled={busy}>
        {busy ? "Submitting…" : <>Submit Enquiry <Icon name="arrow" /></>}
      </button>
      <p className="muted field full" style={{ fontSize: 12.5, margin: 0 }}>
        Prefer to register as a distributor first? <Link className="link" href="/register">Create an account</Link>.
      </p>
    </form>
  );
}

// ---------------------------------------------------------------------------

/** Sticky summary so "Add to quote" gives visible feedback wherever the visitor is on the page. */
export function QuoteTray() {
  const { lines, clear } = useBuilder();
  if (lines.length === 0) return null;
  const units = lines.reduce((n, l) => n + (Number.isFinite(l.quantity) ? l.quantity : 0), 0);

  return (
    <div
      role="region"
      aria-label="Your quote"
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 60,
        background: "var(--forest)",
        color: "#fff",
        boxShadow: "0 -8px 24px rgba(0,0,0,.18)",
      }}
    >
      <div className="wrap" style={{ display: "flex", gap: 14, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", paddingBlock: 12 }}>
        <div style={{ minWidth: 0 }}>
          <b>
            {lines.length} product{lines.length === 1 ? "" : "s"} in your quote
          </b>
          <span style={{ opacity: 0.8, marginLeft: 10, fontSize: 13.5 }}>{units.toLocaleString("en-IN")} units · {lines.map((l) => l.name).slice(0, 2).join(", ")}{lines.length > 2 ? "…" : ""}</span>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button type="button" className="btn btn-outline btn-sm" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,.5)" }} onClick={clear}>
            Clear
          </button>
          <a className="btn btn-gold btn-sm" href="#quote">
            Review &amp; submit <Icon name="arrow" />
          </a>
        </div>
      </div>
    </div>
  );
}
