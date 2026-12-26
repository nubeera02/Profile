"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "./header";
import Footer from "./footer";

const POSTS_PER_PAGE = 12;

export default function InsightsCategoryView({
  title,
  subtitle,
  domain,
  posts,
}) {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const filteredPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(query.toLowerCase()))
  );
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;
  const visiblePosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

  return (
    <>
      <Header />
      <main style={{ paddingTop: "100px", minHeight: "85vh" }} className="dark-section">
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 740 }}>
            <Link
              href="/#insights"
              className="d-inline-flex align-items-center gap-1 mb-3 text-decoration-none fw-semibold"
              style={{ color: "#4385FF", fontSize: "0.9rem" }}
            >
              <i className="bi bi-arrow-left" /> All Insights Categories
            </Link>
            <h1 className="fw-bold mb-2" style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)" }}>
              {title}
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>{subtitle}</p>

            {/* Domain Switcher */}
            <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
              {[
                { id: "ai", label: "AI & GenAI", href: "/insights/ai" },
                { id: "bigdata", label: "Big Data", href: "/insights/bigdata" },
                { id: "cloud", label: "Cloud", href: "/insights/cloud" },
                { id: "devops", label: "DevOps", href: "/insights/devops" },
              ].map((tab) => (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className="btn btn-sm px-3 py-2 rounded-pill text-decoration-none"
                  style={{
                    background:
                      domain === tab.id
                        ? "linear-gradient(135deg, #4385FF 0%, #8865FF 100%)"
                        : "var(--bg-surface)",
                    color: domain === tab.id ? "#ffffff" : "var(--text-secondary)",
                    border: "1px solid var(--border-dark)",
                    fontWeight: 600,
                  }}
                >
                  {tab.label}
                </Link>
              ))}
            </div>

            {/* Search Input */}
            <div className="mt-4 mx-auto" style={{ maxWidth: 420 }}>
              <input
                type="search"
                className="form-control bg-dark text-white border-secondary rounded-pill px-4 py-2"
                placeholder="Search articles (e.g., Databricks, RAG, Kubernetes)..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          {/* 3 Blogs Per Row */}
          <div className="row g-4">
            {visiblePosts.map((post) => (
              <div key={post.slug} className="col-lg-4 col-md-6">
                <div className="dark-card p-4 h-100 d-flex flex-column">
                  <span
                    className="mb-2 fw-semibold text-uppercase"
                    style={{ fontSize: "0.72rem", color: "#36D6E8", letterSpacing: "0.06em" }}
                  >
                    {domain.toUpperCase()} INSIGHTS
                  </span>
                  <h5 className="fw-bold mb-2">{post.title}</h5>
                  <p
                    className="mb-4"
                    style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}
                  >
                    {post.description}
                  </p>
                  <Link
                    href={`/insights/${domain}/${post.slug}`}
                    className="mt-auto fw-semibold text-decoration-none"
                    style={{ color: "#4385FF", fontSize: "0.9rem" }}
                  >
                    Read Article <i className="bi bi-arrow-right ms-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="d-flex justify-content-center align-items-center gap-2 mt-5" aria-label="Insights pagination">
              <button
                type="button"
                className="btn btn-sm px-3 py-2 rounded-pill"
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                style={{
                  background: "var(--bg-surface)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-dark)",
                }}
              >
                <i className="bi bi-chevron-left" /> Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className="btn btn-sm rounded-circle"
                  style={{
                    width: 36,
                    height: 36,
                    background:
                      page === p
                        ? "linear-gradient(135deg, #4385FF 0%, #8865FF 100%)"
                        : "var(--bg-surface)",
                    color: page === p ? "#ffffff" : "var(--text-secondary)",
                    border: "1px solid var(--border-dark)",
                    fontWeight: 600,
                  }}
                >
                  {p}
                </button>
              ))}
              <button
                type="button"
                className="btn btn-sm px-3 py-2 rounded-pill"
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                style={{
                  background: "var(--bg-surface)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-dark)",
                }}
              >
                Next <i className="bi bi-chevron-right" />
              </button>
            </nav>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
