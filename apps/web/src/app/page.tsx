"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";
import {
  IMG,
  CATS,
  PRODUCTS,
  ARTICLES,
  Product,
} from "@/lib/prototype-data";

const toSlug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function HomePage() {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    compare,
    toggleCompare,
    setQuickViewProduct,
  } = useAppStore();

  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: number) => {
    if (trackRef.current) {
      const scrollAmount = trackRef.current.clientWidth * 0.75 * direction;
      trackRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section className="hero">
        <div className="hero-art">
          {IMG.hero && (
            <img
              src={IMG.hero}
              alt="Mortar and pestle with Ayurvedic herbs, oils and roots"
            />
          )}
        </div>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Your partner in AYUSH growth</span>
            <h1>
              From AYUSH Approval
              <br />
              to Market Success
            </h1>
            <p className="lead">
              Regulatory support, expert guidance and a trusted marketplace for
              authentic Ayurvedic products.
            </p>
            <div className="btns">
              <Link className="btn btn-primary" href="/services">
                Get AYUSH Licensing Support <Icon name="arrow" />
              </Link>
              <Link className="btn btn-outline" href="/shop">
                <Icon name="cart" /> Shop Ayurvedic Products
              </Link>
            </div>
            <div className="trust">
              <div>
                <span className="ti">
                  <Icon name="leaf" />
                </span>
                Expert
                <br />
                Consultation
              </div>
              <div>
                <span className="ti">
                  <Icon name="doccheck" />
                </span>
                End-to-End
                <br />
                Documentation
              </div>
              <div>
                <span className="ti">
                  <Icon name="check" />
                </span>
                Trusted Marketplace
                <br />
                for Verified Products
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Duo Panels Section: Regulatory Services vs Marketplace */}
      <section className="band tight">
        <div className="wrap duo">
          {/* Regulatory Services Panel */}
          <article className="panel reg">
            {IMG.svc_reg && <img className="art" src={IMG.svc_reg} alt="" />}
            <div className="body">
              <h2>AYUSH Regulatory Services</h2>
              <p className="muted">
                We help you get your Ayurvedic products compliant with AYUSH
                regulations.
              </p>
              <ul className="ilist two">
                <li>
                  <Icon name="check" />
                  Manufacturing Licence Assistance
                </li>
                <li>
                  <Icon name="check" />
                  Label &amp; Claims Review
                </li>
                <li>
                  <Icon name="check" />
                  Loan Licence Support
                </li>
                <li>
                  <Icon name="check" />
                  Documentation Support
                </li>
                <li>
                  <Icon name="check" />
                  Product Classification
                </li>
                <li>
                  <Icon name="check" />
                  GMP &amp; Compliance Guidance
                </li>
                <li>
                  <Icon name="check" />
                  Export Support
                </li>
              </ul>
              <Link className="btn btn-primary" href="/services">
                Get Consulting Support <Icon name="arrow" />
              </Link>
            </div>
          </article>

          {/* Marketplace Panel */}
          <article className="panel mkt">
            {IMG.svc_mkt && <img className="art" src={IMG.svc_mkt} alt="" />}
            <div className="body">
              <h2>Ayurvedic Product Marketplace</h2>
              <p className="muted">
                Discover authentic, high-quality Ayurvedic products from
                verified manufacturers.
              </p>
              <ul className="ilist">
                <li>
                  <Icon name="store" />
                  Wide Range of Ayurvedic Products
                </li>
                <li>
                  <Icon name="badge" />
                  Verified &amp; Compliant Brands
                </li>
                <li>
                  <Icon name="factory" />
                  Direct from Manufacturers
                </li>
                <li>
                  <Icon name="box" />
                  Retail &amp; Wholesale Options
                </li>
              </ul>
              <Link className="btn btn-gold" href="/shop">
                Explore Products <Icon name="arrow" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Shop by Category */}
      <section className="band tight" style={{ paddingTop: "20px" }}>
        <div className="wrap">
          <div className="sec-head">
            <h2>Shop by Category</h2>
            <Link className="link" href="/shop">
              View All Categories <Icon name="arrow" />
            </Link>
          </div>
          <div className="cats">
            {CATS.map(([categoryName, imgKey]) => (
              <Link
                className="cat"
                href={`/shop/${toSlug(categoryName)}`}
                key={categoryName}
                data-cat={categoryName}
              >
                {IMG[imgKey] && (
                  <img src={IMG[imgKey]} alt={categoryName} loading="lazy" />
                )}
                <span>{categoryName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Ayurvedic Products Carousel */}
      <section className="band tight" style={{ paddingTop: "20px" }}>
        <div className="wrap">
          <div className="sec-head">
            <h2>Featured Ayurvedic Products</h2>
            <Link className="link" href="/shop">
              View All Products <Icon name="arrow" />
            </Link>
          </div>
          <div className="carousel">
            <button
              className="arrow l"
              aria-label="Previous products"
              onClick={() => scrollTrack(-1)}
            >
              <Icon name="left" />
            </button>
            <div className="track" id="track" ref={trackRef}>
              {PRODUCTS.slice(0, 10).map((p: Product) => {
                const discount = p.mrp > 0 ? Math.round((1 - p.price / p.mrp) * 100) : 0;
                const isWished = wishlist.includes(p.id);
                const isCompared = compare.includes(p.id);
                const pUrl = `/shop/${toSlug(p.cat)}/${toSlug(p.name)}`;

                return (
                  <article className="pcard" key={p.id}>
                    {p.v && (
                      <span className="chip tag">
                        <Icon name="shield" />
                        Verified seller
                      </span>
                    )}

                    <button
                      className={`wish ${isWished ? "on" : ""}`}
                      aria-label={`Save ${p.name}`}
                      onClick={() => toggleWishlist(p.id)}
                    >
                      <Icon name="heart" />
                    </button>

                    <div className="pimg-wrap">
                      <Link className="pimg" href={pUrl}>
                        {IMG[p.img] && (
                          <img src={IMG[p.img]} alt={p.name} loading="lazy" />
                        )}
                      </Link>
                      <button
                        className="qv"
                        onClick={() => setQuickViewProduct(p)}
                      >
                        <Icon name="search" /> Quick view
                      </button>
                    </div>

                    <Link className="pname" href={pUrl}>
                      {p.name}
                    </Link>
                    <div className="pbrand">{p.brand}</div>

                    {/* Star ratings */}
                    <div className="stars">
                      {"★★★★★".slice(0, Math.round(p.r))}
                      <span style={{ color: "#d7dcd6" }}>
                        {"★★★★★".slice(Math.round(p.r))}
                      </span>
                      <i>
                        {p.r} ({p.n})
                      </i>
                    </div>

                    <div className="price">
                      ₹{p.price}
                      {p.mrp > 0 && (
                        <>
                          <s>₹{p.mrp}</s>
                          <em>{discount}% off</em>
                        </>
                      )}
                    </div>

                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => addToCart(p.id, 1)}
                    >
                      Add to Cart
                    </button>

                    <label className="cmp">
                      <input
                        type="checkbox"
                        checked={isCompared}
                        onChange={() => toggleCompare(p.id)}
                      />
                      Compare
                    </label>
                  </article>
                );
              })}
            </div>
            <button
              className="arrow r"
              aria-label="Next products"
              onClick={() => scrollTrack(1)}
            >
              <Icon name="right" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. How It Works Section */}
      <section className="band bg-mist">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>How It Works</h2>
              <p>From compliance to customers – we support you at every step.</p>
            </div>
          </div>
          <div className="steps">
            <div className="step">
              <div className="si">
                <Icon name="user" />
              </div>
              <b>1. Register</b>
              <span>Create your account</span>
            </div>
            <div className="step">
              <div className="si">
                <Icon name="chat" />
              </div>
              <b>2. Consultation</b>
              <span>Get expert guidance</span>
            </div>
            <div className="step">
              <div className="si">
                <Icon name="doc" />
              </div>
              <b>3. Documentation</b>
              <span>We help you prepare and submit</span>
            </div>
            <div className="step">
              <div className="si">
                <Icon name="shield" />
              </div>
              <b>4. AYUSH Approval</b>
              <span>Track and complete the process</span>
            </div>
            <div className="step">
              <div className="si">
                <Icon name="store" />
              </div>
              <b>5. List &amp; Sell</b>
              <span>Showcase your products on our marketplace</span>
            </div>
            <div className="step">
              <div className="si">
                <Icon name="chart" />
              </div>
              <b>6. Grow Your Business</b>
              <span>Reach customers and distributors</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. One Platform, Four Ways In */}
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>One platform, four ways in</h2>
              <p>
                Each role gets its own dashboard, connected to the same records so
                nobody re-enters the same details twice.
              </p>
            </div>
          </div>
          <div className="grid4">
            <div className="card hover role-card">
              <div className="ibox">
                <Icon name="factory" />
              </div>
              <h3>Manufacturers</h3>
              <p>
                Licensing support, a secure document vault and product listings
                in one account.
              </p>
              <Link
                className="link"
                href="/manufacturers"
                style={{ marginTop: "auto" }}
              >
                Become a seller <Icon name="arrow" />
              </Link>
            </div>

            <div className="card hover role-card">
              <div className="ibox">
                <Icon name="tag" />
              </div>
              <h3>Brand owners</h3>
              <p>
                Loan licence support, label review and a storefront for your
                range.
              </p>
              <Link
                className="link"
                href="/services/loan-licence"
                style={{ marginTop: "auto" }}
              >
                Loan licence support <Icon name="arrow" />
              </Link>
            </div>

            <div className="card hover role-card">
              <div className="ibox">
                <Icon name="truck" />
              </div>
              <h3>Distributors</h3>
              <p>
                Wholesale catalogue, minimum order quantities and supplier
                quotes.
              </p>
              <Link
                className="link"
                href="#distributors"
                style={{ marginTop: "auto" }}
              >
                Join the network <Icon name="arrow" />
              </Link>
            </div>

            <div className="card hover role-card">
              <div className="ibox">
                <Icon name="heart" />
              </div>
              <h3>Customers</h3>
              <p>
                Authentic products from verified sellers, delivered across India.
              </p>
              <Link className="link" href="/shop" style={{ marginTop: "auto" }}>
                Start shopping <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. From the Knowledge Hub */}
      <section className="band bg-cream">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>From the Knowledge Hub</h2>
              <p>
                Plain-language guides on licensing, labelling and classification.
              </p>
            </div>
            <Link className="link" href="#knowledge">
              All guides <Icon name="arrow" />
            </Link>
          </div>
          <div className="grid3">
            {ARTICLES.slice(0, 3).map((art) => (
              <Link
                className="art-card"
                href={`#article-${art.id}`}
                key={art.id}
              >
                <div className="cover">
                  {IMG[art.img] && (
                    <img src={IMG[art.img]} alt="" loading="lazy" />
                  )}
                </div>
                <div className="body">
                  <span className="chip">{art.c}</span>
                  <h3>{art.t}</h3>
                  <p>{art.d}</p>
                  <div className="foot">
                    <span>{art.m} min read</span>
                    <span className="link">
                      Read <Icon name="arrow" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Call to Action Band with Stats */}
      <section className="cta-band">
        <div className="wrap">
          <div>
            <h2>Join India’s Growing Ayurvedic Ecosystem</h2>
            <p>
              Whether you are a manufacturer, brand owner, distributor or a
              customer, AyurSetu is your trusted partner for Ayurvedic products
              and AYUSH compliance.
            </p>
            <div className="btns">
              <Link className="btn btn-light" href="/manufacturers/register">
                Register as Manufacturer <Icon name="arrow" />
              </Link>
              <Link className="btn btn-ghost-light" href="#distributors">
                Become a Distributor <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="statrow">
            <div>
              <b>500+</b>
              <span>Products</span>
            </div>
            <div>
              <b>200+</b>
              <span>Verified brands</span>
            </div>
            <div>
              <b>50+</b>
              <span>Licensing projects</span>
            </div>
            <div>
              <b>10,000+</b>
              <span>Happy customers</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
