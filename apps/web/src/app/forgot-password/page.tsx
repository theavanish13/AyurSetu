"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuthShell, FormNotice } from "@/components/auth/auth-shell";
import { OtpField } from "@/components/auth/otp-field";
import { requestOtp, resetPassword } from "@/lib/api/auth";
import { describeApiError } from "@/lib/api/errors";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"request" | "reset" | "done">("request");
  const [identifier, setIdentifier] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [devCode, setDevCode] = useState<string | undefined>();
  const [resendKey, setResendKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const sendCode = async () => {
    if (!identifier.trim()) {
      setError("Enter your email or mobile number.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await requestOtp(identifier.trim(), "RESET");
      setDevCode(res.devCode);
      setResendKey((k) => k + 1);
      setInfo(res.message);
      setStep("reset");
    } catch (err) {
      setError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return setError("Enter the 6-digit code.");
    if (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password))
      return setError("Password needs at least 8 characters, one uppercase letter and one number.");
    if (password !== confirm) return setError("The two passwords don’t match.");

    setBusy(true);
    setError(null);
    try {
      await resetPassword(identifier.trim(), code, password);
      setStep("done");
    } catch (err) {
      setError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell title="Reset your password" lead="We’ll send a one-time code to the email or mobile number on your account.">
      {step === "done" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h1 style={{ fontSize: "28px" }}>Password updated</h1>
          <FormNotice kind="success">
            Your password has been changed and you’ve been signed out on all devices. Log in with your new password.
          </FormNotice>
          <Link className="btn btn-primary btn-block" href="/login">
            Go to Login
          </Link>
        </div>
      ) : (
        <form
          onSubmit={step === "request" ? (e) => { e.preventDefault(); sendCode(); } : handleReset}
          style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          noValidate
        >
          <div>
            <h1 style={{ fontSize: "28px" }}>Forgot password</h1>
            <p className="muted" style={{ marginTop: "4px" }}>
              {step === "request" ? "Enter the email or mobile number you registered with." : "Enter the code and choose a new password."}
            </p>
          </div>

          {error && <FormNotice>{error}</FormNotice>}
          {info && !error && step === "reset" && <FormNotice kind="info">{info}</FormNotice>}

          <div className="form" style={{ gridTemplateColumns: "1fr" }}>
            <div className="field">
              <label htmlFor="f-id">Email or mobile number</label>
              <input
                id="f-id" placeholder="name@example.com or 98765 43210"
                className="input"
                autoComplete="username"
                value={identifier}
                readOnly={step === "reset"}
                onChange={(e) => setIdentifier(e.target.value)}
              />
              {step === "reset" && (
                <button type="button" className="link" style={{ alignSelf: "flex-start", fontSize: "13px" }} onClick={() => { setStep("request"); setCode(""); }}>
                  Use a different email or number
                </button>
              )}
            </div>

            {step === "reset" && (
              <>
                <OtpField id="f-otp" value={code} onChange={setCode} resendKey={resendKey} onResend={sendCode} devCode={devCode} />
                <div className="field">
                  <label htmlFor="f-pass">New password</label>
                  <input id="f-pass" placeholder="Create a new password" className="input" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <span className="hint">At least 8 characters, one uppercase letter and one number.</span>
                </div>
                <div className="field">
                  <label htmlFor="f-confirm">Confirm new password</label>
                  <input id="f-confirm" placeholder="Re-enter the new password" className="input" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
                </div>
              </>
            )}
          </div>

          <button className="btn btn-primary btn-block" disabled={busy}>
            {busy ? "Please wait…" : step === "request" ? "Send Reset Code" : "Set New Password"}
          </button>
          <Link className="link" href="/login" style={{ textAlign: "center", fontSize: "14px" }}>
            Back to login
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
