"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`dark-section-alt${inView ? " about-in-view" : ""}`}
    >
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Left Side: Portrait + Experience Indicators */}
          <div className="col-lg-5">
            <div className="dark-card p-3">
              <div className="about-img-mask rounded-3 mb-3">
                <img
                  src="assets/img/medi/DSC09899.jpg"
                  alt="Mujahed Hussaini — Enterprise Architect & Corporate Trainer"
                  className="img-fluid w-100 about-img-reveal"
                  style={{ height: 340, objectFit: "cover", objectPosition: "top" }}
                />
              </div>
              <div className="row g-2 text-center">
                <div className="col-4">
                  <div
                    className="p-2 rounded-3 about-stat-card about-stat-1"
                    style={{ background: "rgba(67,133,255,0.1)", border: "1px solid rgba(67,133,255,0.2)" }}
                  >
                    <div className="fw-bold fs-5" style={{ color: "#4385FF" }}>20+</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>Years Exp.</div>
                  </div>
                </div>
                <div className="col-4">
                  <div
                    className="p-2 rounded-3 about-stat-card about-stat-2"
                    style={{ background: "rgba(136,101,255,0.1)", border: "1px solid rgba(136,101,255,0.2)" }}
                  >
                    <div className="fw-bold fs-5" style={{ color: "#8865FF" }}>200+</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>MS Badges</div>
                  </div>
                </div>
                <div className="col-4">
                  <div
                    className="p-2 rounded-3 about-stat-card about-stat-3"
                    style={{ background: "rgba(54,214,232,0.1)", border: "1px solid rgba(54,214,232,0.2)" }}
                  >
                    <div className="fw-bold fs-5" style={{ color: "#36D6E8" }}>35+</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>Trophies</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Structured Bio & Philosophy */}
          <div className="col-lg-7">
            <div className="eyebrow-pill mb-3 about-eyebrow">About Mujahed Hussaini</div>
            <h2
              className="fw-bold mb-4 about-heading"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.45rem)", lineHeight: 1.2 }}
            >
              <span className="about-line-mask">
                <span className="about-line about-line-1">Bridging Enterprise Architecture,</span>
              </span>{" "}
              <span className="about-line-mask">
                <span className="about-line about-line-2">Emerging Technologies &amp;</span>
              </span>{" "}
              <span className="about-line-mask">
                <span className="about-line about-line-3">Human Capability.</span>
              </span>
            </h2>

            <p className="about-desc" style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.75 }}>
              With over two decades of expertise as a Data Platform Architect,
              AI/ML Specialist, and DevOps, CloudOps, and SysOps practitioner, I
              help enterprises design resilient data and AI systems while
              upskilling lateral engineering teams.
            </p>

            <div className="row g-3 my-4">
              <div className="col-md-6 about-slide-right about-slide-1">
                <div className="dark-card p-3 h-100">
                  <h5 className="fs-6 fw-semibold mb-2" style={{ color: "#36D6E8" }}>
                    <i className="bi bi-cpu me-2" />Architecture &amp; Innovation
                  </h5>
                  <p className="mb-0" style={{ fontSize: "0.88rem", color: "#A7B1C5" }}>
                    Multi-cloud AI/ML, Generative AI, Big Data (PySpark, Databricks,
                    Delta Lake), and automated MLOps/AIOps pipelines.
                  </p>
                </div>
              </div>
              <div className="col-md-6 about-slide-right about-slide-2">
                <div className="dark-card p-3 h-100">
                  <h5 className="fs-6 fw-semibold mb-2" style={{ color: "#8865FF" }}>
                    <i className="bi bi-mortarboard me-2" />Corporate Training Philosophy
                  </h5>
                  <p className="mb-0" style={{ fontSize: "0.88rem", color: "#A7B1C5" }}>
                    Practical, architecture-driven lateral training—virtual, onsite,
                    and on-demand—built around real enterprise case studies and labs.
                  </p>
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap gap-3 align-items-center mb-4 about-actions">
              <a href="#experience" className="btn-accent-gradient">
                Explore Full Profile <i className="bi bi-arrow-right" />
              </a>
              <span style={{ fontSize: "0.86rem", color: "var(--text-secondary)" }}>
                <i className="bi bi-geo-alt me-1" style={{ color: "#4385FF" }} />
                Mumbai (MH), India • Global Delivery
              </span>
            </div>

            {/* Verified Community Profiles */}
            <div className="row g-3">
              <div className="col-sm-6 about-link-card about-link-1">
                <a
                  href="https://learn.microsoft.com/en-gb/users/mujahedh/"
                  target="_blank"
                  rel="noreferrer"
                  className="dark-card p-3 d-flex align-items-center justify-content-between text-decoration-none h-100"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img src="assets/img/microsoft.png" alt="Microsoft Learn" style={{ width: 32, height: 32, objectFit: "contain" }} />
                    <div>
                      <div className="fw-semibold" style={{ fontSize: "0.9rem" }}>Microsoft Learn</div>
                      <div style={{ fontSize: "0.75rem", color: "#A7B1C5" }}>232+ Badges • 39+ Trophies • Level 13+</div>
                    </div>
                  </div>
                  <i className="bi bi-box-arrow-up-right" style={{ color: "#36D6E8" }} />
                </a>
              </div>
              <div className="col-sm-6 about-link-card about-link-2">
                <a
                  href="https://stackoverflow.com/users/462447/mujahed"
                  target="_blank"
                  rel="noreferrer"
                  className="dark-card p-3 d-flex align-items-center justify-content-between text-decoration-none h-100"
                >
                  <div className="d-flex align-items-center gap-3">
                    <img src="assets/img/stack-overflow-icon-2048x2048-7ohycn5z.png" alt="StackOverflow" style={{ width: 32, height: 32, objectFit: "contain" }} />
                    <div>
                      <div className="fw-semibold" style={{ fontSize: "0.9rem" }}>StackOverflow</div>
                      <div style={{ fontSize: "0.75rem", color: "#A7B1C5" }}>Recognized AI &amp; Cloud Contributor</div>
                    </div>
                  </div>
                  <i className="bi bi-box-arrow-up-right" style={{ color: "#4385FF" }} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
