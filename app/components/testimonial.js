"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const testimonials = [
  {
    name: "Ganesh V",
    role: "Data Engineer At Shell",
    image: "assets/img/user/ganish.v-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "If you want to Learn DevOps, this institute offers the best resources and support. The instructors are knowledgeable, and the real-time projects were excellent.",
  },
  {
    name: "Hasnain G",
    role: "Software Engineer At TCS",
    image: "assets/img/user/husnain-g-removebg-preview.png",
    companyLogo: "assets/img/client-logo/TCS.png",
    quote:
      "The DevOps Training here is incredibly thorough and helped me gain practical skills quickly. The teaching staff is excellent, and the real-time projects were very beneficial.",
  },
  {
    name: "Siddharth S",
    role: "Associate Data Engineer At Shell",
    image: "assets/img/user/sidharth-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "GenAI is revolutionizing the IT industry. Learn Generative AI from experts with 20 years of corporate experience across all technologies.",
  },
  {
    name: "Ritik C",
    role: "Data Engineer At Shell",
    image: "assets/img/user/ritik-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "If you want to Learn DevOps, this institute offers the best resources and support. The instructors are knowledgeable, and the real-time projects were excellent.",
  },
  {
    name: "Zindal H",
    role: "Software Engineer At Incedo",
    image: "assets/img/user/heena-removebg-preview.png",
    companyLogo: "assets/img/client-logo/Incedo.png",
    quote:
      "If you want to Learn DevOps, this institute offers the best resources and support. The instructors are knowledgeable, and the real-time projects were excellent.",
  },
  {
    name: "Manav A",
    role: "Associate Data Engineer At Shell",
    image: "assets/img/user/manva-removebg-preview.png",
    companyLogo: "assets/img/client-logo/shell.png",
    quote:
      "Completing the DevOps Certification program boosted my career prospects significantly. The staff is very supportive, and the real-time projects were very helpful.",
  },
  {
    name: "Emmanuel Kazi",
    role: "Senior Database Administrator",
    image: "assets/img/user/emmanuel-kazi-nobg.png",
    companyLogo: "assets/img/client-logo/bank-of-tanzania-white.png",
    quote:
      "The training program provided exceptional insights into database management and cloud infrastructure. Highly recommended for professionals looking to upgrade their skills.",
  },
  {
    name: "Aibor Nongkynrih",
    role: "FrontEnd Developer at SonicBolt",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    quote:
      "The training helped me strengthen my frontend development skills and understand how modern web applications are built. Working with React, Node.js, Express, and Docker gave me a better understanding of application development and deployment.",
  },
  {
    name: "Aleazer Sunn",
    role: "BackEnd Developer at SonicBolt",
    image: "assets/img/user/sonicbolt/aleazer.png",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    linkedin: "https://www.linkedin.com/in/aleazer-sunn-397a90149/",
    quote:
      "Learning backend technologies helped me understand how APIs, databases, and server-side applications work together. Working with Django, FastAPI, Express, PostgreSQL, and Redis has expanded my technical knowledge and development capabilities.",
  },
  {
    name: "Pynbiangborlang Rapthap",
    role: "FrontEnd Developer at SonicBolt",
    image: "assets/img/user/sonicbolt/pynbiangborlang.png",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    linkedin: "https://www.linkedin.com/in/pynbiangborlang/",
    quote:
      "The practical approach to web development helped me improve my understanding of modern frontend technologies. Working with React, Node.js, Express, MongoDB, and PostgreSQL helped me explore full-stack application development.",
  },
  {
    name: "Mark Thabah",
    role: "BackEnd Developer at SonicBolt",
    image: "assets/img/user/sonicbolt/mark.png",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    linkedin: "https://www.linkedin.com/in/mark-gilbert-thabah-5a40301a5/",
    quote:
      "The training provided valuable exposure to backend development and database management. Exploring Django, PHP, Express, MySQL, and PostgreSQL helped me understand different approaches to building and managing web applications.",
  },
  {
    name: "Pritam Thapa",
    role: "FrontEnd Developer at SonicBolt",
    image: "assets/img/user/sonicbolt/pritam.png",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    linkedin: "https://www.linkedin.com/in/pritam-thapa-20731614b/",
    quote:
      "Exploring modern frontend technologies has been an exciting learning experience. Working with React, Three.js, and React Three Fiber helped me understand interactive 3D web experiences and develop creative approaches to frontend development.",
  },
  {
    name: "Gideon Kharsynteng",
    role: "FrontEnd Developer at SonicBolt",
    image: "assets/img/user/sonicbolt/gideon.png",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    linkedin: "https://www.linkedin.com/in/gideon-d-kharsynteng-3a8ba3212/",
    quote:
      "Working with modern web technologies and development tools helped me expand my technical capabilities. Learning React, Three.js, Node.js, MongoDB, Webpack, and DevOps practices gave me a broader understanding of application development and deployment workflows.",
  },
  {
    name: "Ibashisha Marbaniang",
    role: "BackEnd Developer at SonicBolt",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    linkedin: "https://www.linkedin.com/in/ibashisha-a-marbaniang-a85312173/",
    quote:
      "The practical learning experience helped me explore backend development, IoT communication, and application deployment. Working with Python, Django, Node.js, Docker, MQTT, and PostgreSQL helped me understand how different technologies connect to build real-world solutions.",
  },
  {
    name: "Langhu Hringam",
    role: "FrontEnd Developer at SonicBolt",
    companyLogo: "assets/img/client-logo/sonicbolt.png",
    linkedin: "https://www.linkedin.com/in/langhu-hringam-2a7191357/",
    quote:
      "Learning React.js and JavaScript helped me strengthen my frontend development foundation. Understanding component-based development and interactive web interfaces has helped me build confidence in creating modern web applications.",
  },
];

