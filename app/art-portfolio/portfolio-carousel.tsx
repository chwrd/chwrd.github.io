"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface PhotoCard {
  id: string;
  title: string;
  description: string;
  src: string;
  alt: string;
}

interface PortfolioCarouselProps {
  photos: PhotoCard[];
}

export default function PortfolioCarousel({ photos }: PortfolioCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const lightboxRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const activePhoto = photos[activeIndex];

  const stepPhoto = useCallback((step: number) => {
    setActiveIndex((index) => (index + step + photos.length) % photos.length);
  }, [photos.length]);

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!isLightboxOpen) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepPhoto(1);
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepPhoto(-1);
        return;
      }

      if (event.key !== "Tab" || !lightboxRef.current) return;
      const focusable = Array.from(
        lightboxRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeLightbox, isLightboxOpen, stepPhoto]);

  if (!activePhoto) return null;

  return (
    <>
      <div
        className="portfolio-carousel"
        role="region"
        aria-label="Jiangsu photography collection"
        aria-roledescription="carousel"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const delta = event.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 40) stepPhoto(delta < 0 ? 1 : -1);
        }}
        inert={isLightboxOpen}
      >
        <article className="portfolio-slide" aria-live="polite">
          <div className="portfolio-frame">
            <Image
              src={activePhoto.src}
              alt={activePhoto.alt}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 760px) 100vw, 1000px"
            />
            <div className="portfolio-frame-shade" aria-hidden="true" />
            <span className="portfolio-series-tag">JIANGSU · 2025</span>
            <span className="portfolio-counter" aria-label={`Photo ${activeIndex + 1} of ${photos.length}`}>
              {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
            </span>
            <button
              ref={triggerRef}
              type="button"
              className="portfolio-expand"
              aria-label={`View ${activePhoto.title} fullscreen`}
              onClick={() => setIsLightboxOpen(true)}
            >
              Expand <span aria-hidden="true">↗</span>
            </button>
            <button
              type="button"
              className="portfolio-arrow portfolio-arrow-prev"
              aria-label="Previous photograph"
              onClick={() => stepPhoto(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="portfolio-arrow portfolio-arrow-next"
              aria-label="Next photograph"
              onClick={() => stepPhoto(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="portfolio-caption">
            <div>
              <span className="section-index">VISUAL JOURNAL · {String(activeIndex + 1).padStart(2, "0")}</span>
              <h2>{activePhoto.title}</h2>
            </div>
            <p>{activePhoto.description}</p>
          </div>
        </article>
        <div className="portfolio-pagination" aria-label="Choose a photograph">
          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo.id}
              aria-label={`Show ${photo.title}`}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      {isLightboxOpen && (
        <div
          className="photo-lightbox-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
        >
          <section
            ref={lightboxRef}
            className="photo-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            tabIndex={-1}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="photo-lightbox-close"
              aria-label="Close fullscreen photograph"
              onClick={closeLightbox}
            >
              ×
            </button>
            <div className="photo-lightbox-frame">
              <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="100vw" />
            </div>
            <div className="photo-lightbox-caption">
              <div>
                <span>JIANGSU · 2025 · {activeIndex + 1} / {photos.length}</span>
                <h2 id="lightbox-title">{activePhoto.title}</h2>
                <p>{activePhoto.description}</p>
              </div>
              <div className="photo-lightbox-controls">
                <button type="button" aria-label="Previous photograph" onClick={() => stepPhoto(-1)}>←</button>
                <button type="button" aria-label="Next photograph" onClick={() => stepPhoto(1)}>→</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
