"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "training", label: "Corporate Training" },
  { id: "gallery", label: "Gallery" },
  { id: "testimonials", label: "Testimonials" },
  { id: "insights", label: "Insights" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);

      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(navItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    const handleNavClick = (e, id) => {
    setActiveSection(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    setActiveSection(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <div
        className="scroll-progress-bar"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <header className="enterprise-nav">
        <div className="container d-flex align-items-center justify-content-between py-2">
          {/* Monogram & Brand */}
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="d-flex align-items-center gap-2 text-decoration-none text-nowrap"
          >
            <span
              className="d-inline-flex align-items-center justify-content-center fw-bold"
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background:
                  "linear-gradient(135deg, #4385FF 0%, #8865FF 100%)",
                color: "#fff",
                fontSize: "0.88rem",
                letterSpacing: "0.04em",
              }}
            >
              MH
            </span>
            <span
              className="fw-semibold d-none d-sm-inline text-nowrap"
              style={{ color: "#F5F7FC", fontSize: "0.94rem" }}
            >
              Mujahed Hussaini
            </span>
          </Link>

          {/* Desktop Navigation (Single Row) */}
          <nav className="d-none d-xl-flex align-items-center gap-1 flex-nowrap">
            {navItems
              .filter((item) => item.id !== "contact")
              .map((item) => (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`enterprise-nav-link text-nowrap ${
                    activeSection === item.id ? "active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          {/* Highlighted Contact CTA + Theme Toggle + Mobile Toggle */}
          <div className="d-flex align-items-center gap-2 flex-nowrap">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to daylight mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to Daylight Mode" : "Switch to Dark Mode"}
              className="btn p-0 d-inline-flex align-items-center justify-content-center"
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: "rgba(128, 128, 128, 0.12)",
                border: "1px solid var(--border-dark)",
                color: "var(--text-primary)",
                transition: "transform 0.2s ease",
              }}
            >
              <i className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill"}`} />
            </button>
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="btn-accent-gradient d-none d-md-inline-flex text-nowrap"
              style={{ padding: "7px 18px", fontSize: "0.84rem" }}
            >
              Contact
            </Link>
            <button
              type="button"
              className="btn d-xl-none p-2"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                color: "#F5F7FC",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 8,
              }}
            >
              <i className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"} fs-5`} />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="d-xl-none px-4 pb-4 pt-2"
            style={{
              background: "#080B14",
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="d-flex flex-column gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`enterprise-nav-link ${
                    activeSection === item.id ? "active" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="btn-accent-gradient justify-content-center mt-2"
              >
                Discuss Corporate Training
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
