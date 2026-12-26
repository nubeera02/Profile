"use client";

import { useState, useEffect, useRef } from "react";

const industrialLogos = [
  "Facebook.png", "discovery-channel.png", "mtdata.png", "suez.png",
  "appatura.png", "fd-logo-2021-1.svg", "npr-logo.png", "novel-ogo.png",
  "reznext.png", "ait-logo.png", "nielet.png", "arizona.png",
  "itbees-logo.png", "hihilent-logo.jpg", "mced.png", "sfk-logo.png",
  "goldman.png", "johnhancock.png", "wellsfargo.png", "pimco.png",
];

const corporateLogos = [
  "IBM.png", "Capgemini.png", "Cognizant.png", "Nokia-Logo.wine.png",
  "vodafone.jpg", "Vodafone_Logo.png", "Telstra_logo.webp", "shell.png",
  "Techm.png", "aditya-birla.png", "tataPower.jpg", "ITC.png",
  "ltiM.png", "ZenSar.jpg", "EdgeVerve_Infosys_Logo.jpg", "Fujitsu-Logo.svg.png",
  "nse.png", "ujjivan.png", "bank-of-tanzania-white.png", "PDO.png",
  "EXL.png", "johnDeere.avif", "Oxy.png", "Incedo.png",
  "GreatLearning.png", "Cloudadda.png", "Nobleprog_0.png", "nuvepro.png",
  "Reventure.png", "cyforislogo-.png", "sonicbolt.png", "rexor-logo.jpeg",
  "pepkor.png", "healthcare-pharmaceuticals-1646306545[1].png", "bse.png",
  "irclass.png",
];

const retailLogos = [
  "starAgile.png", "big-class-logo.png", "sunBeam.png", "Apg.jpg",
  "DurgaSoft.png", "sdbi.jpeg", "BATU_logo.png", "KCT-Coimbatore-logo.jpeg",
  "SVR-logo.jpeg", "sakalmedia.jpeg", "bharati-vidyapeeth-deemed-university-pune.png", "cmr.jpeg",
  "KJCOE.jpeg", "ria-logo1.png", "DOEACC_Logo.jpg", "edureka.png",
  "GreatLearning.png", "Cloudadda.png", "Nobleprog_0.png", "nuvepro.png",
];

