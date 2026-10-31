"use client";

import React, { useEffect, useState } from "react";

interface OtpFieldProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  /** Seconds until "Resend" becomes available; restart by changing `resendKey`. */
  resendAfterSeconds?: number;
  resendKey?: number;
  onResend?: () => void;
  sentTo?: string;
  devCode?: string;
}

export function OtpField({
  id,
  value,
  onChange,
  resendAfterSeconds = 60,
  resendKey = 0,
  onResend,
  sentTo,
  devCode,
}: OtpFieldProps) {
  const [remaining, setRemaining] = useState(resendAfterSeconds);

  useEffect(() => {
    setRemaining(resendAfterSeconds);
    const t = setInterval(() => setRemaining((r) => (r > 0 ? r - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [resendKey, resendAfterSeconds]);

  return (
    <div className="field">
      <label htmlFor={id}>6-digit code</label>
      <input
        id={id}
        className="input"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        placeholder="••••••"
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 6))}
        style={{ letterSpacing: "8px", fontSize: "20px", fontWeight: 700, textAlign: "center" }}
      />
      <span className="hint" style={{ display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
        <span>{sentTo ? `Sent to ${sentTo}. Valid for 10 minutes.` : "Valid for 10 minutes."}</span>
        {onResend &&
          (remaining > 0 ? (
            <span>Resend in {remaining}s</span>
          ) : (
            <button type="button" className="link" onClick={onResend}>
              Resend code
            </button>
          ))}
      </span>
      {devCode && (
        <span className="hint" style={{ color: "var(--warn)" }}>
          Development mode: your code is <b>{devCode}</b> (not shown in production).
        </span>
      )}
    </div>
  );
}
