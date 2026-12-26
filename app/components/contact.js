"use client";

import { useState, useEffect, useRef } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [requirement, setRequirement] = useState("Corporate Training");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [isActiveViewport, setIsActiveViewport] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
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
      { threshold: 0.18, rootMargin: "0px 0px -100px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const handler = (e) => {
      const { domain, complexity, audience, delivery } = e.detail || {};
      if (domain) {
        setRequirement("Corporate Training");
        setMessage(
          `Training Enquiry:\n• Domain: ${domain}\n• Complexity: ${complexity}\n• Audience: ${audience}\n• Delivery Model: ${delivery}\n\nAdditional details: `
        );
      }
    };
    window.addEventListener("trainingEnquiry", handler);
    return () => window.removeEventListener("trainingEnquiry", handler);
  }, []);

  function submitForm(event) {
    event.preventDefault();

    if (name.trim() === "" || message.trim() === "") {
      setStatus("error");
      setErrorMessage("Please provide your name and message.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const googleFormUrl =
      "https://script.google.com/macros/s/AKfycbzwgU8xQzHlsuwmWKlO6e90aXABwuyMbVc9YMQd994I4i7Wnoykuq_ZZNQdU4zBmGPDAA/exec";

    const compiledMessage = [
      company ? `Company: ${company}` : null,
      email ? `Email: ${email}` : null,
      requirement ? `Requirement: ${requirement}` : null,
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join(" | ");

    const formData = new FormData();
    formData.append("entry.617381392", name);
    formData.append("entry.1039351751", compiledMessage);

    fetch(googleFormUrl, {
      method: "POST",
      mode: "no-cors",
      body: formData,
    })
      .then(() => {
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
        setStatus("success");
      })
      .catch(() => {
        setStatus("error");
        setErrorMessage("Error submitting form. Please try again later.");
      });
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`dark-section-alt position-relative overflow-hidden${inView ? " cnt-in-view" : ""}${isActiveViewport ? " cnt-active-viewport" : ""}`}
    >
      <div className="cnt-bg-glow" aria-hidden="true" />
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 760 }}>
          <div className="eyebrow-pill mb-3 cnt-eyebrow">Start a Conversation</div>
          <h2 className="fw-bold mb-3 cnt-heading" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            <span className="cnt-line-mask">
              <span className="cnt-line cnt-line-1">Let&apos;s Build Your Organization&apos;s</span>
            </span>{" "}
            <span className="cnt-line-mask">
              <span className="cnt-line cnt-line-2">Next Technology Capability.</span>
            </span>
          </h2>
          <p className="cnt-desc" style={{ color: "#A7B1C5" }}>
            Whether you are planning enterprise technology training,
            architecture consulting or a customized learning engagement, let&apos;s
            discuss how I can help.
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-lg-4">
            <div className="dark-card p-4 h-100 d-flex flex-column justify-content-between cnt-left-panel">
              <div>
                <h4 className="fw-bold mb-4">Direct Contact</h4>
                <div className="mb-4 cnt-info-item" style={{ transitionDelay: "120ms" }}>
                  <div className="small text-uppercase fw-semibold mb-1" style={{ color: "#36D6E8" }}>
                    Email
                  </div>
                  <a
                    href="mailto:mujahed.trainer@gmail.com"
                    className="text-white text-decoration-none cnt-contact-link"
                  >
                    mujahed.trainer@gmail.com
                  </a>
                </div>
                <div className="mb-4 cnt-info-item" style={{ transitionDelay: "210ms" }}>
                  <div className="small text-uppercase fw-semibold mb-1" style={{ color: "#36D6E8" }}>
                    Phone
                  </div>
                  <a
                    href="tel:+917219851089"
                    className="text-white text-decoration-none cnt-contact-link"
                  >
                    +91-7219851089
                  </a>
                </div>
                <div className="mb-4 cnt-info-item" style={{ transitionDelay: "300ms" }}>
                  <div className="small text-uppercase fw-semibold mb-1" style={{ color: "#36D6E8" }}>
                    Location
                  </div>
                  <p className="mb-0" style={{ color: "#A7B1C5", fontSize: "0.88rem" }}>
                    T9, Office Aids Building, STPI, MIDC Industrial Area,
                    Chilkalthana, Aurangabad, Maharashtra 431007
                  </p>
                </div>
              </div>

              <div className="d-flex gap-3 pt-3 cnt-info-item" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", transitionDelay: "390ms" }}>
                <a
                  href="https://in.linkedin.com/in/mujahed-h"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark-ui py-2 px-3 cnt-social-btn"
                >
                  <i className="bx bxl-linkedin cnt-social-icon" /> LinkedIn
                </a>
                <a
                  href="https://topmate.io/mujahed"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark-ui py-2 px-3 cnt-social-btn"
                >
                  Topmate
                </a>
              </div>
            </div>
          </div>

          {/* Conversion Form */}
          <div className="col-lg-8">
            <form onSubmit={submitForm} className="dark-card p-4 p-md-5 cnt-right-panel">
              <div className="row g-3">
                <div className="col-md-6 cnt-field cnt-field-wrap" style={{ transitionDelay: "100ms" }}>
                  <label htmlFor="name" className="form-label text-white small fw-semibold cnt-label">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="form-control bg-dark text-white border-secondary cnt-input"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6 cnt-field cnt-field-wrap" style={{ transitionDelay: "185ms" }}>
                  <label htmlFor="email" className="form-label text-white small fw-semibold cnt-label">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="form-control bg-dark text-white border-secondary cnt-input"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-6 cnt-field cnt-field-wrap" style={{ transitionDelay: "270ms" }}>
                  <label htmlFor="company" className="form-label text-white small fw-semibold cnt-label">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="form-control bg-dark text-white border-secondary cnt-input"
                    placeholder="Organization name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
                <div className="col-md-6 cnt-field cnt-field-wrap" style={{ transitionDelay: "355ms" }}>
                  <label htmlFor="requirement" className="form-label text-white small fw-semibold cnt-label">
                    Training / Consulting Requirement
                  </label>
                  <select
                    id="requirement"
                    className="form-select bg-dark text-white border-secondary cnt-input"
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                  >
                    <option value="Corporate Training">Corporate Training</option>
                    <option value="Generative AI & MLOps">Generative AI &amp; MLOps</option>
                    <option value="Databricks & Data Engineering">Databricks &amp; Data Engineering</option>
                    <option value="Multi-Cloud & DevOps">Multi-Cloud &amp; DevOps</option>
                    <option value="Enterprise Architecture Consulting">Enterprise Architecture Consulting</option>
                  </select>
                </div>
                <div className="col-12 cnt-field cnt-field-wrap" style={{ transitionDelay: "440ms" }}>
                  <label htmlFor="message" className="form-label text-white small fw-semibold cnt-label">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="form-control bg-dark text-white border-secondary cnt-input"
                    placeholder="Tell me about your team, technology stack, and goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
              </div>

              {status === "error" && (
                <div className="alert alert-danger mt-3 mb-0 py-2 cnt-alert" role="alert">
                  {errorMessage}
                </div>
              )}
              {status === "success" && (
                <div className="alert alert-success mt-3 mb-0 py-2 cnt-alert" role="alert">
                  Thank you! Your enquiry has been sent successfully.
                </div>
              )}

              <div className="mt-4 cnt-field" style={{ transitionDelay: "520ms" }}>
                <button
                  type="submit"
                  className="btn-accent-gradient cnt-submit-btn"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Start a Conversation"}{" "}
                  <i className="bi bi-arrow-right cnt-submit-arrow d-inline-block" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
