"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Phone,
  User,
  UserPlus,
  Heart,
  ShoppingCart,
  Search,
  Menu,
} from "lucide-react";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";
import { useAuthStore } from "@/stores/auth-store";
import { UserMenu } from "@/components/layout/user-menu";
import { useUnifiedCart } from "@/lib/unified-cart";
import { PRODUCTS, SERVICES, ARTICLES, CATS } from "@/lib/prototype-data";
import { knowledgeSlugForPrototypeId } from "@/lib/api/knowledge";

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function Header() {
  const router = useRouter();
  const {
    wishlist,
    setDrawerOpen,
    isMenuOpen,
    setMenuOpen,
    isAnnounceDismissed,
    dismissAnnounce,
  } = useAppStore();
  const authUser = useAuthStore((s) => s.user);

  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestOpen, setSuggestOpen] = useState(false);
  const searchContainerRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Total cart count
  const unifiedCount = useUnifiedCart().count;
  const cartCount = mounted ? unifiedCount : 0;

  const wishCount = mounted ? wishlist.length : 0;
  // Persisted auth only exists in the browser; gate on mount to avoid a hydration mismatch.
  const isLoggedIn = mounted && Boolean(authUser);

  // Search filtering
  const q = searchQuery.trim().toLowerCase();
  const matchedProducts = q.length >= 2
    ? PRODUCTS.filter((p) =>
        (p.name + " " + p.brand + " " + p.cat).toLowerCase().includes(q)
      ).slice(0, 5)
    : [];
  const matchedServices = q.length >= 2
    ? SERVICES.filter((s) => (s.t + " " + s.s).toLowerCase().includes(q)).slice(0, 3)
    : [];
  const matchedArticles = q.length >= 2
    ? ARTICLES.filter((a) => (a.t + " " + a.d + " " + a.c).toLowerCase().includes(q)).slice(0, 2)
    : [];

  const hasSuggestions =
    matchedProducts.length > 0 ||
    matchedServices.length > 0 ||
    matchedArticles.length > 0;

  // Click outside to close suggestions
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSuggestOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      {!isAnnounceDismissed && (
        <div className="announce" id="announce">
          <div className="wrap">
            <span>
              <b>Free 20-min consultation</b> for first-time manufacturers ·{" "}
              <Link href="/contact">Book now</Link>
            </span>
            <span>Free delivery above ₹499</span>
            <span>
              Use <b>AYUR10</b> for 10% off
            </span>
          </div>
          <button
            className="ax"
            id="annClose"
            aria-label="Dismiss announcement"
            onClick={dismissAnnounce}
          >
            <Icon name="x" style={{ width: "16px", height: "16px" }} />
          </button>
        </div>
      )}

      {/* Main Sticky Header */}
      <header className="site-header">
        <div className="wrap head-main">
          {/* Brand Logo */}
          <Link className="brand" href="/" aria-label="AyurSetu home">
            <svg>
              <use href="#logo" />
            </svg>
            <div>
              <b>
                Ayur<em>Setu</em>
              </b>
              <small>COMPLIANCE &nbsp;|&nbsp; CARE &nbsp;|&nbsp; COMMERCE</small>
            </div>
          </Link>

          {/* Search Bar with Autocomplete Suggestions */}
          <form
            className="h-search"
            id="hSearch"
            role="search"
            ref={searchContainerRef}
            onMouseLeave={() => setSuggestOpen(false)}
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                router.push(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
                setSuggestOpen(false);
              }
            }}
          >
            <input
              id="hSearchIn"
              autoComplete="off"
              placeholder="Search Ayurvedic products, brands or services..."
              aria-label="Search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSuggestOpen(e.target.value.trim().length >= 2);
              }}
              onFocus={() => {
                if (searchQuery.trim().length >= 2) setSuggestOpen(true);
              }}
            />
            <button aria-label="Search" type="submit">
              <Icon name="search" />
            </button>

            {suggestOpen && (
              <div className="suggest" id="suggest">
                {!hasSuggestions ? (
                  <div className="sg-empty">
                    No results for &quot;{searchQuery}&quot;
                  </div>
                ) : (
                  <>
                    {matchedProducts.length > 0 && (
                      <>
                        <div className="sg-h">Products</div>
                        {matchedProducts.map((p) => {
                          const catSlug = toSlug(p.cat);
                          const prodSlug = toSlug(p.name);
                          return (
                            <Link
                              key={p.id}
                              className="sg-i"
                              href={`/shop/${catSlug}/${prodSlug}`}
                              onClick={() => setSuggestOpen(false)}
                            >
                              <span>
                                <b>{p.name}</b>
                                <small>{p.brand} · {p.cat}</small>
                              </span>
                              <em>₹{p.price}</em>
                            </Link>
                          );
                        })}
                      </>
                    )}

                    {matchedServices.length > 0 && (
                      <>
                        <div className="sg-h">Regulatory Services</div>
                        {matchedServices.map((s) => {
                          const serviceSlugMap: Record<string, string> = {
                            mfg: "manufacturing-licence",
                            loan: "loan-licence",
                            class: "product-classification",
                            label: "label-claims-review",
                            gmp: "gmp-compliance",
                            export: "export-documentation",
                          };
                          const slug = serviceSlugMap[s.id] || s.id;
                          return (
                            <Link
                              key={s.id}
                              className="sg-i"
                              href={`/services/${slug}`}
                              onClick={() => setSuggestOpen(false)}
                            >
                              <span>
                                <b>{s.t}</b>
                                <small>Starting from ₹{s.price.toLocaleString("en-IN")} · {s.time}</small>
                              </span>
                            </Link>
                          );
                        })}
                      </>
                    )}

                    {matchedArticles.length > 0 && (
                      <>
                        <div className="sg-h">Knowledge Hub</div>
                        {matchedArticles.map((a) => (
                          <Link
                            key={a.id}
                            className="sg-i"
                            href={`/knowledge/${knowledgeSlugForPrototypeId(a.id)}`}
                            onClick={() => setSuggestOpen(false)}
                          >
                            <span>
                              <b>{a.t}</b>
                              <small>{a.c} · {a.m} min read</small>
                            </span>
                          </Link>
                        ))}
                      </>
                    )}

                    <Link
                      className="sg-all"
                      href={`/shop?q=${encodeURIComponent(searchQuery.trim())}`}
                      onClick={() => setSuggestOpen(false)}
                    >
                      See all results for &quot;{searchQuery}&quot; <Icon name="arrow" />
                    </Link>
                  </>
                )}
              </div>
            )}
          </form>

          {/* Right Controls & Utilities */}
          <div className="h-right">
            {/* Phone Support */}
            <div className="h-phone">
              <div className="h-phone-pill">
                <Phone className="h-phone-icon" strokeWidth={2} aria-hidden="true" />
              </div>
              <div className="h-phone-text">
                <b>+91 98765 43210</b>
                <small>Mon – Sat, 9 AM – 6 PM</small>
              </div>
            </div>

            {/* Vertical Divider */}
            <div className="h-divider" aria-hidden="true" />

            {/* Login Button */}
            {isLoggedIn ? (
              <UserMenu />
            ) : (
              <Link className="h-login-btn" href="/login">
                <User className="h-btn-icon" strokeWidth={2} />
                <span>Login</span>
              </Link>
            )}

            {/* Register Button */}
            {!isLoggedIn && (
              <Link className="h-register-btn" href="/register" data-reg>
                <UserPlus className="h-btn-icon" strokeWidth={2} />
                <span>Register</span>
              </Link>
            )}

            {/* Wishlist Button */}
            <Link
              className="h-circle-btn"
              href={isLoggedIn ? "/account/wishlist" : "/login?next=/account/wishlist"}
              aria-label="Wishlist"
            >
              <Heart className="h-circle-icon" strokeWidth={2} />
              {wishCount > 0 && (
                <span className="h-circle-badge" id="wishCount">
                  {wishCount}
                </span>
              )}
            </Link>

            {/* Mobile Search Button (visible only on mobile) */}
            <Link className="h-circle-btn m-search" href="#search" aria-label="Search">
              <Search className="h-circle-icon" strokeWidth={2} />
            </Link>

            {/* Cart Button */}
            <button
              className="h-circle-btn"
              id="cartBtn"
              aria-label="Open cart"
              onClick={() => setDrawerOpen(true)}
            >
              <ShoppingCart className="h-circle-icon" strokeWidth={2} />
              <span className="h-circle-badge" id="cartCount">
                {cartCount}
              </span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              className="menu-btn"
              id="menuBtn"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Primary Navigation Bar */}
        <div className="wrap">
          <nav
            className={`nav ${isMenuOpen ? "open" : ""}`}
            id="nav"
            onClick={(e) => {
              // Hide the dropdown under the pointer after a link is chosen (hover-capable devices only).
              if (!window.matchMedia("(hover: hover)").matches) return;
              const item = (e.target as HTMLElement).closest(".drop")?.parentElement;
              item?.classList.add("suppress");
            }}
            onMouseOut={(e) => {
              const item = (e.target as HTMLElement).closest(".nav > div");
              if (item && !item.contains(e.relatedTarget as Node | null)) item.classList.remove("suppress");
            }}
          >
            <div>
              <Link
                href="/"
                data-r="home"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </Link>
            </div>
            <div>
              <Link
                href="/services"
                data-r="services service"
                onClick={() => setMenuOpen(false)}
              >
                AYUSH Services <Icon name="down" />
              </Link>
              <div className="drop">
                <Link href="/services/manufacturing-licence" onClick={() => setMenuOpen(false)}>
                  Manufacturing Licence
                </Link>
                <Link href="/services/loan-licence" onClick={() => setMenuOpen(false)}>
                  Loan Licence Support
                </Link>
                <Link href="/services/product-classification" onClick={() => setMenuOpen(false)}>
                  Product Classification
                </Link>
                <Link href="/services/label-claims-review" onClick={() => setMenuOpen(false)}>
                  Label &amp; Claims Review
                </Link>
                <Link href="/services/gmp-compliance" onClick={() => setMenuOpen(false)}>
                  GMP &amp; Compliance
                </Link>
                <Link href="/services/export-documentation" onClick={() => setMenuOpen(false)}>
                  Export Documentation
                </Link>
                <Link href="/services/classification-checker" onClick={() => setMenuOpen(false)}>
                  Classification Checker
                </Link>
                <Link href="/services/track" onClick={() => setMenuOpen(false)}>
                  Track Your Application
                </Link>
              </div>
            </div>
            <div>
              <Link
                href="/shop"
                data-r="shop product cart"
                onClick={() => setMenuOpen(false)}
              >
                Shop Products <Icon name="down" />
              </Link>
              <div className="drop">
                <Link href="/shop" onClick={() => setMenuOpen(false)}>
                  All Formulations
                </Link>
                {CATS.map(([title, _]) => {
                  const catSlug = toSlug(title);
                  return (
                    <Link
                      key={catSlug}
                      href={`/shop/${catSlug}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {title}
                    </Link>
                  );
                })}
              </div>
            </div>
            <div>
              <Link
                href="/manufacturers"
                data-r="seller"
                onClick={() => setMenuOpen(false)}
              >
                For Manufacturers <Icon name="down" />
              </Link>
              <div className="drop">
                <Link href="/manufacturers" onClick={() => setMenuOpen(false)}>
                  Become a Seller
                </Link>
                <Link href="/manufacturers/register" onClick={() => setMenuOpen(false)}>
                  Start Registration
                </Link>
                <Link href="/manufacturers/regulatory-assistance" onClick={() => setMenuOpen(false)}>
                  Regulatory Assistance
                </Link>
                <Link href="/manufacturers/track" onClick={() => setMenuOpen(false)}>
                  Application Tracking
                </Link>
              </div>
            </div>
            <div>
              <Link
                href="/distributors"
                data-r="distributors"
                onClick={() => setMenuOpen(false)}
              >
                Distributors <Icon name="down" />
              </Link>
              <div className="drop">
                <Link href="/register" onClick={() => setMenuOpen(false)}>
                  Join Network
                </Link>
                <Link
                  href="/distributors#catalogue"
                  onClick={() => setMenuOpen(false)}
                >
                  Wholesale Catalogue
                </Link>
                <Link
                  href="/distributors#quote"
                  onClick={() => setMenuOpen(false)}
                >
                  Request a Quote
                </Link>
                <Link href="/distributors/track" onClick={() => setMenuOpen(false)}>
                  Track an Enquiry
                </Link>
              </div>
            </div>
            <div>
              <Link
                href="/knowledge"
                data-r="knowledge article"
                onClick={() => setMenuOpen(false)}
              >
                Knowledge Hub <Icon name="down" />
              </Link>
              <div className="drop">
                <Link href="/knowledge" onClick={() => setMenuOpen(false)}>
                  Guides &amp; Articles
                </Link>
                <Link href="/knowledge/drug-supplement-or-cosmetic-how-herbal-products-are-classified" onClick={() => setMenuOpen(false)}>
                  Drug, Supplement or Cosmetic?
                </Link>
                <Link href="/knowledge/document-checklist-for-a-first-time-manufacturing-licence" onClick={() => setMenuOpen(false)}>
                  Licence Document Checklist
                </Link>
              </div>
            </div>
            <div>
              <Link
                href="/about"
                data-r="about"
                onClick={() => setMenuOpen(false)}
              >
                About Us
              </Link>
            </div>
            <div>
              <Link
                href="/contact"
                data-r="contact"
                onClick={() => setMenuOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