function mixTestimonials(list) {
  const groups = new Map();
  list.forEach((item) => {
    const key = item.companyLogo || item.role || item.name;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  const result = [];
  let lastKey = null;

  while (result.length < list.length) {
    let bestKey = null;
    let maxLen = 0;

    for (const [key, items] of groups.entries()) {
      if (items.length > 0 && key !== lastKey && items.length > maxLen) {
        maxLen = items.length;
        bestKey = key;
      }
    }

    if (!bestKey) {
      for (const [key, items] of groups.entries()) {
        if (items.length > 0) {
          bestKey = key;
          break;
        }
      }
    }

    result.push(groups.get(bestKey).shift());
    lastKey = bestKey;
  }

  return result;
}

const clearPhotos = testimonials.filter(
  (t) => Boolean(t.image) && !t.image.includes("sonicbolt/")
);
const otherTestimonials = testimonials.filter(
  (t) => !t.image || t.image.includes("sonicbolt/")
);
const mixedTestimonials = [
  ...mixTestimonials(clearPhotos),
  ...mixTestimonials(otherTestimonials),
];

export default function Testimonial() {
  const sectionRef = useRef(null);
  const swiperRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setInView(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          swiperRef.current?.autoplay?.start();
        } else {
          swiperRef.current?.autoplay?.stop();
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -100px 0px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className={`dark-section-alt${inView ? " tst-in-view" : ""}`}
    >
      <div className="container">
        <div className="text-center mx-auto mb-5 tst-header-group" style={{ maxWidth: 740 }}>
          <div className="eyebrow-pill mb-3 tst-eyebrow">Testimonials</div>
          <h2 className="fw-bold mb-3 tst-heading" style={{ fontSize: "clamp(1.85rem, 3vw, 2.5rem)" }}>
            <span className="tst-line-mask">
              <span className="tst-line tst-line-1">Trusted by Engineers &amp;</span>
            </span>{" "}
            <span className="tst-line-mask">
              <span className="tst-line tst-line-2">Enterprise Teams</span>
            </span>
          </h2>
          <p className="tst-desc" style={{ color: "#A7B1C5" }}>
            Feedback from professionals applying architecture, DevOps, and GenAI
            skills in global enterprise environments.
          </p>
        </div>

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          modules={[Navigation, Pagination, Scrollbar, Autoplay, Keyboard]}
          spaceBetween={24}
          slidesPerView={1}
          speed={550}
          loop={true}
          keyboard={{ enabled: true }}
          autoplay={{
            delay: 4800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          navigation
          scrollbar={{ draggable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1100: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          className="pb-5 tst-swiper"
        >
          {mixedTestimonials.map((t, idx) => (
            <SwiperSlide key={idx} className="h-auto">
              <div
                className="dark-card p-4 h-100 d-flex flex-column tst-card"
                style={{ transitionDelay: inView ? `${Math.min(idx, 3) * 100}ms` : "0ms" }}
              >
                <div className="d-flex flex-column align-items-center text-center mb-3 pb-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  {t.image ? (
                    <img
                      src={t.image}
                      alt={t.name}
                      className="rounded-circle mb-3 tst-avatar"
                      style={{
                        width: t.image.includes("sonicbolt/") ? 84 : 124,
                        height: t.image.includes("sonicbolt/") ? 84 : 124,
                        objectFit: "cover",
                        objectPosition: "top",
                        background: "rgba(67,133,255,0.15)",
                        border: "2px solid rgba(67,133,255,0.45)",
                      }}
                    />
                  ) : (
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center fw-bold mb-3 tst-avatar"
                      style={{
                        width: 124,
                        height: 124,
                        background: "linear-gradient(135deg, #4385FF 0%, #8865FF 100%)",
                        color: "#ffffff",
                        fontSize: "1.75rem",
                        flexShrink: 0,
                      }}
                    >
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                  )}

                  <div className="fw-bold d-flex align-items-center justify-content-center gap-2" style={{ color: "#F5F7FC", fontSize: "1.05rem" }}>
                    <span>{t.name}</span>
                    {t.linkedin && (
                      <a
                        href={t.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t.name} LinkedIn`}
                        style={{ color: "#4385FF", fontSize: "0.95rem" }}
                      >
                        <i className="bx bxl-linkedin" />
                      </a>
                    )}
                  </div>

                  <div className="mb-2" style={{ color: "#A7B1C5", fontSize: "0.84rem" }}>
                    {t.role}
                  </div>

                  <div
                    className="bg-white rounded-3 px-3 py-2 mt-2 d-inline-flex align-items-center justify-content-center tst-logo-badge"
                    style={{
                      border: "1px solid rgba(5, 99, 187, 0.16)",
                      boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06)",
                      minHeight: 52,
                    }}
                  >
                    <img
                      src={t.companyLogo}
                      alt={t.role}
                      style={{ height: 42, maxWidth: 160, width: "auto", objectFit: "contain" }}
                    />
                  </div>
                </div>

                <p
                  className="mb-0 text-center tst-quote"
                  style={{ color: "#F5F7FC", fontSize: "0.94rem", lineHeight: 1.7 }}
                >
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
