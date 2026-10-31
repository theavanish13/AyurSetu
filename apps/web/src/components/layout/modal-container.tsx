"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";
import { PRODUCTS, IMG } from "@/lib/prototype-data";

const SLOTS = ["10:00 AM", "11:00 AM", "12:30 PM", "2:00 PM", "3:30 PM", "5:00 PM"];

const slotDays = () => {
  const d: Date[] = [];
  let t = new Date();
  while (d.length < 6) {
    t = new Date(t.getTime() + 864e5);
    if (t.getDay() !== 0) d.push(new Date(t));
  }
  return d;
};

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
  } = useAppStore();

  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState("Video call");
  const [bkName, setBkName] = useState("");
  const [bkMobile, setBkMobile] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  const isOpen = !!quickViewProduct || isCompareModalOpen || !!bookingTopic;

  const closeAll = () => {
    setQuickViewProduct(null);
    setCompareModalOpen(false);
    setBookingTopic(null);
    setIsBooked(false);
    setSelectedSlot(null);
    setSelectedDay(0);
    setBkName("");
    setBkMobile("");
  };

  if (!isOpen) return null;

  const days = slotDays();
  const activeDay = days[selectedDay] || days[0];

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
                    href={`/shop`}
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
                      <th style={{ width: "22%" }}>Attribute</th>
                      {compare.map((id) => {
                        const prod = PRODUCTS.find((p) => p.id === id);
                        if (!prod) return null;
                        return (
                          <th key={id} style={{ width: "26%" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                              <span style={{ fontSize: "15px", fontWeight: 700 }}>
                                {prod.name}
                              </span>
                              <span className="price" style={{ fontSize: "16px" }}>
                                ₹{prod.price}
                              </span>
                              <button
                                className="btn btn-primary btn-sm"
                                onClick={() => addToCart(prod.id, 1)}
                              >
                                Add to Cart
                              </button>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Category</td>
                      {compare.map((id) => (
                        <td key={id}>{PRODUCTS.find((p) => p.id === id)?.cat || "—"}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>Dosage Form</td>
                      {compare.map((id) => (
                        <td key={id}>{PRODUCTS.find((p) => p.id === id)?.form || "—"}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>Classification</td>
                      {compare.map((id) => (
                        <td key={id}>{PRODUCTS.find((p) => p.id === id)?.type || "—"}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>Pack Size</td>
                      {compare.map((id) => (
                        <td key={id}>{PRODUCTS.find((p) => p.id === id)?.size || "—"}</td>
                      ))}
                    </tr>
                    <tr>
                      <td>Rating</td>
                      {compare.map((id) => {
                        const prod = PRODUCTS.find((p) => p.id === id);
                        return (
                          <td key={id}>
                            ★ {prod?.r || "—"} ({prod?.n || 0} reviews)
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Exact Prototype Consultation Booking Modal */}
          {bookingTopic && (
            isBooked ? (
              <div className="success" style={{ padding: "10px 0" }}>
                <div className="big">
                  <Icon name="check" />
                </div>
                <h2>Consultation booked</h2>
                <p className="muted">
                  {activeDay.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} at {selectedSlot} · {selectedMode}
                </p>
                <span className="ref">
                  AS-BK-{activeDay.getDate() * 97 + (selectedSlot ? SLOTS.indexOf(selectedSlot) : 0) * 13 + 1000}
                </span>
                <p className="muted" style={{ fontSize: "13.5px", maxWidth: "42ch" }}>
                  We’ll send the meeting link and a reminder by SMS and email. Keep your product details and any existing licences handy.
                </p>
                <button className="btn btn-primary" onClick={closeAll}>
                  Done
                </button>
              </div>
            ) : (
              <div>
                <span className="eyebrow">Book a consultation</span>
                <h2 style={{ margin: "12px 0 4px" }}>Choose a time</h2>
                <p className="muted" style={{ marginBottom: "18px" }}>
                  {bookingTopic} · 20 minutes · free introductory call
                </p>

                <div className="bk-days">
                  {days.map((d, k) => (
                    <button
                      key={k}
                      type="button"
                      className={`bk-day ${selectedDay === k ? "on" : ""}`}
                      onClick={() => setSelectedDay(k)}
                    >
                      <small>{d.toLocaleDateString("en-IN", { weekday: "short" })}</small>
                      <b>{d.getDate()}</b>
                      <small>{d.toLocaleDateString("en-IN", { month: "short" })}</small>
                    </button>
                  ))}
                </div>

                <div className="bk-slots">
                  {SLOTS.map((s, k) => {
                    const full = (selectedDay * 3 + k) % 5 === 1;
                    return (
                      <button
                        key={s}
                        type="button"
                        className={`bk-slot ${selectedSlot === s ? "on" : ""}`}
                        disabled={full}
                        onClick={() => setSelectedSlot(s)}
                      >
                        {full ? "Booked" : s}
                      </button>
                    );
                  })}
                </div>

                <div className="seg" style={{ margin: "16px 0" }}>
                  {["Video call", "Phone call", "Office visit"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={selectedMode === m ? "on" : ""}
                      onClick={() => setSelectedMode(m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <form
                  className="form"
                  id="bookForm"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (selectedSlot) {
                      setIsBooked(true);
                    }
                  }}
                >
                  <div className="field">
                    <label htmlFor="bk1">
                      Full name <span className="req">*</span>
                    </label>
                    <input
                      className="input"
                      id="bk1"
                      required
                      value={bkName}
                      onChange={(e) => setBkName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="bk2">
                      Mobile <span className="req">*</span>
                    </label>
                    <input
                      className="input"
                      id="bk2"
                      type="tel"
                      required
                      value={bkMobile}
                      onChange={(e) => setBkMobile(e.target.value)}
                    />
                  </div>
                  <button
                    className="btn btn-primary field full"
                    type="submit"
                    disabled={!selectedSlot}
                    style={{ opacity: selectedSlot ? 1 : 0.5 }}
                  >
                    {selectedSlot ? `Confirm ${selectedSlot}` : "Select a time slot"}
                  </button>
                </form>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
}
