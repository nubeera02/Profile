import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#080B14",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "56px 0 36px",
        color: "#A7B1C5",
      }}
    >
      <div className="container">
        <div className="row g-4 align-items-center justify-content-between mb-4">
          <div className="col-lg-5">
            <h4 className="fw-bold mb-2">Mujahed Hussaini</h4>
            <p className="mb-0" style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
              Enterprise Data &amp; AI Architect | Corporate Technology Trainer |
              Cloud &amp; DevOps Specialist
            </p>
          </div>
          <div className="col-lg-7 d-flex flex-wrap gap-2 justify-content-lg-end">
            <Link href="/#about" className="enterprise-nav-link">About</Link>
            <Link href="/#experience" className="enterprise-nav-link">Experience</Link>
            <Link href="/#expertise" className="enterprise-nav-link">Expertise</Link>
            <Link href="/#training" className="enterprise-nav-link">Corporate Training</Link>
            <Link href="/#gallery" className="enterprise-nav-link">Gallery</Link>
            <Link href="/#testimonials" className="enterprise-nav-link">Testimonials</Link>
            <Link href="/#insights" className="enterprise-nav-link">Insights</Link>
            <Link href="/#contact" className="enterprise-nav-link">Contact</Link>
          </div>
        </div>

        <div
          className="pt-4 d-flex flex-wrap justify-content-center justify-content-md-between align-items-center gap-2"
          style={{ borderTop: "1px solid var(--border-dark)", fontSize: "0.84rem" }}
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
        className="position-fixed d-flex align-items-center justify-content-center text-decoration-none"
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
        <i className="bi bi-arrow-up-short" style={{ fontSize: "1.75rem", lineHeight: 1, display: "block" }} />
      </a>
    </footer>
  );
}
