"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const footerLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#expertise", label: "Expertise" },
  { href: "/#training", label: "Corporate Training" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/#insights", label: "Insights" },
  { href: "/#contact", label: "Contact" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [isActiveViewport, setIsActiveViewport] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      setIsActiveViewport(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsActiveViewport(entry.isIntersecting);
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      className={`position-relative overflow-hidden${inView ? " ftr-in-view" : ""}${isActiveViewport ? " ftr-active-viewport" : ""}`}
      style={{
        background: "#080B14",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "56px 0 36px",
        color: "#A7B1C5",
      }}
    >
      <div className="ftr-bg-glow" aria-hidden="true" />
      <div className="container position-relative ftr-inner" style={{ zIndex: 1 }}>
        <div className="row g-4 align-items-center justify-content-between mb-4">
          <div className="col-lg-4">
            <h4 className="fw-bold mb-2">
              <span className="ftr-name-mask">
                <span className="ftr-name-text">Mujahed Hussaini</span>
              </span>
            </h4>
            <p className="mb-0 ftr-role" style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
              Enterprise Data &amp; AI Architect | Corporate Technology Trainer |
              Cloud &amp; DevOps Specialist
            </p>
          </div>
          <div className="col-lg-8 d-flex flex-wrap flex-lg-nowrap gap-2 justify-content-lg-end">
            {footerLinks.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className="enterprise-nav-link ftr-nav-link text-nowrap"
                style={{ fontSize: "0.84rem", padding: "6px 8px", transitionDelay: inView ? `${120 + idx * 75}ms` : "0ms" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="ftr-divider" aria-hidden="true" />

        <div
          className="pt-4 d-flex flex-wrap justify-content-center justify-content-md-between align-items-center gap-2 ftr-copyright"
          style={{ fontSize: "0.84rem" }}
        >
          <div>
            © {new Date().getFullYear()} <strong>NubeEra Technologies Pvt. Ltd.</strong> All Rights Reserved.
          </div>
        </div>
      </div>

      {/* Back to Top Arrow */}
      <a
        href="#hero"
        aria-label="Back to top"
        title="Back to Home"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="position-fixed d-flex align-items-center justify-content-center text-decoration-none ftr-back-to-top"
        style={{
          right: 22,
          bottom: 22,
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #4385FF 0%, #8865FF 100%)",
          color: "#ffffff",
          boxShadow: "0 8px 24px rgba(67, 133, 255, 0.45)",
          zIndex: 999,
          lineHeight: 1,
        }}
      >
        <i className="bi bi-arrow-up-short ftr-back-arrow" style={{ fontSize: "1.75rem", lineHeight: 1, display: "block" }} />
      </a>
    </footer>
  );
}
