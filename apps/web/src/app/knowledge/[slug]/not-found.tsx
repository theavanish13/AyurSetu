import React from "react";
import Link from "next/link";

export default function KnowledgeArticleNotFound() {
  return (
    <section className="band">
      <div className="wrap" style={{ maxWidth: 640, textAlign: "center", display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
        <h1>Guide not found</h1>
        <p className="muted">This guide may have been moved, unpublished or never existed.</p>
        <Link className="btn btn-primary" href="/knowledge">
          Browse the Knowledge Hub
        </Link>
      </div>
    </section>
  );
}
