"use client";

import { useState, useEffect, useRef } from "react";

const programs = [
  {
    title: "Generative AI & Applied AI",
    level: "Enterprise / Advanced",
    desc: "Architecting LLM applications, RAG pipelines, and Agentic AI workflows for enterprise automation.",
    areas: ["LLMs & Prompt Engineering", "RAG & Vector Databases", "Agentic AI"],
    audience: "AI Engineers, Architects & Tech Leads",
  },
  {
    title: "Data Engineering & Databricks",
    level: "Advanced",
    desc: "Building unified Lakehouse architectures with Delta Lake, PySpark, and medallion pipelines.",
    areas: ["Databricks Lakehouse", "Delta Lake & Spark", "Unity Catalog"],
    audience: "Data Engineers & Platform Teams",
  },
  {
    title: "Azure Cloud Architecture",
    level: "Enterprise",
    desc: "Designing resilient, secure, and cost-optimized cloud solutions on Microsoft Azure.",
    areas: ["Azure Synapse & ADF", "AKS & Networking", "Cloud Security"],
    audience: "Cloud Architects & Senior Engineers",
  },
  {
    title: "AWS Cloud Architecture",
    level: "Enterprise",
    desc: "End-to-end AWS solution design covering compute, serverless, data lakes, and governance.",
    areas: ["AWS Lambda & ECS", "S3, Glue & Redshift", "IAM & Well-Architected"],
    audience: "Cloud & Solutions Architects",
  },
  {
    title: "Google Cloud Platform",
    level: "Intermediate / Advanced",
    desc: "Modern data analytics and cloud-native application architecture on GCP.",
    areas: ["BigQuery & Dataflow", "GKE & Cloud Run", "Vertex AI"],
    audience: "Data & Cloud Engineering Teams",
  },
  {
    title: "Apache Spark & Big Data",
    level: "Advanced",
    desc: "Distributed data processing, performance tuning, and streaming analytics at scale.",
    areas: ["PySpark Optimization", "Structured Streaming", "Partitioning & Tuning"],
    audience: "Big Data & ETL Developers",
  },
  {
    title: "DevOps & Kubernetes",
    level: "Intermediate / Advanced",
    desc: "Containerization, orchestration, IaC with Terraform, and automated CI/CD pipelines.",
    areas: ["Docker & Kubernetes", "Terraform & Ansible", "GitHub Actions / Jenkins"],
    audience: "DevOps & Platform Engineers",
  },
  {
    title: "MLOps & AIOps",
    level: "Enterprise",
    desc: "Operationalizing ML models with MLflow, automated retraining, and intelligent observability.",
    areas: ["Model Registry & CI/CD", "Drift Monitoring", "AIOps Automation"],
    audience: "ML Engineers & SREs",
  },
  {
    title: "Enterprise Data Architecture",
    level: "Enterprise",
    desc: "Strategic data modeling, governance, and modernization across hybrid and multi-cloud estates.",
    areas: ["Data Mesh & Lakehouse", "Snowflake & RDBMS", "Data Governance"],
    audience: "Principal Architects & CTOs",
  },
];

const deliveryModels = [
  {
    title: "Onsite Corporate Training",
    img: "assets/img/onsite.png",
    desc: "High-impact, in-person workshops tailored to your engineering teams and enterprise stack.",
  },
  {
    title: "Virtual Instructor-Led Training (VILT)",
    img: "assets/img/online.png",
    desc: "Interactive live online cohorts with hands-on labs, architecture reviews, and Q&A.",
  },
  {
    title: "Customized Recorded Learning",
    img: "assets/img/recording-camera-icon-or-video-vector-45246520.jpg",
    desc: "On-demand, organization-specific video modules for scalable global onboarding.",
  },
  {
    title: "Enterprise Technology Consulting",
    img: "assets/img/consultin.png",
    desc: "Architecture advisory, AI/Data roadmap design, and cloud modernization consulting.",
  },
];

function useTrnInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -100px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, inView];
}

