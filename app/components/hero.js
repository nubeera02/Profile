"use client";

import { useEffect, useRef } from "react";

const trustLogos = [
  "Facebook.png",
  "IBM.png",
  "Capgemini.png",
  "Cognizant.png",
  "shell.png",
  "Techm.png",
  "goldman.png",
  "wellsfargo.png",
  "EdgeVerve_Infosys_Logo.jpg",
  "Fujitsu-Logo.svg.png",
  "vodafone.jpg",
  "Telstra_logo.webp",
  "aditya-birla.png",
  "tataPower.jpg",
  "discovery-channel.png",
  "GreatLearning.png",
];

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.load();
    vid.play().catch(() => {});
  }, []);

  return (
    <>
      <section
        id="hero"
        className="position-relative d-flex align-items-center"
        style={{
          minHeight: "calc(100vh - 110px)",
          paddingTop: "88px",
          paddingBottom: "48px",
          overflow: "hidden",
        }}
      >
        {/* Original Background Video */}
        <video
          ref={videoRef}
          id="background-video"
          src="assets/img/medi/C0003_NoAudio.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
            opacity: 0.22,
          }}
        />

        {/* Live Motion-Graphic Network Overlay */}
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            zIndex: 1,
            pointerEvents: "none",
            opacity: 0.45,
          }}
        >
          <circle cx="200" cy="140" r="110" fill="none" stroke="rgba(67,133,255,0.28)" strokeWidth="1.2" strokeDasharray="6 6">
            <animateTransform attributeName="transform" type="rotate" from="0 200 140" to="360 200 140" dur="28s" repeatCount="indefinite" />
          </circle>
          <circle cx="1020" cy="440" r="130" fill="none" stroke="rgba(136,101,255,0.28)" strokeWidth="1.2" strokeDasharray="8 6">
            <animateTransform attributeName="transform" type="rotate" from="360 1020 440" to="0 1020 440" dur="34s" repeatCount="indefinite" />
          </circle>
          <path d="M 120 480 Q 600 120 1080 180" fill="none" stroke="rgba(54,214,232,0.35)" strokeWidth="1.5" strokeDasharray="8 8">
            <animate attributeName="stroke-dashoffset" from="32" to="0" dur="3s" repeatCount="indefinite" />
          </path>
        </svg>

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row align-items-center justify-content-center">
            <div className="col-lg-10 text-center">
              <div
                className="d-inline-flex align-items-center gap-2 mb-3 fw-semibold text-uppercase hero-designation"
                style={{ fontSize: "0.78rem", letterSpacing: "0.08em", color: "#2563EB" }}
              >
                <span style={{ width: 24, height: 2, background: "#2563EB", display: "inline-block" }} />
                ENTERPRISE TECHNOLOGY ARCHITECT &amp; CORPORATE TRAINER
              </div>

              <h1
                className="fw-bold mb-3 hero-heading"
                style={{
                  fontSize: "clamp(2.25rem, 4vw, 3.35rem)",
                  lineHeight: 1.12,
                  letterSpacing: "-0.03em",
                  color: "#F5F7FC",
                }}
              >
                <span className="hero-word-mask">
                  <span className="hero-word" style={{ animationDelay: "0.28s" }}>
                    Building
                  </span>
                </span>{" "}
                <span className="hero-word-mask">
                  <span className="hero-word" style={{ animationDelay: "0.4s" }}>
                    Technology
                  </span>
                </span>{" "}
                <span className="hero-word-mask">
                  <span className="hero-word" style={{ animationDelay: "0.52s" }}>
                    Expertise.
                  </span>
                </span>
                <span
                  className="d-block mt-2 fst-italic fw-semibold hero-subheading"
                  style={{
                    fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)",
                    lineHeight: 1.25,
                    letterSpacing: "-0.015em",
                  }}
                >
                  Empowering Future-Ready Teams.
                </span>
              </h1>

              <p
                className="mb-4 mx-auto hero-description"
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.7,
                  color: "#A7B1C5",
                  maxWidth: "640px",
                }}
              >
                20+ years of experience in AI, Data Engineering, Cloud
                Architecture and DevSecOps. Bridging industry expertise with
                hands-on corporate training to build real-world technology
                capabilities.
              </p>

              <div className="d-flex flex-wrap justify-content-center gap-3 hero-cta-group">
                <a href="#contact" className="btn-accent-gradient hero-cta hero-cta-1">
                  Discuss Corporate Training <i className="bi bi-arrow-right" />
                </a>
                <a
                  href="trainer-profile.html"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark-ui hero-cta hero-cta-2"
                >
                  <i className="bi bi-file-earmark-person" /> Trainer Profile
                </a>
                <a href="#expertise" className="btn-outline-dark-ui hero-cta hero-cta-3">
                  Explore My Expertise
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
