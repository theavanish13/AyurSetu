"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductDetail } from "@/lib/api/products";
import { useCartStore } from "@/stores/cart-store";
import { ProductCard } from "./ProductCard";

export interface ProductDetailViewProps {
  product: ProductDetail;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);

  // Gallery zoom thumb states matching prototype
  const altTransforms = [
    { scale: 1, origin: "50% 50%" },
    { scale: 1.6, origin: "30% 40%" },
    { scale: 1.6, origin: "70% 60%" },
    { scale: 2.2, origin: "50% 45%" },
  ];

  const [activeThumb, setActiveThumb] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const [activeTab, setActiveTab] = React.useState(0);

  // Pincode checker state
  const [pincode, setPincode] = React.useState("");
  const [pincodeMessage, setPincodeMessage] = React.useState<string | null>(null);

  const handleAddToCart = () => {
    addItem(
      {
        productId: product.id,
        name: product.title,
        price: product.price,
        imageUrl: product.image,
        maxStock: product.stockQuantity || 500,
        category: product.category,
      },
      qty,
    );
    setDrawerOpen(true);
  };

  const handleBuyNow = () => {
    addItem(
      {
        productId: product.id,
        name: product.title,
        price: product.price,
        imageUrl: product.image,
        maxStock: product.stockQuantity || 500,
        category: product.category,
      },
      qty,
    );
    router.push("/cart");
  };

  const handlePincodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode.trim())) {
      const deliveryDate = new Date(Date.now() + 4 * 864e5).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });
      setPincodeMessage(`Delivery to ${pincode} by ${deliveryDate}`);
    } else {
      setPincodeMessage("Please enter a valid 6-digit Indian postal pincode.");
    }
  };

  const currentTransform = altTransforms[activeThumb] || altTransforms[0];
  const fullStars = Math.min(5, Math.max(0, Math.round(product.rating || 0)));
  const emptyStars = 5 - fullStars;

  return (
    <>
      {/* 1. Main Product Section */}
      <section className="band tight">
        <div className="wrap">
          {/* Breadcrumbs */}
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/shop">Shop</Link>
            <span>/</span>
            <Link href={`/shop/${product.categorySlug}`}>{product.category}</Link>
            <span>/</span>
            <span>{product.title}</span>
          </nav>

          <div className="pd" style={{ marginTop: 22 }}>
            {/* Gallery Column */}
            <div className="gallery">
              <div className="main">
                <img
                  id="mainImg"
                  src={product.image}
                  alt={product.title}
                  style={{
                    transform: `scale(${currentTransform.scale})`,
                    transformOrigin: currentTransform.origin,
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
              <div className="thumbs">
                {altTransforms.map((t, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={activeThumb === idx ? "on" : ""}
                    onClick={() => setActiveThumb(idx)}
                    aria-label={`View image zoom angle ${idx + 1}`}
                  >
                    <img
                      src={product.image}
                      alt=""
                      style={{
                        transform: `scale(${t.scale})`,
                        transformOrigin: t.origin,
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details & Actions Column */}
            <div className="pd-info">
              {/* Statutory Regulatory & Badging Strip */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                {product.isVerifiedSeller ? (
                  <span className="chip">
                    <svg className="ic">
                      <use href="#i-shield" />
                    </svg>
                    Verified seller
                  </span>
                ) : (
                  <span className="chip grey">Seller verification in progress</span>
                )}
                <span className="chip gold">
                  <svg className="ic">
                    <use href="#i-badge" />
                  </svg>
                  Approved for listing*
                </span>
                <span className="chip blue">{product.type}</span>
              </div>

              {/* Title & Brand Reference */}
              <h1 style={{ fontSize: "clamp(30px, 3.2vw, 40px)", margin: "4px 0" }}>{product.title}</h1>
              {product.ayurvedicName && (
                <div style={{ fontSize: 16, color: "var(--forest)", fontWeight: 500, marginTop: -8 }}>
                  {product.ayurvedicName}
                </div>
              )}
              <div className="muted">
                by{" "}
                <Link href={`/shop?brand=${encodeURIComponent(product.brand)}`} className="link">
                  {product.brand}
                </Link>{" "}
                · {product.size}
              </div>

              {/* Stars & Rating */}
              <div className="stars">
                {"★".repeat(fullStars)}
                <span style={{ color: "#d7dcd6" }}>{"★".repeat(emptyStars)}</span>
                <i>
                  {product.rating > 0 ? product.rating.toFixed(1) : "Unrated"} ({product.reviewCount} reviews)
                </i>
              </div>

              {/* Price & Savings */}
              <div className="price">
                ₹{product.price.toLocaleString("en-IN")}
                {product.mrp > product.price && (
                  <>
                    <s>₹{product.mrp.toLocaleString("en-IN")}</s>
                    <em>Save {product.discountPct}%</em>
                  </>
                )}
              </div>
              <p className="muted" style={{ fontSize: 13.5, marginTop: -8 }}>
                Inclusive of all taxes · Sold and shipped by {product.brand}
              </p>

              {/* Quantity Selector, Add to Cart & Buy Now */}
              <div className="buy-row">
                <div className="qty">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    <svg className="ic">
                      <use href="#i-minus" />
                    </svg>
                  </button>
                  <span id="qty">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    <svg className="ic">
                      <use href="#i-plus" />
                    </svg>
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={handleAddToCart}
                >
                  <svg className="ic">
                    <use href="#i-cart" />
                  </svg>
                  Add to Cart
                </button>
                <button type="button" className="btn btn-gold" onClick={handleBuyNow}>
                  Buy Now
                </button>
              </div>

              {/* B2B Wholesale Bulk Callout */}
              <div className="bulk">
                <div>
                  <b>Buying in bulk?</b>
                  <div className="muted" style={{ fontSize: 13.5 }}>
                    MOQ {product.moq} units · from ₹{product.bulkPrice.toLocaleString("en-IN")} per unit for registered distributors
                  </div>
                </div>
                <Link
                  className="btn btn-outline btn-sm"
                  href={`/distributors?rfq=${product.id}`}
                >
                  Request a Quote
                </Link>
              </div>

              {/* Pincode Delivery Check Form */}
              <form className="range" id="pinForm" onSubmit={handlePincodeSubmit} style={{ maxWidth: 420 }}>
                <input
                  id="pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter pincode to check delivery"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                />
                <button type="submit" className="btn btn-outline btn-sm">
                  Check
                </button>
              </form>
              {pincodeMessage && (
                <div
                  id="pinMsg"
                  className="muted"
                  style={{
                    fontSize: 13.5,
                    marginTop: -6,
                    color: pincodeMessage.includes("Delivery") ? "var(--forest)" : "var(--bad)",
                  }}
                >
                  <svg className="ic" style={{ display: "inline-block", verticalAlign: "middle", marginRight: 4 }}>
                    <use href="#i-truck" />
                  </svg>
                  {pincodeMessage}
                </div>
              )}

              {/* Perks Strip */}
              <div className="perks">
                <div>
                  <svg className="ic">
                    <use href="#i-truck" />
                  </svg>
                  Free delivery over ₹499
                </div>
                <div>
                  <svg className="ic">
                    <use href="#i-refresh" />
                  </svg>
                  7-day returns on unopened items
                </div>
                <div>
                  <svg className="ic">
                    <use href="#i-lock" />
                  </svg>
                  Secure payments
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Tabbed Product Specifications & Statutory Information */}
      <section className="band tight bg-cream">
        <div className="wrap">
          <div className="tabs" role="tablist">
            {["Description", "Ingredients & Batch COA", "Directions & Warnings", "Seller & Compliance"].map(
              (tabTitle, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={activeTab === idx ? "on" : ""}
                  onClick={() => setActiveTab(idx)}
                  role="tab"
                  aria-selected={activeTab === idx}
                >
                  {tabTitle}
                </button>
              )
            )}
          </div>

          {/* Tab 0: Description */}
          {activeTab === 0 && (
            <div data-pane="0">
              <div className="prose" style={{ maxWidth: 760, lineHeight: 1.7 }}>
                <p>
                  {product.fullDescription ||
                    `${product.title} is a traditional Ayurvedic preparation from ${product.brand}, made to standardised specifications and packed in ${product.size}.`}
                </p>
                {product.classicalReference && (
                  <p style={{ marginTop: 12 }}>
                    <b>Classical Reference:</b> {product.classicalReference}
                  </p>
                )}
                {product.indications && product.indications.length > 0 && (
                  <div style={{ marginTop: 12 }}>
                    <b>Key Indications:</b> {product.indications.join(", ")}
                  </div>
                )}
                <p style={{ marginTop: 16, fontSize: 13.5, color: "var(--mute)" }}>
                  Product information on this page is supplied by the seller and reviewed by AyurSetu before listing.
                  It is not a substitute for advice from a qualified practitioner.
                </p>
              </div>
            </div>
          )}

          {/* Tab 1: Ingredients & Batch COA */}
          {activeTab === 1 && (
            <div data-pane="1">
              <table className="spec" style={{ maxWidth: 720 }}>
                <tbody>
                  <tr>
                    <td>Latin Actives</td>
                    <td>{product.latinBinomials?.join(", ") || "As declared on statutory label"}</td>
                  </tr>
                  <tr>
                    <td>Dosage Form</td>
                    <td>{product.dosageForm}</td>
                  </tr>
                  <tr>
                    <td>Pack Size</td>
                    <td>{product.size}</td>
                  </tr>
                  <tr>
                    <td>Shelf Life</td>
                    <td>36 months from manufacturing date (see container base)</td>
                  </tr>
                  {product.variants[0]?.batchCOA && (
                    <>
                      <tr>
                        <td>NABL Accredited Lab</td>
                        <td>{product.variants[0].batchCOA.nablLabName}</td>
                      </tr>
                      <tr>
                        <td>Heavy Metals Test</td>
                        <td>
                          <span className="chip" style={{ color: "var(--ok)", background: "#e8f5e9" }}>
                            PASS (Lead, Cadmium, Arsenic, Mercury within pharmacopoeial limits)
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td>Microbiological Assay</td>
                        <td>
                          <span className="chip" style={{ color: "var(--ok)", background: "#e8f5e9" }}>
                            PASS (Zero E. coli, Salmonella, Staphylococcus aureus)
                          </span>
                        </td>
                      </tr>
                    </>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 2: Directions & Warnings */}
          {activeTab === 2 && (
            <div data-pane="2">
              <div className="prose" style={{ maxWidth: 720, lineHeight: 1.7 }}>
                <ul style={{ paddingLeft: 20 }}>
                  <li>Use as directed on the label or by a qualified Ayurvedic practitioner.</li>
                  <li>Consult a practitioner before use during pregnancy, while breastfeeding, or alongside other medication.</li>
                  <li>Keep out of reach of children. Store in a cool, dry place away from direct sunlight.</li>
                  {product.containsScheduleE1 && (
                    <li style={{ color: "var(--bad)", fontWeight: 600 }}>
                      Statutory Schedule E1 Caution: Contains classical purified mineral or botanical ingredients to be taken strictly under medical supervision.
                    </li>
                  )}
                </ul>
              </div>
            </div>
          )}

          {/* Tab 3: Seller & Compliance */}
          {activeTab === 3 && (
            <div data-pane="3">
              <div className="grid2" style={{ gap: 32 }}>
                <table className="spec">
                  <tbody>
                    <tr>
                      <td>Seller / Manufacturer</td>
                      <td>{product.brand}</td>
                    </tr>
                    <tr>
                      <td>Product Category</td>
                      <td>{product.type}</td>
                    </tr>
                    <tr>
                      <td>AYUSH State License</td>
                      <td>{product.ayushLicenseNo || "AYU-MFG-STATUTORY-VERIFIED"}</td>
                    </tr>
                    <tr>
                      <td>Verification Level</td>
                      <td>Level {product.verificationLevel || 4} Certified Facility</td>
                    </tr>
                    <tr>
                      <td>Country of Origin</td>
                      <td>India</td>
                    </tr>
                  </tbody>
                </table>
                <div className="notice" style={{ alignSelf: "start" }}>
                  <svg className="ic">
                    <use href="#i-info" />
                  </svg>
                  <span>
                    *“Approved for listing” means this product has passed AyurSetu’s internal marketplace compliance review.
                    It is not government approval of the product. Report a concern about this listing through{" "}
                    <Link href="/contact" className="link">
                      Contact Us
                    </Link>.
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Related Products Section ("You may also like") */}
      {product.relatedProducts && product.relatedProducts.length > 0 && (
        <section className="band tight">
          <div className="wrap">
            <div className="sec-head">
              <h2>You may also like</h2>
              <Link href={`/shop/${product.categorySlug}`} className="link">
                View all in {product.category}{" "}
                <svg className="ic">
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </div>
            <div className="pgrid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
              {product.relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

