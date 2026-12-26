"use client";

import { useState, useEffect, useRef, useCallback } from "react";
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [pillStyle, setPillStyle] = useState({ opacity: 0 });

  const navRef = useRef(null);
  const linkRefs = useRef({});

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
    let rafId = null;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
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
      rafId = null;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const updateActivePill = useCallback(() => {
    const activeLink = linkRefs.current[activeSection];
    if (!activeLink || !navRef.current) {
      setPillStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    setPillStyle({
      opacity: 1,
      width: `${activeLink.offsetWidth}px`,
      height: `${activeLink.offsetHeight}px`,
      transform: `translate3d(${activeLink.offsetLeft}px, ${activeLink.offsetTop}px, 0)`,
    });
  }, [activeSection]);

  useEffect(() => {
    updateActivePill();
    const t = setTimeout(updateActivePill, 150);
    window.addEventListener("resize", updateActivePill);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", updateActivePill);
    };
  }, [updateActivePill]);

  const handleNavClick = (e, id) => {
    setActiveSection(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      const top =
        id === "hero"
          ? 0
          : Math.max(0, el.getBoundingClientRect().top + window.scrollY - 76);
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        className="scroll-progress-bar nav-scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <header className={`enterprise-nav nav-entrance${isScrolled ? " nav-scrolled" : ""}`}>
        <div className="container d-flex align-items-center justify-content-between py-2">
          {/* Monogram & Brand */}
          <Link
            href="/#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            className="d-flex align-items-center gap-2 text-decoration-none text-nowrap nav-stagger-item"
            style={{ animationDelay: "0.06s" }}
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
          <nav
            ref={navRef}
            className="d-none d-xl-flex align-items-center gap-1 flex-nowrap position-relative"
          >
            <span className="nav-active-pill" style={pillStyle} aria-hidden="true" />
            {navItems
              .filter((item) => item.id !== "contact")
              .map((item, idx) => (
                <Link
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`enterprise-nav-link text-nowrap nav-item-link nav-stagger-item ${
                    activeSection === item.id ? "active" : ""
                  }`}
                  style={{ animationDelay: `${0.12 + idx * 0.035}s` }}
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
              className="btn p-0 d-inline-flex align-items-center justify-content-center nav-theme-btn nav-stagger-item"
              style={{
                width: 34,
                height: 34,
                borderRadius: 9,
                background: "rgba(128, 128, 128, 0.12)",
                border: "1px solid var(--border-dark)",
                color: "var(--text-primary)",
                animationDelay: "0.38s",
              }}
            >
              <i
                key={theme}
                className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill"} nav-theme-icon`}
              />
            </button>
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className="btn-accent-gradient d-none d-md-inline-flex text-nowrap nav-contact-btn nav-stagger-item"
              style={{ padding: "7px 18px", fontSize: "0.84rem", animationDelay: "0.44s" }}
            >
              Contact
            </Link>
            <button
              type="button"
              className={`btn d-xl-none p-2 nav-mobile-toggle${mobileOpen ? " is-open" : ""}`}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                color: "#F5F7FC",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 8,
              }}
            >
              <i className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"} fs-5 nav-mobile-icon`} />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            className="d-xl-none px-4 pb-4 pt-2 nav-mobile-drawer"
            style={{
              background: "#080B14",
              borderTop: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="d-flex flex-column gap-2">
              {navItems.map((item, idx) => (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`enterprise-nav-link nav-mobile-link ${
                    activeSection === item.id ? "active" : ""
                  }`}
                  style={{ animationDelay: `${idx * 40}ms` }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, "contact")}
                className="btn-accent-gradient justify-content-center mt-2 nav-mobile-link"
                style={{ animationDelay: `${navItems.length * 40}ms` }}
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
