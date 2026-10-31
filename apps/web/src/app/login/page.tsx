"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/shared/icons-sprite";
import { AuthShell, FormNotice } from "@/components/auth/auth-shell";
import { OtpField } from "@/components/auth/otp-field";
import { loginWithOtp, loginWithPassword, requestOtp, safeNextPath } from "@/lib/api/auth";
import { describeApiError } from "@/lib/api/errors";

interface LoginPageProps {
  searchParams?: Promise<{ next?: string }>;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  const params = searchParams ? use(searchParams) : undefined;
  const next = safeNextPath(params?.next);
  const router = useRouter();

  const [mode, setMode] = useState<"password" | "otp">("password");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [code, setCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [devCode, setDevCode] = useState<string | undefined>();
  const [resendKey, setResendKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const switchMode = (m: "password" | "otp") => {
    setMode(m);
    setError(null);
    setInfo(null);
  };

  const sendCode = async () => {
    if (!identifier.trim()) {
      setError("Enter your email or mobile number.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await requestOtp(identifier.trim(), "LOGIN");
      setOtpSent(true);
      setDevCode(res.devCode);
      setResendKey((k) => k + 1);
      setInfo(res.message);
    } catch (err) {
      setError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "otp" && !otpSent) {
      await sendCode();
      return;
    }

    setBusy(true);
    try {
      if (mode === "password") {
        await loginWithPassword(identifier.trim(), password, rememberMe);
      } else {
        if (code.length !== 6) {
          setError("Enter the 6-digit code.");
          setBusy(false);
          return;
        }
        await loginWithOtp(identifier.trim(), code, rememberMe);
      }
      router.push(next);
    } catch (err) {
      setError(describeApiError(err).message);
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Good to see you again">
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }} noValidate>
        <div className="seg" role="tablist" aria-label="Account">
          <button type="button" className="on" role="tab" aria-selected="true">
            Login
          </button>
          <Link href={`/register${params?.next ? `?next=${encodeURIComponent(next)}` : ""}`} role="tab" aria-selected="false" style={{ padding: "9px 18px", fontWeight: 600, fontSize: "14px", color: "var(--mute)" }}>
            Register
          </Link>
        </div>

        <div>
          <h1 style={{ fontSize: "28px" }}>Log in</h1>
          <p className="muted" style={{ marginTop: "4px" }}>
            {mode === "password" ? "Use your email or mobile number and password." : "We’ll send a one-time code to your email or mobile."}
          </p>
        </div>

        {error && <FormNotice>{error}</FormNotice>}
        {info && !error && <FormNotice kind="info">{info}</FormNotice>}

        <div className="form" style={{ gridTemplateColumns: "1fr" }}>
          <div className="field">
            <label htmlFor="l-id">Email or mobile number <i>*</i></label>
            <input
              id="l-id"
              className="input"
              autoComplete="username"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (otpSent) setOtpSent(false);
              }}
              required
            />
          </div>

          {mode === "password" ? (
            <div className="field">
              <label htmlFor="l-pass">Password <i>*</i></label>
              <input
                id="l-pass"
                className="input"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          ) : (
            otpSent && (
              <OtpField
                id="l-otp"
                value={code}
                onChange={setCode}
                resendKey={resendKey}
                onResend={sendCode}
                sentTo={identifier.trim()}
                devCode={devCode}
              />
            )
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "14px", gap: "10px", flexWrap: "wrap" }}>
          <label className="check">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
            Keep me signed in
          </label>
          <Link className="link" href="/forgot-password">
            Forgot password?
          </Link>
        </div>

        <button className="btn btn-primary btn-block" disabled={busy}>
          {busy ? "Please wait…" : mode === "password" ? "Login" : otpSent ? "Verify & Login" : "Send Code"}
        </button>

        <button
          type="button"
          className="btn btn-outline btn-block"
          onClick={() => switchMode(mode === "password" ? "otp" : "password")}
        >
          <Icon name={mode === "password" ? "phone" : "lock"} /> {mode === "password" ? "Login with OTP" : "Login with password"}
        </button>

        <p className="muted" style={{ fontSize: "13.5px", textAlign: "center" }}>
          Manufacturer or brand owner? <Link className="link" href="/manufacturers/register">Register your business</Link>
        </p>
      </form>
    </AuthShell>
  );
}
