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

function AnimatedCounter({ target, suffix = "+" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          const duration = 900;
          const startTime = performance.now();
          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Resume() {
  const [logoTab, setLogoTab] = useState("corporate");

  const activeLogos =
    logoTab === "industrial"
      ? industrialLogos
      : logoTab === "retail"
      ? retailLogos
      : corporateLogos;

  return (
    <section id="experience" className="dark-section">
      <div className="container" data-aos="fade-up">
        {/* Achievement Showcase */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 760 }}>
          <div className="eyebrow-pill mb-3">Credentials &amp; Impact</div>
          <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            Professional Experience &amp; Verified Achievements
          </h2>
          <p style={{ color: "#A7B1C5" }}>
            Two decades of enterprise architecture, lateral corporate training,
            and recognized community contributions.
          </p>
        </div>

        {/* Animated Counters */}
        <div className="row g-4 mb-5">
          {[
            { value: 20, label: "Years of Professional Experience", color: "#4385FF" },
            { value: 200, label: "Microsoft Learn Badges", color: "#36D6E8" },
            { value: 35, label: "Microsoft Learn Trophies", color: "#8865FF" },
            { value: 12, label: "Microsoft Learn Level", color: "#4385FF" },
          ].map((stat, idx) => (
            <div key={idx} className="col-lg-3 col-6">
              <div className="dark-card p-4 text-center h-100">
                <div
                  className="fw-bold mb-1"
                  style={{ fontSize: "clamp(2rem, 3.5vw, 2.75rem)", color: stat.color }}
                >
                  <AnimatedCounter target={stat.value} />
                </div>
                <div style={{ fontSize: "0.86rem", color: "#A7B1C5" }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Career & Credential Highlights */}
        <div className="row g-4 mb-5">
          <div className="col-lg-6">
            <div className="dark-card p-4 h-100">
              <h4 className="fw-bold mb-3">
                <i className="bi bi-briefcase me-2" style={{ color: "#4385FF" }} />
                Architecture &amp; Training Leadership
              </h4>
              <ul className="list-unstyled mb-0" style={{ color: "#A7B1C5", fontSize: "0.92rem" }}>
                <li className="mb-3">
                  <strong className="text-white d-block">Enterprise Data &amp; AI Architect</strong>
                  Designing multi-cloud AI/ML, Generative AI, Big Data (PySpark, Databricks,
                  Delta Lake), and DevOps/CloudOps/SysOps platforms.
                </li>
                <li className="mb-3">
                  <strong className="text-white d-block">Corporate Lateral Technology Trainer</strong>
                  Delivering virtual interactive, onsite, and on-demand enterprise
                  programs with real-time case studies and hands-on labs.
                </li>
                <li className="mb-3">
                  <strong className="text-white d-block">Academic &amp; Educational Leadership</strong>
                  Member of the Educational Department at MIT Chhatrapati
                  Sambhajinagar, mentoring and teaching 1,000+ students and
                  working professionals.
                </li>
                <li className="mb-3">
                  <strong className="text-white d-block">Global Training &amp; International Projects</strong>
                  Delivered corporate technology training across multiple
                  countries and contributed to international enterprise projects.
                </li>
                <li className="mb-0">
                  <strong className="text-white d-block">Community Achievements</strong>
                  Recognized AI &amp; Cloud contributor on StackOverflow and
                  Microsoft Learn (232+ Badges, 39+ Trophies, Level 13th+).
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="dark-card p-4 h-100">
              <h4 className="fw-bold mb-3">
                <i className="bi bi-patch-check me-2" style={{ color: "#36D6E8" }} />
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
                  <li key={idx} className="mb-2 d-flex align-items-center justify-content-between gap-2 py-1 tech-pill-motion" style={{ borderBottom: "1px solid var(--border-dark)" }}>
                    <span>{cert.name}</span>
                    <img
                      src={cert.badge}
                      alt={cert.name}
                      style={{ width: 32, height: 32, objectFit: "contain", borderRadius: 6, flexShrink: 0 }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Categorized Client Portfolio */}
        <div className="pt-3">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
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
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(165px, 1fr))",
              gap: "16px",
            }}
          >
            {activeLogos.map((file, i) => (
              <div
                key={i}
                className="logo-tile-dark"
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
                }}
              >
                <img
                  src={`assets/img/client-logo/${file}`}
                  alt={file.replace(/\.[^/.]+$/, "")}
                  loading="lazy"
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
