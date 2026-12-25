"use client";

import { useState, useEffect } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [requirement, setRequirement] = useState("Corporate Training");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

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
    <section id="contact" className="dark-section-alt">
      <div className="container" data-aos="fade-up">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: 760 }}>
          <div className="eyebrow-pill mb-3">Start a Conversation</div>
          <h2 className="fw-bold mb-3" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            Let&apos;s Build Your Organization&apos;s Next Technology Capability.
          </h2>
          <p style={{ color: "#A7B1C5" }}>
            Whether you are planning enterprise technology training,
            architecture consulting or a customized learning engagement, let&apos;s
            discuss how I can help.
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-lg-4">
            <div className="dark-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <h4 className="fw-bold mb-4">Direct Contact</h4>
                <div className="mb-4">
                  <div className="small text-uppercase fw-semibold mb-1" style={{ color: "#36D6E8" }}>
                    Email
                  </div>
                  <a
                    href="mailto:mujahed.trainer@gmail.com"
                    className="text-white text-decoration-none"
                  >
                    mujahed.trainer@gmail.com
                  </a>
                </div>
                <div className="mb-4">
                  <div className="small text-uppercase fw-semibold mb-1" style={{ color: "#36D6E8" }}>
                    Phone
                  </div>
                  <a
                    href="tel:+917219851089"
                    className="text-white text-decoration-none"
                  >
                    +91-7219851089
                  </a>
                </div>
                <div className="mb-4">
                  <div className="small text-uppercase fw-semibold mb-1" style={{ color: "#36D6E8" }}>
                    Location
                  </div>
                  <p className="mb-0" style={{ color: "#A7B1C5", fontSize: "0.88rem" }}>
                    T9, Office Aids Building, STPI, MIDC Industrial Area,
                    Chilkalthana, Aurangabad, Maharashtra 431007
                  </p>
                </div>
              </div>

              <div className="d-flex gap-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <a
                  href="https://in.linkedin.com/in/mujahed-h"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark-ui py-2 px-3"
                >
                  <i className="bx bxl-linkedin" /> LinkedIn
                </a>
                <a
                  href="https://topmate.io/mujahed"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-dark-ui py-2 px-3"
                >
                  Topmate
                </a>
              </div>
            </div>
          </div>

          {/* Conversion Form */}
          <div className="col-lg-8">
            <form onSubmit={submitForm} className="dark-card p-4 p-md-5">
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="name" className="form-label text-white small fw-semibold">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="email" className="form-label text-white small fw-semibold">
                    Corporate Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="company" className="form-label text-white small fw-semibold">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="Organization name"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="requirement" className="form-label text-white small fw-semibold">
                    Training / Consulting Requirement
                  </label>
                  <select
                    id="requirement"
                    className="form-select bg-dark text-white border-secondary"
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
                <div className="col-12">
                  <label htmlFor="message" className="form-label text-white small fw-semibold">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="form-control bg-dark text-white border-secondary"
                    placeholder="Tell me about your team, technology stack, and goals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>
              </div>

              {status === "error" && (
                <div className="alert alert-danger mt-3 mb-0 py-2" role="alert">
                  {errorMessage}
                </div>
              )}
              {status === "success" && (
                <div className="alert alert-success mt-3 mb-0 py-2" role="alert">
                  Thank you! Your enquiry has been sent successfully.
                </div>
              )}

              <div className="mt-4">
                <button
                  type="submit"
                  className="btn-accent-gradient"
                  disabled={status === "submitting"}
                >
                  {status === "submitting" ? "Sending..." : "Start a Conversation"}{" "}
                  <i className="bi bi-arrow-right" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
