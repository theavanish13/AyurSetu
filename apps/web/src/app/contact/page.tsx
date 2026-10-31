"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { ManufacturerHero } from "@/components/manufacturers/manufacturer-hero";
import { FaqAccordion } from "@/components/manufacturers/faq-accordion";
import { FormNotice } from "@/components/auth/auth-shell";
import { ConsultationModal } from "@/components/services/consultation-modal";
import { REGULATORY_SERVICES } from "@/lib/services-data";
import { submitEnquiry, type EnquiryTopic } from "@/lib/api/support";
import { describeApiError } from "@/lib/api/errors";
import { useAuthStore } from "@/stores/auth-store";

const TOPICS: Array<[EnquiryTopic, string]> = [
  ["REGULATORY", "Regulatory"],
  ["MARKETPLACE", "Marketplace"],
  ["DISTRIBUTOR", "Distributor"],
  ["OTHER", "Other"],
];

const CONTACT_CARDS: Array<[icon: string, title: string, value: string, note: string, href?: string]> = [
  ["phone", "Call us", "+91 98765 43210", "Mon – Sat, 9 AM – 6 PM", "tel:+919876543210"],
  ["mail", "Email", "support@ayursetu.com", "Replies within one working day", "mailto:support@ayursetu.com"],
  ["pin", "Office", "Registered office, India", "Visits by appointment"],
  ["shield", "Grievance officer", "grievance@ayursetu.com", "Acknowledged within 48 hours", "mailto:grievance@ayursetu.com"],
];

