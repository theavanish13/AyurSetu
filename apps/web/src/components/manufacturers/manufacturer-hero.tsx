import React from "react";
import Link from "next/link";

interface ManufacturerHeroProps {
  crumbs: Array<[label: string, href?: string]>;
  eyebrow: string;
  title: string;
  lead: string;
  children?: React.ReactNode;
  image?: string;
  warm?: boolean;
}

export function ManufacturerHero({ crumbs, eyebrow, title, lead, children, image, warm }: ManufacturerHeroProps) {
  return (
    <section className={`page-hero ${warm ? "warm" : ""}`}>
      <div className="wrap">
        <div className="ph-copy">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {crumbs.map(([label, href]) => (
              <React.Fragment key={label}>
                <span>/</span>
                {href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
              </React.Fragment>
            ))}
          </nav>

          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {children && <div className="btns">{children}</div>}
        </div>

        {image && (
          <div className="ph-art">
            <img src={image} alt="" />
          </div>
        )}
      </div>
    </section>
  );
}
