"use client";

import { useEffect } from "react";

const TILT_SELECTOR =
  ".icon-box, .count-box, .testimonial-item, .blog-card, .card, .dark-card, .info-box, .resume-item, .skill-detail-card";

export default function Mouse3DEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let activeCard = null;
    let rafId = null;

    // Custom glowing cursor (desktop fine pointer only)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    let cursorEl = null;
    if (isFinePointer) {
      cursorEl = document.createElement("div");
      cursorEl.className = "custom-cursor-glow";
      document.body.appendChild(cursorEl);
    }

    const resetCard = (card) => {
      if (!card) return;
      card.style.transform = "";
    };

    const onMouseMove = (e) => {
      if (cursorEl) {
        cursorEl.classList.add("is-active");
        cursorEl.style.left = `${e.clientX}px`;
        cursorEl.style.top = `${e.clientY}px`;
        const interactive = e.target.closest("a, button, .btn");
        cursorEl.classList.toggle("is-hovering", Boolean(interactive));
      }

      const card = e.target.closest(TILT_SELECTOR);
      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
      }
      activeCard = card;
      if (!card) return;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;

        const rotateY = (px - 0.5) * 10;
        const rotateX = (0.5 - py) * 10;

        card.style.setProperty("--mouse-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--mouse-y", `${(py * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`;
      });
    };

    const onMouseOut = (e) => {
      if (!activeCard) return;
      const related = e.relatedTarget;
      if (!related || !activeCard.contains(related)) {
        if (rafId) cancelAnimationFrame(rafId);
        resetCard(activeCard);
        activeCard = null;
      }
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });

    // Smooth section scroll reveal
    const sections = Array.from(document.querySelectorAll("#main > section"));
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-in-view");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
    );
    sections.forEach((sec) => {
      sec.classList.add("section-scroll-fx");
      sectionObserver.observe(sec);
    });

    // Scroll-triggered text reveal for headlines (excluding sections with custom choreography)
    const headings = Array.from(
      document.querySelectorAll("#main section:not(#hero):not(#about):not(#experience):not(#expertise):not(#training):not(#gallery):not(#testimonials):not(#insights):not(#contact) h1, #main section:not(#hero):not(#about):not(#experience):not(#expertise):not(#training):not(#gallery):not(#testimonials):not(#insights):not(#contact) h2, #main section:not(#about):not(#experience):not(#expertise):not(#training):not(#gallery):not(#testimonials):not(#insights):not(#contact) .section-title h2")
    );
    const textObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("text-in-view");
            textObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -60px 0px" }
    );
    headings.forEach((h) => {
      if (h.children.length === 0 && h.textContent.trim().length > 0 && !h.dataset.wordsSplit) {
        h.dataset.wordsSplit = "1";
        const words = h.textContent.trim().split(/\s+/);
        h.innerHTML = words
          .map(
            (word, idx) =>
              `<span class="word-reveal-item" style="transition-delay:${Math.min(idx * 45, 700)}ms">${word}</span>`
          )
          .join(" ");
      }
      h.classList.add("text-reveal-fx");
      textObserver.observe(h);
    });

    // Choreographed sequential reveal: paragraphs first, then cards one by one per section
    const staggerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("stagger-in-view");
            staggerObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -70px 0px" }
    );

    sections.forEach((sec) => {
      if (sec.id === "about" || sec.id === "experience" || sec.id === "expertise" || sec.id === "training" || sec.id === "gallery" || sec.id === "testimonials" || sec.id === "insights" || sec.id === "contact") return;
      const paras = Array.from(sec.querySelectorAll(":scope > .container > p, .section-title p, .col-lg-7 > p, .col-lg-8 > p"));
      paras.forEach((p, idx) => {
        p.classList.add("stagger-fx");
        p.style.transitionDelay = `${idx * 60}ms`;
        staggerObserver.observe(p);
      });

      const secCards = Array.from(sec.querySelectorAll(TILT_SELECTOR));
      secCards.forEach((card, idx) => {
        card.classList.add("stagger-fx");
        card.style.transitionDelay = `${100 + Math.min(idx * 90, 540)}ms`;
        staggerObserver.observe(card);
      });
    });

    // Live count-up animation for existing metric numbers
    const countEls = Array.from(document.querySelectorAll(".purecounter, .count-box span"));
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const raw = el.textContent.trim();
          const match = raw.match(/^(\d+)(.*)$/);
          if (!match) return;
          const target = parseInt(match[1], 10);
          const suffix = match[2] || "";
          if (target <= 0 || el.dataset.counted) return;
          el.dataset.counted = "1";

          const duration = 900;
          const start = performance.now();
          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          countObserver.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    countEls.forEach((el) => countObserver.observe(el));

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseout", onMouseOut);
      sectionObserver.disconnect();
      textObserver.disconnect();
      staggerObserver.disconnect();
      countObserver.disconnect();
      resetCard(activeCard);
      if (cursorEl) cursorEl.remove();
    };
  }, []);

  return null;
}