const FAQS: Array<[string, string]> = [
  ["How quickly will I hear back?", "Within one working day for all enquiries. Urgent order issues are answered the same day."],
  ["Is the first consultation free?", "A 20-minute introductory call is free. Paid services start after you accept a quotation."],
  [
    "How do I raise a complaint about a product?",
    "Use the Marketplace topic above or write to our grievance officer. We acknowledge within 48 hours.",
  ],
  [
    "I’m tracking an application. Where do I look?",
    "Seller applications (AS-MFR references) are on the seller tracker; licensing cases (AS-REG references) are on the case tracker.",
  ],
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^\+?[0-9][0-9\s-]{8,17}$/;
const ALLOWED = ["application/pdf", "image/jpeg", "image/png"];

export default function ContactPage() {
  const user = useAuthStore((s) => s.user);
  const fileInputId = useId();

  const [topic, setTopic] = useState<EnquiryTopic>("REGULATORY");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [serviceSlug, setServiceSlug] = useState("");
  const [callbackDate, setCallbackDate] = useState("");
  const [message, setMessage] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ referenceNumber: string; message: string } | null>(null);
  const [bookOpen, setBookOpen] = useState(false);

  // Prefill for signed-in users after hydration (the auth store only rehydrates in the browser).
  useEffect(() => {
    if (!user) return;
    setFullName((v) => v || user.name || "");
    setMobile((v) => v || user.phone || "");
    setEmail((v) => v || user.email || "");
    setCompany((v) => v || user.organizationName || "");
  }, [user]);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const accepted = Array.from(list).filter((f) => ALLOWED.includes(f.type) && f.size <= 10 * 1024 * 1024);
    if (accepted.length < list.length) setErrors((e) => ({ ...e, files: "Only PDF, JPG or PNG files up to 10 MB are accepted." }));
    setFiles((prev) => [...prev, ...accepted].slice(0, 5));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v: Record<string, string> = {};
    if (fullName.trim().length < 2) v.fullName = "Enter your name.";
    if (!MOBILE_REGEX.test(mobile.trim())) v.mobile = "Enter a valid mobile number.";
    if (!EMAIL_REGEX.test(email.trim())) v.email = "Enter a valid email address.";
    if (message.trim().length < 10) v.message = "Tell us a little more (at least 10 characters).";
    if (callbackDate && new Date(callbackDate) < new Date(new Date().toDateString())) v.callbackDate = "Choose today or a later date.";
    setErrors(v);
    if (Object.keys(v).length) return;

    setBusy(true);
    setSubmitError(null);
    try {
      const res = await submitEnquiry({
        topic,
        fullName: fullName.trim(),
        mobile: mobile.trim(),
        email: email.trim().toLowerCase(),
        companyName: company.trim() || undefined,
        serviceSlug: topic === "REGULATORY" && serviceSlug ? serviceSlug : undefined,
        preferredCallbackDate: callbackDate || undefined,
        message: message.trim(),
        attachments: files.length
          ? files.map((f) => ({ fileName: f.name, mimeType: f.type, fileSizeBytes: f.size }))
          : undefined,
      });
      setResult({ referenceNumber: res.referenceNumber, message: res.message });
    } catch (err) {
      setSubmitError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const err = (k: string) => errors[k] && <span className="hint" style={{ color: "var(--bad)" }}>{errors[k]}</span>;

  return (
    <div className="contact-page">
      <ManufacturerHero
        crumbs={[["Contact Us"]]}
        eyebrow="Contact & consultation"
        title="Talk to our team"
        lead="Licensing question, seller onboarding or an order issue. We reply within one working day."
      />

      <section className="band">
        <div className="wrap contact-grid" id="contactGrid">
          {result ? (
            <div className="card success">
              <div className="big">
                <Icon name="check" />
              </div>
              <h2>Message sent</h2>
              <p className="muted" style={{ maxWidth: "52ch" }}>
                {result.message} A confirmation has been sent to {email.trim()}.
              </p>
              <span className="ref">{result.referenceNumber}</span>
              <p className="muted" style={{ fontSize: "13px" }}>Quote this reference if you follow up.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setResult(null);
                  setMessage("");
                  setFiles([]);
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="card" onSubmit={handleSubmit} style={{ padding: "32px", gap: "20px" }} noValidate>
              <div>
                <h2>Send us a message</h2>
                <p className="muted" style={{ marginTop: "6px" }}>
                  Choose a topic so it reaches the right team.
                </p>
              </div>

              <div className="seg" role="radiogroup" aria-label="Topic">
                {TOPICS.map(([id, label]) => (
                  <button key={id} type="button" role="radio" aria-checked={topic === id} className={topic === id ? "on" : ""} onClick={() => setTopic(id)}>
                    {label}
                  </button>
                ))}
              </div>

              {submitError && <FormNotice>{submitError}</FormNotice>}

              <div className="form">
                <div className="field">
                  <label htmlFor="k-name">Full name <i>*</i></label>
                  <input id="k-name" placeholder="e.g. Ramesh Menon" className="input" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  {err("fullName")}
                </div>
                <div className="field">
                  <label htmlFor="k-mobile">Mobile <i>*</i></label>
                  <input id="k-mobile" placeholder="+91 98765 43210" className="input" type="tel" autoComplete="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} />
                  {err("mobile")}
                </div>
                <div className="field">
                  <label htmlFor="k-email">Email <i>*</i></label>
                  <input id="k-email" placeholder="name@company.com" className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  {err("email")}
                </div>
                <div className="field">
                  <label htmlFor="k-company">Company</label>
                  <input id="k-company" placeholder="Company or brand name (optional)" className="input" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
                </div>
                {topic === "REGULATORY" && (
                  <div className="field">
                    <label htmlFor="k-service">Service needed</label>
                    <select id="k-service" value={serviceSlug} onChange={(e) => setServiceSlug(e.target.value)}>
                      <option value="">Not sure yet</option>
                      {REGULATORY_SERVICES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="field">
                  <label htmlFor="k-date">Preferred callback date</label>
                  <input id="k-date" className="input" type="date" value={callbackDate} onChange={(e) => setCallbackDate(e.target.value)} />
                  {err("callbackDate")}
                </div>
                <div className="field full">
                  <label htmlFor="k-msg">
                    {topic === "MARKETPLACE" ? "Order number and what went wrong" : "Tell us about your product or question"} <i>*</i>
                  </label>
                  <textarea id="k-msg" placeholder="Tell us about your product, licence question or order issue…" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={4000} />
                  {err("message")}
                </div>
              </div>

              <div>
                <label
                  className="drop-zone"
                  htmlFor={fileInputId}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    addFiles(e.dataTransfer.files);
                  }}
                >
                  <Icon name="upload" />
                  <b>Attach documents (optional)</b>
                  <span>Drag files here or browse · PDF, JPG or PNG up to 10 MB · max 5</span>
                  <input
                    id={fileInputId}
                    type="file"
                    multiple
                    hidden
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => {
                      addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
                {err("files")}
                {files.length > 0 && (
                  <div className="files">
                    {files.map((f, i) => (
                      <div key={`${f.name}-${i}`} className="file">
                        <Icon name="doc" />
                        <span>{f.name}</span>
                        <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                          <Icon name="x" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button className="btn btn-primary" disabled={busy} style={{ alignSelf: "flex-start" }}>
                {busy ? "Sending…" : "Send Message"} <Icon name="arrow" />
              </button>
            </form>
          )}

          <aside style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="card" style={{ background: "linear-gradient(120deg,#f2f8ec,#e4efd8)", borderColor: "#d6e6ca" }}>
              <div className="ibox" style={{ background: "#fff" }}>
                <Icon name="clock" />
              </div>
              <h3>Prefer to talk?</h3>
              <p>Pick a free 20-minute slot with a regulatory consultant.</p>
              <button type="button" className="btn btn-primary btn-block" onClick={() => setBookOpen(true)}>
                Book a Call
              </button>
            </div>
            {CONTACT_CARDS.map(([icon, title, value, note, href]) => (
              <div key={title} className="card" style={{ flexDirection: "row", gap: "14px", padding: "20px" }}>
                <div className="ibox">
                  <Icon name={icon} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <b>{title}</b>
                  {href ? (
                    <a href={href} style={{ display: "block", fontWeight: 600, color: "var(--forest)", overflowWrap: "anywhere" }}>
                      {value}
                    </a>
                  ) : (
                    <div style={{ fontWeight: 600, color: "var(--forest)" }}>{value}</div>
                  )}
                  <div className="muted" style={{ fontSize: "13px" }}>
                    {note}
                  </div>
                </div>
              </div>
            ))}
            <div className="card" style={{ gap: "8px", padding: "20px" }}>
              <b>Tracking something?</b>
              <Link className="link" href="/manufacturers/track">
                Seller application (AS-MFR) <Icon name="arrow" />
              </Link>
              <Link className="link" href="/services/track">
                Licensing case (AS-REG) <Icon name="arrow" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="band tight bg-mist">
        <div className="wrap" style={{ maxWidth: "860px" }}>
          <h2 style={{ marginBottom: "20px" }}>Common questions</h2>
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      <ConsultationModal
        isOpen={bookOpen}
        onClose={() => setBookOpen(false)}
        prefilledNotes="Free 20-minute introductory call requested from the Contact page."
      />
    </div>
  );
}
