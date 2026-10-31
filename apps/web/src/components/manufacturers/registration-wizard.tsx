"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { DocumentUploader, type StagedDocument } from "./document-uploader";
import {
  CERTIFICATION_OPTIONS,
  CONSTITUTION_OPTIONS,
  DOCUMENT_REQUIREMENTS,
  INDIAN_STATES,
  LICENCE_TYPE_OPTIONS,
  PRODUCT_CATEGORY_OPTIONS,
  REGISTRATION_ROLES,
  SELLER_PLANS,
  type Constitution,
  type LicenceType,
  type SellerPlanId,
  type SellerRole,
} from "@/lib/manufacturers-data";
import {
  describeApiError,
  submitManufacturerApplication,
  type ManufacturerApplicationPayload,
} from "@/lib/api/manufacturers";

const STEPS = ["Account", "Business", "Facility", "Documents", "Review"];

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const GSTIN_REGEX = /^(0[1-9]|[1-2][0-9]|3[0-7]|97)[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^\+?[0-9][0-9\s-]{8,17}$/;
const PINCODE_REGEX = /^[1-8][0-9]{5}$/;

interface FormState {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  registrationRole: SellerRole;
  sellerPlan: SellerPlanId;
  legalName: string;
  tradeName: string;
  constitution: Constitution;
  panNumber: string;
  gstin: string;
  registeredAddress: string;
  city: string;
  state: string;
  postalCode: string;
  contactPerson: string;
  authorisedRepresentative: string;
  facilityAddress: string;
  sameAsRegistered: boolean;
  licenceType: LicenceType;
  licenceNumber: string;
  issuingAuthority: string;
  licenceValidUntil: string;
  certifications: string[];
  productCategories: string[];
  needsLicensingSupport: boolean;
}

type Errors = Partial<Record<keyof FormState | "documents" | "consent", string>>;

function validateStep(step: number, f: FormState, docs: StagedDocument[], consent: boolean): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (f.fullName.trim().length < 2) e.fullName = "Enter your full name as on PAN.";
    if (!EMAIL_REGEX.test(f.email.trim())) e.email = "Enter a valid work email.";
    if (!MOBILE_REGEX.test(f.mobile.trim())) e.mobile = "Enter a valid mobile number.";
    if (f.password.length < 8 || !/[A-Z]/.test(f.password) || !/[0-9]/.test(f.password))
      e.password = "At least 8 characters, with one uppercase letter and one number.";
  }
  if (step === 1) {
    if (f.legalName.trim().length < 3) e.legalName = "Enter the legal business name.";
    if (!PAN_REGEX.test(f.panNumber.trim().toUpperCase())) e.panNumber = "PAN should look like ABCDE1234F.";
    if (f.gstin.trim() && !GSTIN_REGEX.test(f.gstin.trim().toUpperCase())) e.gstin = "Enter a valid 15-character GSTIN.";
    if (f.registeredAddress.trim().length < 8) e.registeredAddress = "Enter the full registered address.";
    if (!f.state) e.state = "Select a state.";
    if (f.postalCode.trim() && !PINCODE_REGEX.test(f.postalCode.trim())) e.postalCode = "Enter a valid 6-digit PIN code.";
    if (f.contactPerson.trim().length < 2) e.contactPerson = "Enter a contact person.";
    if (f.authorisedRepresentative.trim().length < 2) e.authorisedRepresentative = "Enter the authorised representative.";
  }
  if (step === 2) {
    const facility = f.sameAsRegistered ? f.registeredAddress : f.facilityAddress;
    if (facility.trim().length < 8) e.facilityAddress = "Enter the facility address.";
    if (f.licenceValidUntil && new Date(f.licenceValidUntil) < new Date(new Date().toDateString()))
      e.licenceValidUntil = "This licence appears to have expired.";
  }
  if (step === 3) {
    const missing = DOCUMENT_REQUIREMENTS.filter((r) => r.required && !docs.some((d) => d.documentType === r.type));
    if (missing.length) e.documents = `Upload the required documents: ${missing.map((m) => m.label).join(", ")}.`;
  }
  if (step === 4 && !consent) e.consent = "Please confirm and accept the Seller Agreement to submit.";
  return e;
}

function FieldError({ msg }: { msg?: string }) {
  return msg ? (
    <span className="hint" style={{ color: "var(--bad)" }} role="alert">
      {msg}
    </span>
  ) : null;
}