export default function Services() {
  const [openModels, setOpenModels] = useState({});
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [domain, setDomain] = useState("Generative AI & Applied AI");
  const [complexity, setComplexity] = useState("Enterprise");
  const [audience, setAudience] = useState("Engineering Teams");
  const [delivery, setDelivery] = useState("Virtual Instructor-Led Training (VILT)");

  const [headingRef, headingInView] = useTrnInView(0.2);
  const [cardsRef, cardsInView] = useTrnInView(0.1);
  const [modelsRef, modelsInView] = useTrnInView(0.15);
  const [approachRef, approachInView] = useTrnInView(0.15);
  const [discoveryRef, discoveryInView] = useTrnInView(0.15);

  return (
    <section id="training" className="dark-section-alt">
      <div className="container">
        {/* Signature Training Header */}
        <div
          ref={headingRef}
          className={`text-center mx-auto mb-5 trn-heading-group${headingInView ? " trn-in-view" : ""}`}
          style={{ maxWidth: 780 }}
        >
          <div className="eyebrow-pill mb-3 trn-eyebrow">Corporate Training</div>
          <h2 className="fw-bold mb-3 trn-heading" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            <span className="trn-line-mask">
              <span className="trn-line trn-line-1">Enterprise Technology Training</span>
            </span>{" "}
            <span className="trn-line-mask">
              <span className="trn-line trn-line-2">That Goes Beyond Theory.</span>
            </span>
          </h2>
          <p className="trn-desc" style={{ color: "#A7B1C5", fontSize: "1.02rem" }}>
            Practical, architecture-driven technical learning designed for
            experienced professionals and enterprise engineering teams.
          </p>
        </div>

        {/* 9 Program Cards */}
        <div
          ref={cardsRef}
          className={`row g-4 mb-5 trn-cards-group${cardsInView ? " trn-in-view" : ""}`}
        >
          {programs.map((prog, idx) => {
            const col = idx % 3;
            const dirClass = col === 0 ? "trn-col-left" : col === 1 ? "trn-col-up" : "trn-col-right";
            return (
              <div
                key={idx}
                className="col-lg-4 col-md-6"
              >
                <div
                  className={`dark-card p-4 h-100 d-flex flex-column trn-program-card ${dirClass}`}
                  style={{ transitionDelay: cardsInView ? `${col * 110 + Math.floor(idx / 3) * 90}ms` : "0ms" }}
                >
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span
                    className="px-2 py-1 rounded-2 fw-semibold trn-level-badge"
                    style={{
                      fontSize: "0.72rem",
                      background: "rgba(67, 133, 255, 0.14)",
                      color: "#36D6E8",
                    }}
                  >
                    {prog.level}
                  </span>
                  <i className="bi bi-layers trn-card-icon" style={{ color: "#8865FF" }} />
                </div>

                <h4 className="fs-5 fw-bold mb-2">{prog.title}</h4>
                <p style={{ color: "#A7B1C5", fontSize: "0.9rem" }} className="mb-3">
                  {prog.desc}
                </p>

                <ul className="list-unstyled mb-3" style={{ fontSize: "0.84rem", color: "#F5F7FC" }}>
                  {prog.areas.map((area) => (
                    <li key={area} className="mb-1">
                      <i className="bi bi-check2-circle me-2" style={{ color: "#36D6E8" }} />
                      {area}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="mb-2" style={{ fontSize: "0.78rem", color: "#A7B1C5" }}>
                    <strong>Audience:</strong> {prog.audience}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProgram(selectedProgram === prog.title ? null : prog.title)
                    }
                    className="btn btn-sm p-0 fw-semibold"
                    style={{ color: "#4385FF", background: "none", border: "none" }}
                  >
                    {selectedProgram === prog.title ? "Hide Details" : "Explore Program"}{" "}
                    <i className="bi bi-arrow-right-short trn-explore-arrow d-inline-block" />
                  </button>
                  {selectedProgram === prog.title && (
                    <div
                      className="mt-2 p-2 rounded-2 trn-program-details"
                      style={{
                        background: "rgba(67,133,255,0.08)",
                        fontSize: "0.8rem",
                        color: "#A7B1C5",
                      }}
                    >
                      Includes hands-on labs, real-world architecture case studies,
                      and customizable syllabus.{" "}
                      <a href="#contact" style={{ color: "#36D6E8" }}>
                        Request syllabus →
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* Training Delivery Models */}
        <div
          id="services"
          ref={modelsRef}
          className={`pt-4 trn-models-group${modelsInView ? " trn-in-view" : ""}`}
        >
          <div className="text-center mb-4">
            <h3 className="fw-bold">Training Delivery Models</h3>
            <p style={{ color: "#A7B1C5" }}>
              Flexible formats engineered for global enterprise teams.
            </p>
          </div>
          <div className="row g-4 align-items-start">
            {deliveryModels.map((model, idx) => {
              const isOpen = Boolean(openModels[idx]);
              return (
                <div
                  key={idx}
                  className="col-lg-3 col-md-6"
                >
                  <div
                    className="dark-card p-4 text-center d-flex flex-column align-items-center justify-content-center trn-model-card"
                    onClick={() => setOpenModels((prev) => ({ ...prev, [idx]: true }))}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpenModels((prev) => ({ ...prev, [idx]: true }));
                      }
                    }}
                    style={{
                      cursor: "pointer",
                      minHeight: "176px",
                      transitionDelay: modelsInView ? `${idx * 100}ms` : "0ms",
                      boxShadow: isOpen
                        ? "0 18px 42px rgba(0, 212, 255, 0.2), 0 0 0 1px rgba(0, 212, 255, 0.4)"
                        : undefined,
                    }}
                  >
                    <div
                      className="p-3 rounded-3 bg-white d-inline-flex align-items-center justify-content-center trn-model-img-wrap"
                      style={{
                        width: isOpen ? 76 : 112,
                        height: isOpen ? 76 : 112,
                        transition: "width 0.38s cubic-bezier(0.22, 1, 0.36, 1), height 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <img
                        src={model.img}
                        alt={model.title}
                        className="trn-model-img"
                        style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                      />
                    </div>

                    <div
                      style={{
                        maxHeight: isOpen ? "220px" : "0px",
                        opacity: isOpen ? 1 : 0,
                        overflow: "hidden",
                        marginTop: isOpen ? "14px" : "0px",
                        transform: isOpen ? "translateY(0)" : "translateY(8px)",
                        transition:
                          "max-height 0.42s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease, margin-top 0.35s ease, transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <h5 className="fs-6 fw-bold mb-2">{model.title}</h5>
                      <p className="mb-0" style={{ fontSize: "0.86rem", color: "#A7B1C5" }}>
                        {model.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-5">
            <a href="#contact" className="btn-accent-gradient">
              Build a Customized Training Program for Your Team{" "}
              <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        {/* Training Approach: From concepts to implementation */}
        <div
          ref={approachRef}
          className={`pt-5 mt-4 trn-approach-group${approachInView ? " trn-in-view" : ""}`}
        >
          <div className="mb-4">
            <div
              className="d-flex align-items-center gap-2 mb-2 fw-semibold text-uppercase"
              style={{ fontSize: "0.76rem", letterSpacing: "0.08em", color: "#4385FF" }}
            >
              <span style={{ width: 24, height: 2, background: "#4385FF", display: "inline-block" }} />
              Training Approach
            </div>
            <h3 className="fw-bold mb-2" style={{ fontSize: "clamp(1.65rem, 2.8vw, 2.25rem)" }}>
              From concepts to implementation.
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem" }}>
              Architecture-driven learning combines the why, the how and the hands-on practice.
            </p>
          </div>

          <div className="row g-4 position-relative">
            <div className="trn-approach-connector d-none d-lg-block" aria-hidden="true" />
            {[
              {
                step: "01 — Assess",
                title: "Understand requirements",
                desc: "Identify the team's current skills, targets and practical use cases.",
              },
              {
                step: "02 — Design",
                title: "Plan the learning path",
                desc: "Align modules and lab exercises to the required competencies.",
              },
              {
                step: "03 — Deliver",
                title: "Learn by building",
                desc: "Combine architecture walkthroughs, demonstrations and guided labs.",
              },
              {
                step: "04 — Apply",
                title: "Validate the learning",
                desc: "Use practical exercises and feedback to assess understanding.",
              },
            ].map((item, idx) => (
              <div key={item.step} className="col-lg-3 col-md-6 position-relative" style={{ zIndex: 1 }}>
                <div
                  className="dark-card p-4 h-100 trn-approach-card"
                  style={{ borderTop: "3px solid #2563EB", transitionDelay: approachInView ? `${idx * 200}ms` : "0ms" }}
                >
                  <div className="fw-semibold mb-2" style={{ fontSize: "0.8rem", color: "#2563EB" }}>
                    {item.step}
                  </div>
                  <h5 className="fw-bold mb-2">{item.title}</h5>
                  <p className="mb-0" style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Enterprise Training Discovery */}
        <div
          ref={discoveryRef}
          className={`dark-card p-4 p-md-5 mt-5 trn-discovery-group${discoveryInView ? " trn-in-view" : ""}`}
        >
          <div className="row g-4 align-items-center">
            <div className="col-lg-5 trn-discovery-left">
              <div className="eyebrow-pill mb-2">Training Discovery</div>
              <h3 className="fw-bold mb-2">Configure Your Enterprise Program</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                Select your domain, complexity, audience, and delivery model to
                generate a structured enquiry summary.
              </p>
            </div>
            <div className="col-lg-7">
              <div className="row g-3 mb-3">
                <div className="col-md-6 trn-field" style={{ transitionDelay: "70ms" }}>
                  <label className="form-label small fw-semibold">Technology Domain</label>
                  <select
                    className="form-select bg-dark text-white border-secondary trn-select"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                  >
                    {programs.map((p) => (
                      <option key={p.title} value={p.title}>{p.title}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6 trn-field" style={{ transitionDelay: "140ms" }}>
                  <label className="form-label small fw-semibold">Training Complexity</label>
                  <select
                    className="form-select bg-dark text-white border-secondary trn-select"
                    value={complexity}
                    onChange={(e) => setComplexity(e.target.value)}
                  >
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
                <div className="col-md-6 trn-field" style={{ transitionDelay: "210ms" }}>
                  <label className="form-label small fw-semibold">Audience Type</label>
                  <select
                    className="form-select bg-dark text-white border-secondary trn-select"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                  >
                    <option value="Engineering Teams">Engineering Teams</option>
                    <option value="Architects & Tech Leads">Architects &amp; Tech Leads</option>
                    <option value="L&D / Cross-Functional">L&amp;D / Cross-Functional</option>
                  </select>
                </div>
                <div className="col-md-6 trn-field" style={{ transitionDelay: "280ms" }}>
                  <label className="form-label small fw-semibold">Delivery Model</label>
                  <select
                    className="form-select bg-dark text-white border-secondary trn-select"
                    value={delivery}
                    onChange={(e) => setDelivery(e.target.value)}
                  >
                    {deliveryModels.map((m) => (
                      <option key={m.title} value={m.title}>{m.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div
                className="p-3 rounded-3 d-flex flex-wrap align-items-center justify-content-between gap-3"
                style={{ background: "rgba(67,133,255,0.1)", border: "1px solid rgba(67,133,255,0.3)" }}
              >
                <div
                  key={`${domain}-${complexity}-${audience}-${delivery}`}
                  className="trn-summary-fade"
                  style={{ fontSize: "0.86rem" }}
                >
                  <strong>Summary:</strong> {domain} • {complexity} • {audience} • {delivery}
                </div>
                <a
                  href="#contact"
                  onClick={() => {
                    window.dispatchEvent(
                      new CustomEvent("trainingEnquiry", {
                        detail: { domain, complexity, audience, delivery },
                      })
                    );
                  }}
                  className="btn-accent-gradient py-2 px-3 trn-enquiry-btn"
                  style={{ fontSize: "0.84rem" }}
                >
                  Proceed to Enquiry <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
