"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface ProjectCardInfo {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  url: string;
  githubUrl: string;
  highlights: string[];
}

interface ProjectCardProps {
  project: ProjectCardInfo;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const detailsTimer = useRef<number | null>(null);

  const openModal = (trigger: HTMLElement) => {
    if (detailsTimer.current !== null) {
      window.clearTimeout(detailsTimer.current);
      detailsTimer.current = null;
    }
    triggerRef.current = trigger;
    setIsModalOpen(true);
  };

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setIsFlipped(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeModal, isModalOpen]);

  useEffect(() => {
    return () => {
      if (detailsTimer.current !== null) window.clearTimeout(detailsTimer.current);
    };
  }, []);

  const handleCardClick = (event: React.MouseEvent<HTMLElement>) => {
    if (event.target instanceof Element && event.target.closest("a, button")) return;
    openModal(event.currentTarget);
  };

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    openModal(event.currentTarget);
  };

  const handleDetails = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    triggerRef.current = event.currentTarget;
    setIsFlipped(true);
    event.currentTarget.closest<HTMLElement>(".project-card")?.focus();
    const flipDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 360;
    detailsTimer.current = window.setTimeout(() => {
      detailsTimer.current = null;
      setIsModalOpen(true);
    }, flipDelay);
  };

  const returnToFront = () => {
    if (detailsTimer.current !== null) {
      window.clearTimeout(detailsTimer.current);
      detailsTimer.current = null;
    }
    setIsFlipped(false);
    window.requestAnimationFrame(() => cardRef.current?.focus());
  };

  return (
    <>
      <article
        ref={cardRef}
        className={`project-card${isFlipped ? " is-flipped" : ""}`}
        role="group"
        tabIndex={0}
        aria-label={`${project.title} project. Press Enter or Space to view details.`}
        onClick={handleCardClick}
        onKeyDown={handleCardKeyDown}
      >
        <div className="project-card-inner">
          <div
            className="project-card-face project-card-front"
            aria-hidden={isFlipped || isModalOpen}
            inert={isFlipped || isModalOpen}
          >
            <div className="project-copy">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                <a className="project-link" href={project.url} rel="noreferrer" target="_blank">
                  <span>Explore</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="project-link" href={project.githubUrl} rel="noreferrer" target="_blank">
                  <span>GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <button className="project-link" type="button" onClick={handleDetails}>
                  Details <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
            <div className="project-image">
              <Image src={project.image} alt={project.imageAlt} fill sizes="(min-width: 900px) 342px, 90vw" />
            </div>
          </div>
          <div
            className="project-card-face project-card-back"
            aria-hidden={!isFlipped || isModalOpen}
            inert={!isFlipped || isModalOpen}
          >
            <span className="project-card-kicker">PROJECT BRIEF</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <button type="button" className="project-link" onClick={returnToFront}>
              Return to front <span aria-hidden="true">↻</span>
            </button>
          </div>
        </div>
      </article>

      {isModalOpen && (
        <div
          className="project-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <section
            className="project-modal"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`project-title-${project.title}`}
            aria-describedby={`project-description-${project.title}`}
            tabIndex={-1}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="project-modal-close"
              aria-label="Close project details"
              onClick={closeModal}
            >
              ×
            </button>
            <span className="project-card-kicker">PROJECT BRIEF</span>
            <h2 id={`project-title-${project.title}`}>{project.title}</h2>
            <p id={`project-description-${project.title}`}>{project.description}</p>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="project-modal-actions">
              <button type="button" className="project-link" onClick={closeModal}>
                Close
              </button>
              <a className="project-link" href={project.url} rel="noreferrer" target="_blank">
                Explore ↗
              </a>
              <a className="project-link" href={project.githubUrl} rel="noreferrer" target="_blank">
                GitHub ↗
              </a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
