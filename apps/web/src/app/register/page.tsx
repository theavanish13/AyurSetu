"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/shared/icons-sprite";
import { AuthShell, FormNotice } from "@/components/auth/auth-shell";
import { OtpField } from "@/components/auth/otp-field";
import { registerAccount, requestOtp, safeNextPath, verifyContact, type AccountType } from "@/lib/api/auth";
import { describeApiError } from "@/lib/api/errors";

type RoleChoice = AccountType | "MANUFACTURER" | "BRAND_OWNER";

const ROLES: Array<{ id: RoleChoice; icon: string; title: string; description: string }> = [
  { id: "CUSTOMER", icon: "heart", title: "Customer", description: "Shop products" },
  { id: "MANUFACTURER", icon: "factory", title: "Manufacturer", description: "Licensing & selling" },
  { id: "DISTRIBUTOR", icon: "truck", title: "Distributor", description: "Wholesale buying" },
  { id: "BRAND_OWNER", icon: "tag", title: "Brand owner", description: "Loan licence & listing" },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MOBILE_REGEX = /^\+?[0-9][0-9\s-]{8,17}$/;

interface RegisterPageProps {
  searchParams?: Promise<{ next?: string }>;
}

export default function RegisterPage({ searchParams }: RegisterPageProps) {
  const params = searchParams ? use(searchParams) : undefined;
  const next = safeNextPath(params?.next);
  const router = useRouter();

  const [role, setRole] = useState<RoleChoice>("CUSTOMER");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [step, setStep] = useState<"details" | "verify">("details");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState<string | undefined>();
  const [resendKey, setResendKey] = useState(0);
  const [info, setInfo] = useState<string | null>(null);

  const isSellerRole = role === "MANUFACTURER" || role === "BRAND_OWNER";

  const validate = () => {
    const e: Record<string, string> = {};
    if (fullName.trim().length < 2) e.fullName = "Enter your full name.";
    if (!EMAIL_REGEX.test(email.trim())) e.email = "Enter a valid email address.";
    if (!MOBILE_REGEX.test(mobile.trim())) e.mobile = "Enter a valid mobile number.";
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password))
      e.password = "At least 8 characters, with one uppercase letter and one number.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSellerRole) {
      router.push(`/manufacturers/register?role=${role === "BRAND_OWNER" ? "brand-owner" : "manufacturer"}`);
      return;
    }
    if (!validate()) return;

    setBusy(true);
    setError(null);
    try {
      const res = await registerAccount({
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        mobile: mobile.trim(),
        password,
        accountType: role as AccountType,
      });
      setDevCode(res.verification.devCode);
      setResendKey((k) => k + 1);
      setStep("verify");
    } catch (err) {
      setError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) {
      setError("Enter the 6-digit code.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await verifyContact(email.trim().toLowerCase(), code);
      router.push(next);
    } catch (err) {
      setError(describeApiError(err).message);
      setBusy(false);
    }
  };

  const resend = async () => {
    setError(null);
    try {
      const res = await requestOtp(email.trim().toLowerCase(), "VERIFY");
      setDevCode(res.devCode);
      setResendKey((k) => k + 1);
      setInfo("A new code has been sent.");
    } catch (err) {
      setError(describeApiError(err).message);
    }
  };

  if (step === "verify") {
    return (
      <AuthShell title="Confirm your email">
        <form onSubmit={handleVerify} style={{ display: "flex", flexDirection: "column", gap: "18px" }} noValidate>
          <div>
            <h1 style={{ fontSize: "28px" }}>Check your inbox</h1>
            <p className="muted" style={{ marginTop: "4px" }}>
              Your account is ready. Enter the code we sent to <b>{email}</b> to verify your email address.
            </p>
          </div>
          {error && <FormNotice>{error}</FormNotice>}
          {info && !error && <FormNotice kind="info">{info}</FormNotice>}
          <OtpField id="r-otp" value={code} onChange={setCode} resendKey={resendKey} onResend={resend} devCode={devCode} />
          <button className="btn btn-primary btn-block" disabled={busy}>
            {busy ? "Verifying…" : "Verify Email"}
          </button>
          <button type="button" className="btn btn-outline btn-block" onClick={() => router.push(next)}>
            Skip for now
          </button>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell title="Create your account">
      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "18px" }} noValidate>
        <div>
          <h1 style={{ fontSize: "28px" }}>Create an account</h1>
          <p className="muted" style={{ marginTop: "4px" }}>
            One account for shopping, wholesale buying and tracking your licensing cases.
          </p>
        </div>

        {error && <FormNotice>{error}</FormNotice>}

        <div className="field">
          <label>I am a</label>
          <div className="roles">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`role ${role === r.id ? "on" : ""}`}
                aria-pressed={role === r.id}
                onClick={() => setRole(r.id)}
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

        {isSellerRole ? (
          <>
            <FormNotice kind="info">
              {role === "MANUFACTURER" ? "Manufacturers" : "Brand owners"} register through seller onboarding, which creates your
              login and verifies your business in one go. It takes about 15 minutes.
            </FormNotice>
            <button className="btn btn-primary btn-block">
              Continue to Seller Registration <Icon name="arrow" />
            </button>
          </>
        ) : (
          <>
            <div className="form" style={{ gridTemplateColumns: "1fr" }}>
              <div className="field">
                <label htmlFor="r-name">Full name <i>*</i></label>
                <input id="r-name" placeholder="e.g. Sunita Chauhan" className="input" autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                {errors.fullName && <span className="hint" style={{ color: "var(--bad)" }}>{errors.fullName}</span>}
              </div>
              <div className="field">
                <label htmlFor="r-email">Email address <i>*</i></label>
                <input id="r-email" placeholder="name@example.com" className="input" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                {errors.email && <span className="hint" style={{ color: "var(--bad)" }}>{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="r-mobile">Mobile number <i>*</i></label>
                <input id="r-mobile" className="input" type="tel" autoComplete="tel" placeholder="+91 98765 43210" value={mobile} onChange={(e) => setMobile(e.target.value)} />
                {errors.mobile && <span className="hint" style={{ color: "var(--bad)" }}>{errors.mobile}</span>}
              </div>
              <div className="field">
                <label htmlFor="r-pass">Password <i>*</i></label>
                <input id="r-pass" placeholder="Create a password" className="input" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <span className="hint" style={errors.password ? { color: "var(--bad)" } : undefined}>
                  {errors.password || "At least 8 characters, one uppercase letter and one number."}
                </span>
              </div>
            </div>
            <button className="btn btn-primary btn-block" disabled={busy}>
              {busy ? "Creating account…" : "Create Account"}
            </button>
          </>
        )}

        <p className="muted" style={{ fontSize: "14px", textAlign: "center" }}>
          Already have an account?{" "}
          <Link className="link" href={`/login${params?.next ? `?next=${encodeURIComponent(next)}` : ""}`}>
            Log in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
