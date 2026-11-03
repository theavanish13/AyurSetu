"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/stores/app-store";

export function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useAppStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid email address");
      return;
    }
    showToast("Thank you for subscribing to regulatory updates!");
    setEmail("");
  };

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fcols">
          {/* Brand & Newsletter */}
          <div className="fbrand">
            <b>AyurSetu</b>
            <p>
              Regulatory support and a trusted marketplace for authentic Ayurvedic
              products, built for India&apos;s AYUSH ecosystem.
            </p>
            <form className="fnews" id="newsForm" onSubmit={handleSubscribe}>
              <input
                placeholder="Email for regulatory updates"
                aria-label="Email"
                id="newsEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>

          {/* Services Column */}
          <div>
            <h5>Services</h5>
            <Link href="/services/manufacturing-licence">Manufacturing Licence</Link>
            <Link href="/services/label-claims-review">Label &amp; Claims Review</Link>
            <Link href="/services/gmp-compliance">GMP Guidance</Link>
            <Link href="/services/export-documentation">Export Support</Link>
            <Link href="/services/classification-checker">Classification Checker</Link>
            <Link href="/services/track">Track Application</Link>
          </div>

          {/* Marketplace Column */}
          <div>
            <h5>Marketplace</h5>
            <Link href="/shop">Shop Products</Link>
            <Link href="/manufacturers">Become a Seller</Link>
            <Link href="/distributors">Distributors</Link>
            <Link href="/checkout">Your Cart</Link>
            <Link href="#ordertrack">Track Order</Link>
            <Link href="/account">My Account</Link>
          </div>

          {/* Company Column */}
          <div>
            <h5>Company</h5>
            <Link href="/about">About Us</Link>
            <Link href="/knowledge">Knowledge Hub</Link>
            <Link href="/help">Help Centre</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/login">Login / Register</Link>
          </div>

          {/* Policies Column */}
          <div>
            <h5>Policies</h5>
            <Link href="#legal-privacy">Privacy Policy</Link>
            <Link href="#legal-terms">Terms of Use</Link>
            <Link href="#legal-shipping">Shipping &amp; Returns</Link>
            <Link href="#legal-marketplace">Marketplace Policy</Link>
            <Link href="#legal-grievance">Grievance Officer</Link>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Statutory Regulatory Disclaimers */}
        <div className="fbot">
          <span>
            © 2026 AyurSetu. An independent private business, not a government website.
          </span>
          <span>
            “Approved for listing” means internal marketplace clearance only, not government approval.
          </span>
        </div>
      </div>
    </footer>
  );
}

