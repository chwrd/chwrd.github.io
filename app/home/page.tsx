import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../components/site";
import { BoardingPass, Starfield } from "./hero-effects";

export const metadata: Metadata = {
  title: "Howard Cheng — Software/Web Developer",
  description:
    "Software/Web Developer · University of Washington",
};

interface HomePageProps {
  showHeader?: boolean;
  showFooter?: boolean;
  showBio?: boolean;
}

export default function HomePage({
  showHeader = true,
  showFooter = true,
  showBio = true,
}: HomePageProps = {}) {
  return (
    <div id="home">
      <section className="hero">
        {showHeader && <Header />}
        <Starfield />
        <div className="hero-aircraft-glide" aria-hidden="true">
          <svg viewBox="0 0 320 90" fill="none">
            <defs>
              <linearGradient id="plane-grad" x1="10" x2="298" y1="48" y2="48">
                <stop offset="0" stopColor="#c8a464" stopOpacity="0.1" />
                <stop offset="0.55" stopColor="#e2be7f" stopOpacity="0.85" />
                <stop offset="1" stopColor="#f4efe6" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path d="M20 48 120 45 178 14h18l-38 31 96-1 44 4-44 5-96 0 38 27h-18l-58-27H48L26 68H14l14-16-18-3z" />
          </svg>
        </div>
        <div className="hero-content">
          <div className="hero-copy">
            <span className="eyebrow hero-status">
              <i aria-hidden="true" />
              NOW BOARDING · UNIVERSITY OF WASHINGTON &apos;28
            </span>
            <h1>
              Howard Cheng
              <span>Software &amp; Web Developer</span>
            </h1>
            <p className="hero-summary">
              Computer Science student at the University of Washington. I
              recently participated in an exchange program at The Chinese
              University of Hong Kong (2025–2026) and earned recognition as a
              Gilman Scholar (2025).
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/#projects">
                Flight Manifest <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-outline" href="/#travel">
                Route Network
              </Link>
              <Link className="button button-text" href="/#contact">
                Connect <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="hero-telemetry" aria-label="Flight telemetry">
              <div><span>HUB</span><strong>SEA · Seattle</strong></div>
              <div><span>DESTINATIONS</span><strong>13 Logged</strong></div>
              <div><span>STATUS</span><strong>Open · SWE</strong></div>
            </div>
          </div>
          <BoardingPass />
        </div>
      </section>
      {showBio && (
        <section className="about-section">
          <div className="about-inner">
            <div className="about-copy">
              <section className="about-bio">
                <h2>About Howard</h2>
                <p>
                  I&apos;m a Computer Science student at the University of
                  Washington. I recently participated in an exchange program at
                  The Chinese University of Hong Kong (2025–2026) and earned
                  recognition as a Gilman Scholar (2025).
                </p>
              </section>
            </div>
          </div>
        </section>
      )}
      {showFooter && <Footer standalone={false} />}
    </div>
  );
}