function AnimatedCounter({ target, suffix = "+", onComplete }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(target);
      if (onComplete) onComplete();
      return;
    }

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const duration = 1400;
          const startTime = performance.now();
          const step = (now) => {
            const p = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * target));
            if (p < 1) {
              requestAnimationFrame(step);
            } else if (onComplete) {
              onComplete();
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, onComplete]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function useOnceInView(threshold = 0.18) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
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
      { threshold, rootMargin: "0px 0px -100px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function Resume() {
  const [logoTab, setLogoTab] = useState("corporate");
  const [doneCounters, setDoneCounters] = useState({});

  const [headingRef, headingInView] = useOnceInView(0.2);
  const [countersRef, countersInView] = useOnceInView(0.2);
  const [highlightsRef, highlightsInView] = useOnceInView(0.15);
  const [portfolioRef, portfolioInView] = useOnceInView(0.12);

  const activeLogos =
    logoTab === "industrial"
      ? industrialLogos
      : logoTab === "retail"
      ? retailLogos
      : corporateLogos;

  return (
    <section id="experience" className="dark-section">
      <div className="container">
        {/* Achievement Showcase */}
        <div
          ref={headingRef}
          className={`text-center mx-auto mb-5 exp-heading-group${headingInView ? " exp-in-view" : ""}`}
          style={{ maxWidth: 760 }}
        >
          <div className="eyebrow-pill mb-3 exp-eyebrow">Credentials &amp; Impact</div>
          <h2 className="fw-bold mb-3 exp-heading" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            <span className="exp-line-mask">
              <span className="exp-line exp-line-1">Professional Experience &amp;</span>
            </span>{" "}
            <span className="exp-line-mask">
              <span className="exp-line exp-line-2">Verified Achievements</span>
            </span>
          </h2>
          <p className="exp-desc" style={{ color: "#A7B1C5" }}>
            Two decades of enterprise architecture, lateral corporate training,
            and recognized community contributions.
          </p>
        </div>

        {/* Animated Counters */}
        <div
          ref={countersRef}
          className={`row g-4 mb-5 exp-counters-group${countersInView ? " exp-in-view" : ""}`}
        >
          {[
            { value: 20, label: "Years of Professional Experience", color: "#4385FF" },
            { value: 200, label: "Microsoft Learn Badges", color: "#36D6E8" },
            { value: 35, label: "Microsoft Learn Trophies", color: "#8865FF" },
            { value: 12, label: "Microsoft Learn Level", color: "#4385FF" },
          ].map((stat, idx) => (
            <div key={idx} className="col-lg-3 col-6">
              <div
                className={`dark-card p-4 text-center h-100 exp-counter-card${doneCounters[idx] ? " exp-counter-done" : ""}`}
                style={{ transitionDelay: `${idx * 95}ms` }}
              >
                <div
                  className="fw-bold mb-1"
                  style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)", color: stat.color }}
                >
                  <AnimatedCounter
                    target={stat.value}
                    onComplete={() =>
                      setDoneCounters((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }))
                    }
                  />
                </div>
                <div style={{ fontSize: "0.86rem", color: "#A7B1C5" }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Career & Credential Highlights */}
        <div
          ref={highlightsRef}
          className={`row g-4 mb-5 exp-highlights-group${highlightsInView ? " exp-in-view" : ""}`}
        >
          <div className="col-lg-6">
            <div
              className="dark-card p-4 h-100"
              onClick={(e) => {
                const el = e.currentTarget;
                const isBig = el.dataset.big === "1";
                el.dataset.big = isBig ? "0" : "1";
                el.style.transform = isBig ? "" : "scale(1.04)";
                el.style.zIndex = isBig ? "" : "10";
                el.style.boxShadow = isBig ? "" : "0 24px 60px rgba(0, 212, 255, 0.25), 0 0 0 1px rgba(0, 212, 255, 0.45)";
              }}
              style={{
                cursor: "pointer",
                position: "relative",
                transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
              }}
            >
              <h4 className="fw-bold mb-3">
                <i className="bi bi-briefcase me-2 exp-icon-pop" style={{ color: "#4385FF" }} />
                Architecture &amp; Training Leadership
              </h4>
              <ul className="list-unstyled mb-0" style={{ color: "#A7B1C5", fontSize: "0.92rem" }}>
                <li className="mb-3 exp-stagger-item" style={{ transitionDelay: "70ms" }}>
                  <strong className="text-white d-block">Enterprise Data &amp; AI Architect</strong>
                  Designing multi-cloud AI/ML, Generative AI, Big Data (PySpark, Databricks,
                  Delta Lake), and DevOps/CloudOps/SysOps platforms.
                </li>
                <li className="mb-3 exp-stagger-item" style={{ transitionDelay: "150ms" }}>
                  <strong className="text-white d-block">Corporate Lateral Technology Trainer</strong>
                  Delivering virtual interactive, onsite, and on-demand enterprise
                  programs with real-time case studies and hands-on labs.
                </li>
                <li className="mb-3 exp-stagger-item" style={{ transitionDelay: "230ms" }}>
                  <strong className="text-white d-block">Academic &amp; Educational Leadership</strong>
                  Member of the Educational Department at MIT Chhatrapati
                  Sambhajinagar, mentoring and teaching 1,000+ students and
                  working professionals.
                </li>
                <li className="mb-3 exp-stagger-item" style={{ transitionDelay: "310ms" }}>
                  <strong className="text-white d-block">Global Training &amp; International Projects</strong>
                  Delivered corporate technology training across multiple
                  countries and contributed to international enterprise projects.
                </li>
                <li className="mb-0 exp-stagger-item" style={{ transitionDelay: "390ms" }}>
                  <strong className="text-white d-block">Community Achievements</strong>
                  Recognized AI &amp; Cloud contributor on StackOverflow and
                  Microsoft Learn (232+ Badges, 39+ Trophies, Level 13th+).
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6">
            <div
              className="dark-card p-4 h-100"
              onClick={(e) => {
                const el = e.currentTarget;
                const isBig = el.dataset.big === "1";
                el.dataset.big = isBig ? "0" : "1";
                el.style.transform = isBig ? "" : "scale(1.04)";
                el.style.zIndex = isBig ? "" : "10";
                el.style.boxShadow = isBig ? "" : "0 24px 60px rgba(0, 212, 255, 0.25), 0 0 0 1px rgba(0, 212, 255, 0.45)";
              }}
              style={{
                cursor: "pointer",
                position: "relative",
                transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease",
              }}
            >
              <h4 className="fw-bold mb-3">
                <i className="bi bi-patch-check me-2 exp-icon-pop" style={{ color: "#36D6E8" }} />
                Certifications
              </h4>
              <ul className="list-unstyled mb-0" style={{ fontSize: "0.88rem", color: "#A7B1C5" }}>
                {[
                  { name: "Databricks Certified Data Engineer Professional", badge: "assets/img/certifications/databricks-de.png" },
                  { name: "Certified Designing Microsoft Azure Infrastructure Solutions (AZ-305)", badge: "assets/img/certifications/azure-305.png" },
                  { name: "Certified AWS Solution Architect (SA-C03)", badge: "assets/img/certifications/aws-sa-c03.png" },
                  { name: "Certified GenAI From Databricks", badge: "assets/img/certifications/databricks-genai.png" },
                  { name: "Certified GenAI (Generative Artificial Intelligence) from SAP — 96.70%", badge: "assets/img/certifications/sap-genai.png" },
                  { name: "Certified Copilot in GitHub (GH-300)", badge: "assets/img/certifications/github-copilot.png" },
                  { name: "Certified AWS Code Whisper (AWS Q Developer)", badge: "assets/img/certifications/aws-codewhisperer.png" },
                  { name: "Certified Professional OCI Gen AI", badge: "assets/img/certifications/oci-genai.png" },
                  { name: "Oracle Cloud Infrastructure Architect (OCI)", badge: "assets/img/certifications/oci-architect.png" },
                  { name: "Certifications in Python (PCAP, PT101, PT102, PCPP, PCEP)", badge: "assets/img/certifications/python-cert.png" },
                ].map((cert, idx) => (
                  <li
                    key={idx}
                    className="mb-2 d-flex align-items-center justify-content-between gap-2 py-1 tech-pill-motion cert-row-hover exp-stagger-item"
                    style={{
                      borderBottom: "1px solid var(--border-dark)",
                      transitionDelay: `${idx * 75}ms`,
                    }}
                  >
                    <span>{cert.name}</span>
                    <img
                      src={cert.badge}
                      alt={cert.name}
                      className="exp-cert-badge"
                      style={{
                        width: 32,
                        height: 32,
                        objectFit: "contain",
                        borderRadius: 6,
                        flexShrink: 0,
                        transitionDelay: `${idx * 75}ms`,
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Categorized Client Portfolio */}
        <div
          ref={portfolioRef}
          className={`pt-3 exp-portfolio-group${portfolioInView ? " exp-in-view" : ""}`}
        >
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 exp-portfolio-header">
            <div>
              <h3 className="fw-bold mb-1">Corporate Training &amp; Client Portfolio</h3>
              <p className="mb-0" style={{ color: "#A7B1C5", fontSize: "0.92rem" }}>
                Organizations and training partners across industrial, corporate, and retail engagements.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-2">
              {[
                { id: "corporate", label: "Corporate Training" },
                { id: "industrial", label: "Industrial Experience" },
                { id: "retail", label: "Retail Training" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setLogoTab(tab.id)}
                  className="btn btn-sm px-3 py-2 rounded-pill"
                  style={{
                    background:
                      logoTab === tab.id
                        ? "linear-gradient(135deg, #4385FF 0%, #8865FF 100%)"
                        : "rgba(21,30,48,0.8)",
                    color: logoTab === tab.id ? "#fff" : "#A7B1C5",
                    border: "1px solid rgba(255,255,255,0.1)",
                    fontWeight: 600,
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={logoTab}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))",
              gap: "16px",
              minHeight: "340px",
              alignContent: "start",
            }}
          >
            {activeLogos.map((file, i) => (
              <div
                key={`${logoTab}-${file}-${i}`}
                className={`logo-tile-dark${portfolioInView ? " exp-logo-animate" : " exp-logo-hidden"}`}
                style={{
                  background: "rgba(255, 255, 255, 0.94)",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  borderRadius: "12px",
                  boxShadow: "0 4px 16px rgba(0, 0, 0, 0.18)",
                  padding: "6px 8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "100px",
                  overflow: "hidden",
                  animationDelay: `${Math.min((i % 6) * 45 + Math.floor(i / 6) * 40, 520)}ms`,
                }}
              >
                <img
                  src={`assets/img/client-logo/${file}`}
                  alt={file.replace(/\.[^/.]+$/, "")}
                  style={{
                    width: "100%",
                    maxWidth: "180px",
                    height: "80px",
                    objectFit: "contain",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
