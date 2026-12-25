"use client";

import { useEffect } from "react";

const TILT_SELECTOR =
  ".icon-box, .count-box, .testimonial-item, .blog-card, .card, .info-box, .resume-item";

export default function Mouse3DEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(document.querySelectorAll(TILT_SELECTOR));
    const cleanups = [];

    cards.forEach((card) => {
      let rafId = null;

      const onMove = (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const px = x / rect.width;
          const py = y / rect.height;

          const rotateY = (px - 0.5) * 10; // -5deg to +5deg
          const rotateX = (0.5 - py) * 10; // -5deg to +5deg

          card.style.setProperty("--mouse-x", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--mouse-y", `${(py * 100).toFixed(1)}%`);
          card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`;
        });
      };

      const onLeave = () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transform = "";
      };

      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);

      cleanups.push(() => {
        if (rafId) cancelAnimationFrame(rafId);
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
        card.style.transform = "";
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
