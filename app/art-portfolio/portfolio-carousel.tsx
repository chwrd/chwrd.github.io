"use client";

import Image from "next/image";
import {
  useEffect,
  useCallback,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";

export interface PhotoCard {
  id: string;
  radioId: string;
  prevRadioId: string;
  nextRadioId: string;
  num: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  angle: string;
}

interface PortfolioCarouselProps {
  photos: PhotoCard[];
}

const stackOffsets = [-2, -1, 1, 2] as const;

export default function PortfolioCarousel({ photos }: PortfolioCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const activePhoto = photos[activeIndex];

  const moveBy = useCallback((amount: number) => {
    setActiveIndex((index) => (index + amount + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxOpen(false);
      if (event.key === "ArrowRight") moveBy(1);
      if (event.key === "ArrowLeft") moveBy(-1);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, moveBy]);

  const handleTouchStart = (event: ReactTouchEvent<HTMLElement>) => {
    touchStartX.current = event.changedTouches[0]?.screenX ?? null;
  };

  const handleTouchEnd = (event: ReactTouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].screenX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) moveBy(delta < 0 ? 1 : -1);
  };

  const handleCarouselKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") moveBy(1);
    if (event.key === "ArrowLeft") moveBy(-1);
  };

  if (!activePhoto) return null;

  return (
    <>
      <div className="gallery-carousel">
        <article
          aria-label={`Photograph ${activeIndex + 1} of ${photos.length}`}
          className="gallery-card starlux-card"
          onKeyDown={handleCarouselKeyDown}
          onTouchEnd={handleTouchEnd}
          onTouchStart={handleTouchStart}
          tabIndex={0}
        >
          <div className="gallery-stack">
            {stackOffsets.map((offset) => {
              const stackedPhoto =
                photos[(activeIndex + offset + photos.length) % photos.length];
              if (!stackedPhoto) return null;

              return (
                <div
                  aria-hidden="true"
                  className="gallery-stack-photo"
                  key={`${stackedPhoto.id}-${offset}`}
                  style={{
                    transform: `translate(-50%, -50%) translate(${offset * 7}%, ${Math.abs(offset) * -2}%) rotate(${stackedPhoto.angle}) scale(${1 - Math.abs(offset) * 0.025})`,
                    zIndex: 4 - Math.abs(offset),
                  }}
                >
                  <Image
                    alt=""
                    className="gallery-photo"
                    fill
                    sizes="(max-width: 760px) 70vw, 680px"
                    src={stackedPhoto.src}
                  />
                </div>
              );
            })}
            <div className="gallery-image">
              <Image
                alt={activePhoto.alt}
                className="gallery-photo"
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 760px) 76vw, 760px"
                src={activePhoto.src}
              />
              <div className="gallery-vignette" aria-hidden="true" />
              <span className="gallery-series-label">JIANGSU SERIES · 2026</span>
              <div className="gallery-image-actions">
                <span className="gallery-counter">
                  {activeIndex + 1} / {photos.length}
                </span>
                <button
                  className="gallery-fullscreen"
                  onClick={() => setLightboxOpen(true)}
                  type="button"
                >
                  ⛶ Fullscreen
                </button>
              </div>
              <button
                aria-label="Previous photograph"
                className="gallery-arrow gallery-previous"
                onClick={() => moveBy(-1)}
                type="button"
              >
                ❮
              </button>
              <button
                aria-label="Next photograph"
                className="gallery-arrow gallery-next"
                onClick={() => moveBy(1)}
                type="button"
              >
                ❯
              </button>
            </div>
          </div>
          <div className="gallery-caption">
            <h2>{activePhoto.title}</h2>
            <p>{activePhoto.description}</p>
          </div>
        </article>
        <div className="gallery-dots" role="group" aria-label="Select photograph">
          {photos.map((photo, index) => (
            <button
              aria-current={index === activeIndex ? "true" : undefined}
              aria-label={`Show ${photo.title}`}
              className={index === activeIndex ? "active" : ""}
              key={photo.id}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
      </div>

      {lightboxOpen && (
        <div
          aria-label={`${activePhoto.title} photograph`}
          aria-modal="true"
          className="gallery-lightbox"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
        >
          <button
            aria-label="Close fullscreen photograph"
            className="lightbox-close"
            onClick={() => setLightboxOpen(false)}
            ref={closeButtonRef}
            type="button"
          >
            ✕
          </button>
          <button
            aria-label="Previous photograph"
            className="gallery-arrow lightbox-arrow lightbox-previous"
            onClick={(event) => {
              event.stopPropagation();
              moveBy(-1);
            }}
            type="button"
          >
            ❮
          </button>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-image">
              <Image
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                src={activePhoto.src}
              />
            </div>
            <div className="lightbox-caption">
              <span>{activeIndex + 1} / {photos.length}</span>
              <h2>{activePhoto.title}</h2>
              <p>{activePhoto.description}</p>
            </div>
          </div>
          <button
            aria-label="Next photograph"
            className="gallery-arrow lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              moveBy(1);
            }}
            type="button"
          >
            ❯
          </button>
        </div>
      )}
    </>
  );
}
