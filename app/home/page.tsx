import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "../components/site";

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
      <section className="hero starlux-hero">
        {showHeader && <Header />}
        <div className="hero-starfield" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-copy">
            <span className="hero-kicker">PERSONAL FLIGHT DECK · 2026</span>
            <h1>Howard <span>Cheng</span></h1>
            <p className="hero-summary">
              Software &amp; web developer, Computer Science student at the
              University of Washington, and Gilman Scholar.
            </p>
            <div className="hero-tags" aria-label="Profile highlights">
              <span>Seattle, Washington</span>
              <span>UW · Class of 2028</span>
              <span>CUHK Exchange · 2025–2026</span>
            </div>
            <div className="hero-actions">
              <Link className="button button-primary" href="/#projects">
                Explore projects <span aria-hidden="true">↗</span>
              </Link>
              <Link className="button button-outline" href="/#contact">
                Get in touch <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="boarding-pass" aria-label="Howard Cheng profile boarding pass">
            <div className="boarding-pass-main">
              <div className="boarding-pass-brand">
                <span className="boarding-mark" aria-hidden="true">HC</span>
                <span>CHENG / HOWARD</span>
                <span className="boarding-pass-status">PROFILE · ACTIVE</span>
              </div>
              <div className="boarding-route">
                <div>
                  <span className="boarding-label">HOME BASE</span>
                  <strong>SEA</strong>
                  <span>Seattle, WA</span>
                </div>
                <span className="route-line" aria-hidden="true">✦────────✈</span>
                <div className="boarding-destination">
                  <span className="boarding-label">EXCHANGE</span>
                  <strong>HKG</strong>
                  <span>Hong Kong</span>
                </div>
              </div>
              <div className="boarding-pass-details">
                <div>
                  <span className="boarding-label">UNIVERSITY</span>
                  <strong>University of Washington</strong>
                </div>
                <div>
                  <span className="boarding-label">STUDY</span>
                  <strong>Computer Science · Business</strong>
                </div>
                <div>
                  <span className="boarding-label">RECOGNITION</span>
                  <strong>Gilman Scholar · 2025</strong>
                </div>
                <div>
                  <span className="boarding-label">EXCHANGE</span>
                  <strong>CUHK · 2025–2026</strong>
                </div>
              </div>
            </div>
            <div className="boarding-pass-stub">
              <Image
                src="/illustrated-portrait.png"
                alt="Illustrated portrait of Howard Cheng"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 180px"
              />
              <span className="boarding-stub-caption">THE WORLD IS OPEN</span>
            </div>
          </div>
        </div>
        <Link className="hero-scroll-cue" href="/#about">
          <span>Scroll to explore</span><span aria-hidden="true">↓</span>
        </Link>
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