interface RegistrationWizardProps {
  initialPlan?: SellerPlanId;
  initialRole?: SellerRole;
}

export function RegistrationWizard({ initialPlan = "STARTER", initialRole = "MANUFACTURER" }: RegistrationWizardProps) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    registrationRole: initialRole,
    sellerPlan: initialPlan,
    legalName: "",
    tradeName: "",
    constitution: "PVT_LTD",
    panNumber: "",
    gstin: "",
    registeredAddress: "",
    city: "",
    state: "",
    postalCode: "",
    contactPerson: "",
    authorisedRepresentative: "",
    facilityAddress: "",
    sameAsRegistered: false,
    licenceType: initialRole === "BRAND_OWNER" ? "LOAN_LICENCE" : "ASU_DRUG_MANUFACTURING",
    licenceNumber: "",
    issuingAuthority: "",
    licenceValidUntil: "",
    certifications: [],
    productCategories: [],
    needsLicensingSupport: false,
  });
  const [documents, setDocuments] = useState<StagedDocument[]>([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<{ referenceNumber: string; message: string } | null>(null);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleIn = (key: "certifications" | "productCategories", value: string) => {
    setForm((f) => {
      let next = f[key].includes(value) ? f[key].filter((v) => v !== value) : [...f[key], value];
      if (key === "certifications") {
        // "None yet" is exclusive with real certifications.
        next = value === "NONE" ? (next.includes("NONE") ? ["NONE"] : []) : next.filter((v) => v !== "NONE");
      }
      return { ...f, [key]: next };
    });
  };

  const goTo = (target: number) => {
    // Moving forward validates every step in between; moving back is always allowed.
    for (let s = step; s < target; s++) {
      const e = validateStep(s, form, documents, consent);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(s);
        return;
      }
    }
    setErrors({});
    setStep(target);
    if (typeof window !== "undefined") document.getElementById("wizard")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async () => {
    for (let s = 0; s <= 4; s++) {
      const e = validateStep(s, form, documents, consent);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(s);
        return;
      }
    }

    const payload: ManufacturerApplicationPayload = {
      fullName: form.fullName.trim(),
      email: form.email.trim().toLowerCase(),
      mobile: form.mobile.trim(),
      password: form.password,
      registrationRole: form.registrationRole,
      sellerPlan: form.sellerPlan,
      legalName: form.legalName.trim(),
      tradeName: form.tradeName.trim() || undefined,
      constitution: form.constitution,
      panNumber: form.panNumber.trim().toUpperCase(),
      gstin: form.gstin.trim().toUpperCase() || undefined,
      registeredAddress: form.registeredAddress.trim(),
      city: form.city.trim() || undefined,
      state: form.state,
      postalCode: form.postalCode.trim() || undefined,
      contactPerson: form.contactPerson.trim(),
      authorisedRepresentative: form.authorisedRepresentative.trim(),
      facilityAddress: (form.sameAsRegistered ? form.registeredAddress : form.facilityAddress).trim(),
      licenceType: form.licenceType,
      licenceNumber: form.licenceType === "NOT_LICENSED" ? undefined : form.licenceNumber.trim() || undefined,
      issuingAuthority: form.licenceType === "NOT_LICENSED" ? undefined : form.issuingAuthority.trim() || undefined,
      licenceValidUntil: form.licenceType === "NOT_LICENSED" ? undefined : form.licenceValidUntil || undefined,
      certifications: form.certifications.filter((c) => c !== "NONE"),
      productCategories: form.productCategories,
      needsLicensingSupport: form.needsLicensingSupport || form.licenceType === "NOT_LICENSED",
      documents: documents.map(({ key: _key, ...d }) => d),
      consentAccepted: consent,
    };

    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await submitManufacturerApplication(payload);
      setResult({ referenceNumber: res.referenceNumber, message: res.message });
      setStep(5);
    } catch (err) {
      setSubmitError(describeApiError(err).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 5 && result) {
    return (
      <div className="success">
        <div className="big">
          <Icon name="check" />
        </div>
        <h2>Application submitted</h2>
        <p className="muted" style={{ maxWidth: "52ch" }}>
          {result.message}
        </p>
        <span className="ref">{result.referenceNumber}</span>
        <p className="muted" style={{ fontSize: "13px" }}>
          Save this reference. You’ll need it with your registered email or mobile to track the application.
        </p>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            className="btn btn-primary"
            href={`/manufacturers/track?ref=${encodeURIComponent(result.referenceNumber)}`}
          >
            Track Application
          </Link>
          <Link className="btn btn-outline" href="/manufacturers/regulatory-assistance">
            Explore Licensing Services
          </Link>
        </div>
      </div>
    );
  }

  const plan = SELLER_PLANS.find((p) => p.id === form.sellerPlan)!;
  const roleInfo = REGISTRATION_ROLES.find((r) => r.id === form.registrationRole)!;
  const licenceLabel = LICENCE_TYPE_OPTIONS.find(([v]) => v === form.licenceType)?.[1];

  return (
    <div>
      <div className="wiz-steps">
        {STEPS.map((t, i) => (
          <div key={t} className={i < step ? "done" : i === step ? "on" : ""}>
            <b>{i < step ? <Icon name="tick" /> : i + 1}</b>
            <span>{t}</span>
          </div>
        ))}
      </div>

      {step === 0 && (
        <>
          <h3 style={{ marginBottom: "18px" }}>Create your seller account</h3>
          <div className="form">
            <div className="field">
              <label htmlFor="w-name">Full name <i>*</i></label>
              <input id="w-name" className="input" placeholder="As on PAN" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} autoComplete="name" />
              <FieldError msg={errors.fullName} />
            </div>
            <div className="field">
              <label htmlFor="w-email">Work email <i>*</i></label>
              <input id="w-email" className="input" type="email" placeholder="name@company.com" value={form.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" />
              <FieldError msg={errors.email} />
            </div>
            <div className="field">
              <label htmlFor="w-mobile">Mobile number <i>*</i></label>
              <input id="w-mobile" className="input" type="tel" placeholder="+91 98765 43210" value={form.mobile} onChange={(e) => set("mobile", e.target.value)} autoComplete="tel" />
              <FieldError msg={errors.mobile} />
            </div>
            <div className="field">
              <label htmlFor="w-pass">Password <i>*</i></label>
              <input id="w-pass" placeholder="Create a password" className="input" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} autoComplete="new-password" />
              {errors.password ? <FieldError msg={errors.password} /> : <span className="hint">At least 8 characters, one uppercase letter and one number. Already have an account? Use its password.</span>}
            </div>
            <div className="field full">
              <label>I am registering as</label>
              <div className="roles r3">
                {REGISTRATION_ROLES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`role ${form.registrationRole === r.id ? "on" : ""}`}
                    aria-pressed={form.registrationRole === r.id}
                    onClick={() => {
                      set("registrationRole", r.id);
                      if (r.id === "BRAND_OWNER" && form.licenceType === "ASU_DRUG_MANUFACTURING") set("licenceType", "LOAN_LICENCE");
                    }}
                  >
                    <Icon name={r.icon} />
                    <div>
                      <b>{r.title}</b>
                      <span>{r.description}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <div className="field full">
              <label htmlFor="w-plan">Seller plan</label>
              <select id="w-plan" value={form.sellerPlan} onChange={(e) => set("sellerPlan", e.target.value as SellerPlanId)}>
                {SELLER_PLANS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} — {p.price}
                    {p.perMonth ? " / month" : ""}
                  </option>
                ))}
              </select>
              <span className="hint">You can change plans later from your dashboard.</span>
            </div>
          </div>
        </>
      )}

      {step === 1 && (
        <>
          <h3 style={{ marginBottom: "18px" }}>Business information</h3>
          <div className="form">
            <div className="field">
              <label htmlFor="b-legal">Legal business name <i>*</i></label>
              <input id="b-legal" placeholder="As on your registration certificate" className="input" value={form.legalName} onChange={(e) => set("legalName", e.target.value)} autoComplete="organization" />
              <FieldError msg={errors.legalName} />
            </div>
            <div className="field">
              <label htmlFor="b-trade">Trade / brand name</label>
              <input id="b-trade" className="input" placeholder="If different" value={form.tradeName} onChange={(e) => set("tradeName", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="b-type">Business type</label>
              <select id="b-type" value={form.constitution} onChange={(e) => set("constitution", e.target.value as Constitution)}>
                {CONSTITUTION_OPTIONS.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="b-pan">PAN <i>*</i></label>
              <input id="b-pan" className="input" placeholder="ABCDE1234F" maxLength={10} style={{ textTransform: "uppercase" }} value={form.panNumber} onChange={(e) => set("panNumber", e.target.value)} />
              <FieldError msg={errors.panNumber} />
            </div>
            <div className="field">
              <label htmlFor="b-gst">GSTIN</label>
              <input id="b-gst" className="input" placeholder="Where applicable" maxLength={15} style={{ textTransform: "uppercase" }} value={form.gstin} onChange={(e) => set("gstin", e.target.value)} />
              <FieldError msg={errors.gstin} />
            </div>
            <div className="field">
              <label htmlFor="b-state">State <i>*</i></label>
              <select id="b-state" value={form.state} onChange={(e) => set("state", e.target.value)}>
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <FieldError msg={errors.state} />
            </div>
            <div className="field full">
              <label htmlFor="b-addr">Registered address <i>*</i></label>
              <input id="b-addr" placeholder="Building, street, area" className="input" value={form.registeredAddress} onChange={(e) => set("registeredAddress", e.target.value)} autoComplete="street-address" />
              <FieldError msg={errors.registeredAddress} />
            </div>
            <div className="field">
              <label htmlFor="b-city">City</label>
              <input id="b-city" placeholder="e.g. Pune" className="input" value={form.city} onChange={(e) => set("city", e.target.value)} autoComplete="address-level2" />
            </div>
            <div className="field">
              <label htmlFor="b-pin">PIN code</label>
              <input id="b-pin" placeholder="e.g. 411019" className="input" inputMode="numeric" maxLength={6} value={form.postalCode} onChange={(e) => set("postalCode", e.target.value)} autoComplete="postal-code" />
              <FieldError msg={errors.postalCode} />
            </div>
            <div className="field">
              <label htmlFor="b-contact">Contact person <i>*</i></label>
              <input id="b-contact" placeholder="Person we should call" className="input" value={form.contactPerson} onChange={(e) => set("contactPerson", e.target.value)} />
              <FieldError msg={errors.contactPerson} />
            </div>
            <div className="field">
              <label htmlFor="b-auth">Authorised representative <i>*</i></label>
              <input id="b-auth" className="input" placeholder="Name and designation" value={form.authorisedRepresentative} onChange={(e) => set("authorisedRepresentative", e.target.value)} />
              <FieldError msg={errors.authorisedRepresentative} />
            </div>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h3 style={{ marginBottom: "18px" }}>Manufacturing facility &amp; licences</h3>
          <div className="form">
            <div className="field full">
              <label htmlFor="c-addr">Facility address <i>*</i></label>
              <label className="check" style={{ fontWeight: 500 }}>
                <input type="checkbox" checked={form.sameAsRegistered} onChange={(e) => set("sameAsRegistered", e.target.checked)} />
                Same as registered address
              </label>
              {!form.sameAsRegistered && (
                <input id="c-addr" placeholder="Building, street, area, city, state" className="input" value={form.facilityAddress} onChange={(e) => set("facilityAddress", e.target.value)} />
              )}
              <FieldError msg={errors.facilityAddress} />
            </div>
            <div className="field">
              <label htmlFor="c-type">Licence type</label>
              <select id="c-type" value={form.licenceType} onChange={(e) => set("licenceType", e.target.value as LicenceType)}>
                {LICENCE_TYPE_OPTIONS.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
            {form.licenceType !== "NOT_LICENSED" && (
              <>
                <div className="field">
                  <label htmlFor="c-no">Licence number</label>
                  <input id="c-no" className="input" placeholder="If available" value={form.licenceNumber} onChange={(e) => set("licenceNumber", e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="c-auth">Issuing authority</label>
                  <input id="c-auth" className="input" placeholder="e.g. State Licensing Authority" value={form.issuingAuthority} onChange={(e) => set("issuingAuthority", e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="c-valid">Valid until</label>
                  <input id="c-valid" className="input" type="date" value={form.licenceValidUntil} onChange={(e) => set("licenceValidUntil", e.target.value)} />
                  <FieldError msg={errors.licenceValidUntil} />
                </div>
              </>
            )}
            <div className="field full">
              <label>Quality certifications</label>
              <div style={{ display: "flex", gap: "22px", flexWrap: "wrap" }}>
                {CERTIFICATION_OPTIONS.map(([v, l]) => (
                  <label key={v} className="check">
                    <input type="checkbox" checked={form.certifications.includes(v)} onChange={() => toggleIn("certifications", v)} />
                    {l}
                  </label>
                ))}
              </div>
            </div>
            <div className="field full">
              <label>Product categories you plan to sell</label>
              <div style={{ display: "flex", gap: "8px 22px", flexWrap: "wrap" }}>
                {PRODUCT_CATEGORY_OPTIONS.map(([v, l]) => (
                  <label key={v} className="check">
                    <input type="checkbox" checked={form.productCategories.includes(v)} onChange={() => toggleIn("productCategories", v)} />
                    {l}
                  </label>
                ))}
              </div>
            </div>
            {form.licenceType !== "NOT_LICENSED" && (
              <div className="field full">
                <label className="check">
                  <input type="checkbox" checked={form.needsLicensingSupport} onChange={(e) => set("needsLicensingSupport", e.target.checked)} />
                  I’d also like help from a regulatory consultant (renewals, new products, GMP)
                </label>
              </div>
            )}
          </div>
          <div className="notice green" style={{ marginTop: "18px" }}>
            <Icon name="info" />
            <span>
              Not licensed yet? Continue registration — we’ll flag your account for{" "}
              <Link className="link" href="/services/manufacturing-licence">Manufacturing Licence Assistance</Link>. You can list products once the applicable requirements are met.
            </span>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h3 style={{ marginBottom: "6px" }}>Upload documents</h3>
          <p className="muted" style={{ marginBottom: "18px" }}>
            Files are stored privately. Each upload is versioned, so nothing is silently replaced.
          </p>
          <DocumentUploader documents={documents} onChange={(d) => { setDocuments(d); setErrors((e) => ({ ...e, documents: undefined })); }} />
          {errors.documents && (
            <div className="notice" style={{ marginTop: "14px" }} role="alert">
              <Icon name="info" />
              <span>{errors.documents}</span>
            </div>
          )}
        </>
      )}

      {step === 4 && (
        <>
          <h3 style={{ marginBottom: "18px" }}>Review and submit</h3>
          <div className="grid2">
            {[
              ["Account", `${roleInfo.title} · ${form.fullName} · ${form.email} · ${form.mobile} · ${plan.title} plan`, 0],
              [
                "Business",
                `${form.legalName}${form.tradeName ? ` (${form.tradeName})` : ""} · ${CONSTITUTION_OPTIONS.find(([v]) => v === form.constitution)?.[1]} · PAN ${form.panNumber.toUpperCase()}${form.gstin ? ` · GSTIN ${form.gstin.toUpperCase()}` : ""} · ${[form.city, form.state].filter(Boolean).join(", ")}`,
                1,
              ],
              [
                "Facility",
                `${licenceLabel}${form.licenceNumber && form.licenceType !== "NOT_LICENSED" ? ` · ${form.licenceNumber}` : ""} · ${(form.sameAsRegistered ? form.registeredAddress : form.facilityAddress) || "—"}`,
                2,
              ],
              ["Documents", `${documents.length} file${documents.length === 1 ? "" : "s"} staged for review`, 3],
            ].map(([title, desc, idx]) => (
              <div key={title as string} className="card" style={{ padding: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <b>{title}</b>
                  <button type="button" className="link" onClick={() => setStep(idx as number)}>
                    Edit
                  </button>
                </div>
                <p style={{ overflowWrap: "anywhere" }}>{desc}</p>
              </div>
            ))}
          </div>
          <label className="check" style={{ marginTop: "18px" }}>
            <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setErrors((x) => ({ ...x, consent: undefined })); }} />
            <span>
              I confirm the information is accurate and agree to the <Link className="link" href="#legal-marketplace">Seller Agreement</Link> and{" "}
              <Link className="link" href="#legal-privacy">Privacy Policy</Link>.
            </span>
          </label>
          <FieldError msg={errors.consent} />
          {submitError && (
            <div className="notice" style={{ marginTop: "14px" }} role="alert">
              <Icon name="info" />
              <span>{submitError}</span>
            </div>
          )}
        </>
      )}

      <div className="wiz-foot">
        <button
          type="button"
          className="btn btn-outline"
          disabled={step === 0 || submitting}
          style={step === 0 ? { opacity: 0.4 } : undefined}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          <Icon name="left" /> Back
        </button>
        {step < 4 ? (
          <button type="button" className="btn btn-primary" onClick={() => goTo(step + 1)}>
            Continue <Icon name="arrow" />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" disabled={submitting} onClick={handleSubmit}>
            {submitting ? "Submitting…" : "Submit Application"} <Icon name="arrow" />
          </button>
        )}
      </div>
    </div>
  );
}
