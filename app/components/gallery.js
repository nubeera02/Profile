"use client";

import { useState, useEffect, useRef, useCallback } from "react";

export default function Gallery() {
  const [index, setIndex] = useState(-1);
  const [isClosing, setIsClosing] = useState(false);
  const [flipTransform, setFlipTransform] = useState("");
  const [headingInView, setHeadingInView] = useState(false);
  const headingRef = useRef(null);
  const thumbRefs = useRef([]);
  const touchStartX = useRef(null);
  const savedScrollY = useRef(0);

  const rawPhotos = [
    {
      src: "assets/img/gallary/training-session-1.jpg",
      width: 800,
      height: 600,
      alt: "Corporate Training Session - Boardroom",
    },
    {
      src: "assets/img/gallary/training-session-2.jpg",
      width: 800,
      height: 600,
      alt: "Corporate Training Session - Workshop",
    },
    {
      src: "assets/img/gallary/adityaBirla.jpeg",
      width: 800,
      height: 600,
      alt: "adityaBirla",
    },
    {
      src: "assets/img/gallary/WhatsApp Image 2025-10-15 at 12.28.31.jpeg",
      width: 800,
      height: 600,
      alt: "Group Photo 1",
    },
    {
      src: "assets/img/gallary/Incedo-Gurgoan-2025-08-12-15.51.jpeg",
      width: 800,
      height: 600,
      alt: "Incedo Gurgaon Online Training",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/FinishTraining.jpg",
      width: 800,
      height: 600,
      alt: "Finish Training - Mujahed Hussaini",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/HappyFaces.jpg",
      width: 800,
      height: 600,
      alt: "Happy Faces - Mujahed Hussaini",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/IMG_20191108_173632.jpg",
      width: 800,
      height: 600,
      alt: "Event Image - Mujahed Hussaini",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/IMG_20200228_160535.jpg",
      width: 800,
      height: 600,
      alt: "Classroom Session",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/IMG_20200309_164930.jpg",
      width: 800,
      height: 600,
      alt: "Group Photo - Mujahed Hussaini",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/IMG_20200309_165021.jpg",
      width: 800,
      height: 600,
      alt: "Outdoor Event - Mujahed Hussaini",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/IMG_20200311_152840.jpg",
      width: 800,
      height: 600,
      alt: "Candid Shot - Mujahed Hussaini",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/Job-n-Shell.jpeg",
      width: 800,
      height: 600,
      alt: "Job and Shell Scripting Session",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/Students2.jpeg",
      width: 800,
      height: 600,
      alt: "Group of Students",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/StudentsGotSelected.jpg",
      width: 800,
      height: 600,
      alt: "Students Got Selected",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/SunbeamPracticalGiven.jpg",
      width: 800,
      height: 600,
      alt: "Sunbeam Practical Session",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/SunbeamTraining.jpg",
      width: 800,
      height: 600,
      alt: "Sunbeam Training",
    },
    {
      src: "assets/img/Mujahed/SelectedImages/Gallery/TeamStudentMe.jpg",
      width: 800,
      height: 600,
      alt: "Team and Student with Me",
    },
    {
      src: "assets/img/gallary/TataPower2024-08-06-8.21AM.jpeg",
      width: 800,
      height: 600,
      alt: "WhatsApp Shared Image - Aug 6, 2024",
    },
    {
      src: "assets/img/gallary/meeting_online_1.png",
      width: 800,
      height: 600,
      alt: "Virtual Meeting with Participants",
    },
    {
      src: "assets/img/gallary/training_group_1.jpg",
      width: 800,
      height: 600,
      alt: "Training Session Group",
    },
    {
      src: "assets/img/gallary/team_discussion_small.jpg",
      width: 800,
      height: 600,
      alt: "Team Discussion",
    },
    {
      src: "assets/img/gallary/meeting_online_2.png",
      width: 800,
      height: 600,
      alt: "Virtual Meeting Participants",
    },
    {
      src: "assets/img/gallary/presentation_podium.jpg",
      width: 800,
      height: 600,
      alt: "Presenting at Podium",
    },
    {
      src: "assets/img/gallary/team_lobby_1.jpg",
      width: 800,
      height: 600,
      alt: "Team Photo in Lobby",
    },
    {
      src: "assets/img/gallary/team_iamdata.jpg",
      width: 800,
      height: 600,
      alt: "Team Photo with #IamData",
    },
    {
      src: "assets/img/gallary/team_working.jpg",
      width: 800,
      height: 600,
      alt: "Team Working on Laptops",
    },
    {
      src: "assets/img/gallary/oman_trip_1.jpg",
      width: 800,
      height: 600,
      alt: "Oman Business Trip",
    },
    {
      src: "assets/img/gallary/oman_trip_2.jpg",
      width: 800,
      height: 600,
      alt: "Oman Training Session",
    },
    {
      src: "assets/img/gallary/pearls_award.jpg",
      width: 800,
      height: 600,
      alt: "Award Ceremony at Pearls Academy",
    },
    {
      src: "assets/img/gallary/office_selfie_1.jpg",
      width: 800,
      height: 600,
      alt: "Office Selfie",
    },
    {
      src: "assets/img/gallary/office_selfie_2.jpg",
      width: 800,
      height: 600,
      alt: "Office Team Selfie",
    },
    {
      src: "assets/img/gallary/track_intelligence_team.jpg",
      width: 800,
      height: 600,
      alt: "Track Intelligence Team",
    },
    {
      src: "assets/img/gallary/outdoor_group_campus.jpg",
      width: 800,
      height: 600,
      alt: "Outdoor Group Photo",
    },
    {
      src: "assets/img/gallary/selfie_with_mentor.jpg",
      width: 800,
      height: 600,
      alt: "Selfie with Mentor",
    },
  ];

  // Reorder specific photos: 14th->4th, 19th->6th, 20th->7th, 18th->8th, 23rd->9th (1-based)
  const promotedMap = new Map([
    [3, rawPhotos[13]],
    [5, rawPhotos[18]],
    [6, rawPhotos[19]],
    [7, rawPhotos[17]],
    [8, rawPhotos[22]],
  ]);
  const promotedIndices = new Set([13, 18, 19, 17, 22]);
  const remaining = rawPhotos.filter((_, idx) => !promotedIndices.has(idx));
  const photos = [];
  let remIdx = 0;
  for (let pos = 0; pos < rawPhotos.length; pos++) {
    if (promotedMap.has(pos)) {
      photos.push(promotedMap.get(pos));
    } else {
      photos.push(remaining[remIdx++]);
    }
  }

  // Swap requested positions (1-based: 26th<->5th, 16th<->12th, 20th<->14th) without shifting others
  const swapPairs = [
    [25, 4],
    [15, 11],
    [19, 13],
  ];
  for (const [a, b] of swapPairs) {
    if (photos[a] && photos[b]) {
      [photos[a], photos[b]] = [photos[b], photos[a]];
    }
  }

  const slides = photos.map((photo) => ({
    src: photo.src,
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
  }));

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setHeadingInView(true);
    } else if (headingRef.current) {
      const hObs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setHeadingInView(true);
            hObs.disconnect();
          }
        },
        { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
      );
      hObs.observe(headingRef.current);
    }

    const slots = thumbRefs.current.filter(Boolean);
    if (reduced) {
      slots.forEach((s) => s.classList.add("gal-in-view"));
      return;
    }

    const cardObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("gal-in-view");
            cardObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -100px 0px" }
    );
    slots.forEach((s) => cardObs.observe(s));

    return () => cardObs.disconnect();
  }, []);

  const computeFlipFromThumb = useCallback((idx) => {
    const thumb = thumbRefs.current[idx];
    if (!thumb) return "";
    const rect = thumb.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const dx = rect.left + rect.width / 2 - vw / 2;
    const dy = rect.top + rect.height / 2 - vh / 2;
    const scale = Math.max(0.2, Math.min(rect.width / Math.min(vw * 0.86, 980), 0.75));
    return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
  }, []);

  const openLightbox = (i) => {
    savedScrollY.current = window.scrollY;
    document.body.style.overflow = "hidden";
    setIsClosing(false);
    const startTransform = computeFlipFromThumb(i);
    setFlipTransform(startTransform);
    setIndex(i);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlipTransform("translate3d(0, 0, 0) scale(1)");
      });
    });
  };

  const closeLightbox = useCallback(() => {
    if (index < 0) return;
    setIsClosing(true);
    setFlipTransform(computeFlipFromThumb(index));
    setTimeout(() => {
      setIndex(-1);
      setIsClosing(false);
      document.body.style.overflow = "";
      window.scrollTo(0, savedScrollY.current);
    }, 440);
  }, [index, computeFlipFromThumb]);

  const showPrev = useCallback(() => {
    setIndex((prev) => (prev <= 0 ? photos.length - 1 : prev - 1));
  }, [photos.length]);

  const showNext = useCallback(() => {
    setIndex((prev) => (prev >= photos.length - 1 ? 0 : prev + 1));
  }, [photos.length]);

  useEffect(() => {
    if (index < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, closeLightbox, showPrev, showNext]);

  return (
    <>
      <section id="gallery" className="hero__section">
        <div className="container">
          <div
            ref={headingRef}
            className={`section-title gal-heading-group${headingInView ? " gal-in-view" : ""}`}
          >
            <h2>
              <span className="gal-heading-mask">
                <span className="gal-heading-text">Photo Gallery</span>
              </span>
            </h2>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            {photos.map((photo, i) => (
              <div
                key={i}
                ref={(el) => {
                  thumbRefs.current[i] = el;
                }}
                className="col gal-card-slot"
                style={{ transitionDelay: `${(i % 4) * 90}ms` }}
              >
                <button
                  type="button"
                  className="gallery-item-link gallery-card-motion gal-card card border-0 p-0 w-100"
                  onClick={() => openLightbox(i)}
                  aria-label={`Open ${photo.alt}`}
                  style={{
                    cursor: "pointer",
                    background: "#0f172a",
                    borderRadius: "14px",
                    overflow: "hidden",
                    aspectRatio: "4 / 3",
                    position: "relative",
                  }}
                >
                  <div
                    className="gallery-card-bg"
                    style={{
                      backgroundImage: `url("${photo.src}")`,
                    }}
                  />
                  <div className="gal-img-mask" style={{ transitionDelay: `${(i % 3) * 100 + 80}ms` }}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="gallery-card-img gal-card-img"
                      style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        display: "block",
                        zIndex: 2,
                      }}
                    />
                  </div>
                  <span className="gal-expand-icon" aria-hidden="true">
                    <i className="bi bi-arrows-angle-expand" />
                  </span>
                  <div className="gallery-card-caption">
                    <span>{photo.alt}</span>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {index >= 0 && (
        <div
          className={`gal-lightbox-backdrop${isClosing ? " is-closing" : " is-open"}`}
          onClick={closeLightbox}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const diff = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(diff) > 45) {
              if (diff > 0) showPrev();
              else showNext();
            }
            touchStartX.current = null;
          }}
          role="dialog"
          aria-modal="true"
          aria-label={photos[index].alt}
        >
          <button
            type="button"
            className="gal-lb-close"
            onClick={closeLightbox}
            aria-label="Close gallery"
          >
            <i className="bi bi-x-lg" />
          </button>

          <button
            type="button"
            className="gal-lb-nav gal-lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
          >
            <i className="bi bi-chevron-left" />
          </button>

          <div
            className="gal-lightbox-stage"
            onClick={(e) => e.stopPropagation()}
            style={{ transform: flipTransform }}
          >
            <img
              key={photos[index].src}
              src={photos[index].src}
              alt={photos[index].alt}
              className="gal-lightbox-img"
            />
            <div className="gal-lightbox-caption">
              <span>{photos[index].alt}</span>
              <span className="gal-lightbox-counter">
                {index + 1} / {photos.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="gal-lb-nav gal-lb-next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
          >
            <i className="bi bi-chevron-right" />
          </button>
        </div>
      )}
    </>
  );
}
