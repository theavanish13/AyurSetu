"use client";

import React from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";
import { PRODUCTS, IMG } from "@/lib/prototype-data";

export function ModalContainer() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    isCompareModalOpen,
    setCompareModalOpen,
    compare,
    addToCart,
    bookingTopic,
    setBookingTopic,
    showToast,
  } = useAppStore();

  const isOpen = !!quickViewProduct || isCompareModalOpen || !!bookingTopic;

  const closeAll = () => {
    setQuickViewProduct(null);
    setCompareModalOpen(false);
    setBookingTopic(null);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="overlay show" onClick={closeAll} />
      <div
        className={`modal show ${isCompareModalOpen ? "wide" : ""}`}
        id="modal"
        role="dialog"
        aria-modal="true"
      >
        <button
          className="x"
          id="modalClose"
          aria-label="Close"
          onClick={closeAll}
        >
          <Icon name="x" />
        </button>

        <div id="modalBody">
          {/* Quick View Modal */}
          {quickViewProduct && (
            <div className="qv-grid">
              <div className="qv-img">
                {IMG[quickViewProduct.img] && (
                  <img
                    src={IMG[quickViewProduct.img]}
                    alt={quickViewProduct.name}
                  />
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <span className="chip">{quickViewProduct.cat}</span>
                <h2>{quickViewProduct.name}</h2>
                <div className="muted">{quickViewProduct.brand}</div>
                <div className="price" style={{ fontSize: "28px" }}>
                  ₹{quickViewProduct.price}
                  {quickViewProduct.mrp > 0 && (
                    <>
                      <s>₹{quickViewProduct.mrp}</s>
                      <em>
                        {Math.round(
                          (1 - quickViewProduct.price / quickViewProduct.mrp) * 100
                        )}
                        % off
                      </em>
                    </>
                  )}
                </div>
                <p className="muted" style={{ fontSize: "14px", lineHeight: 1.5 }}>
                  {quickViewProduct.type} · Pack size: {quickViewProduct.size} · Form: {quickViewProduct.form}
                </p>
                <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      addToCart(quickViewProduct.id, 1);
                      closeAll();
                    }}
                  >
                    Add to Cart
                  </button>
                  <Link
                    className="btn btn-outline"
                    href={`#product-${quickViewProduct.id}`}
                    onClick={closeAll}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* 3-Way Comparison Modal */}
          {isCompareModalOpen && (
            <div>
              <h2>Compare Products</h2>
              <p className="muted" style={{ marginBottom: "20px" }}>
                Side-by-side comparison of formulations, pricing, and regulatory classifications.
              </p>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "20%" }}>Attribute</th>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        if (!p) return null;
                        return (
                          <th key={p.id} style={{ width: `${80 / compare.length}%` }}>
                            {IMG[p.img] && (
                              <img
                                src={IMG[p.img]}
                                alt={p.name}
                                style={{
                                  width: "60px",
                                  height: "45px",
                                  borderRadius: "6px",
                                  objectFit: "cover",
                                  marginBottom: "6px",
                                }}
                              />
                            )}
                            <div>{p.name}</div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Price</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        if (!p) return null;
                        return (
                          <td key={p.id}>
                            <b>₹{p.price}</b>
                            {p.mrp > 0 && <s className="muted" style={{ marginLeft: "6px" }}>₹{p.mrp}</s>}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td><b>Brand</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        return <td key={id}>{p?.brand}</td>;
                      })}
                    </tr>
                    <tr>
                      <td><b>Category</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        return <td key={id}>{p?.cat}</td>;
                      })}
                    </tr>
                    <tr>
                      <td><b>Regulatory Type</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        return <td key={id}>{p?.type}</td>;
                      })}
                    </tr>
                    <tr>
                      <td><b>Form &amp; Pack</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        return (
                          <td key={id}>
                            {p?.form} ({p?.size})
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td><b>Wholesale MOQ</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        return (
                          <td key={id}>
                            ₹{p?.bulk} @ {p?.moq} units
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td><b>Seller Status</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        return (
                          <td key={id}>
                            {p?.v ? (
                              <span className="chip">
                                <Icon name="shield" /> Verified
                              </span>
                            ) : (
                              <span className="chip grey">Pending</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                    <tr>
                      <td><b>Action</b></td>
                      {compare.map((id) => {
                        const p = PRODUCTS.find((x) => x.id === id);
                        if (!p) return null;
                        return (
                          <td key={p.id}>
                            <button
                              className="btn btn-primary btn-sm"
                              onClick={() => {
                                addToCart(p.id, 1);
                                closeAll();
                              }}
                            >
                              Add to Cart
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Consultation Booking Modal */}
          {bookingTopic && (
            <div>
              <span className="chip" style={{ marginBottom: "10px" }}>Consultation Booking</span>
              <h2>Book a 20-min Regulatory Session</h2>
              <p className="muted" style={{ margin: "8px 0 20px" }}>
                Topic: <b>{bookingTopic}</b>. Connect with an AYUSH licensing specialist.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  showToast("Consultation booked! A calendar invite has been sent.");
                  closeAll();
                }}
                style={{ display: "flex", flexDirection: "column", gap: "14px" }}
              >
                <div className="field">
                  <label htmlFor="bkName">Your Full Name</label>
                  <input className="input" id="bkName" required placeholder="Dr. / Mr. / Ms." />
                </div>
                <div className="field">
                  <label htmlFor="bkEmail">Email Address</label>
                  <input className="input" id="bkEmail" type="email" required placeholder="name@company.com" />
                </div>
                <div className="field">
                  <label htmlFor="bkPhone">Mobile Phone (WhatsApp)</label>
                  <input className="input" id="bkPhone" type="tel" required placeholder="+91 98765 43210" />
                </div>
                <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: "10px" }}>
                  Confirm Free Booking
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

