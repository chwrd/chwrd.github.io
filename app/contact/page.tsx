import type { Metadata } from "next";
import { Footer, Header, PageHeader } from "../components/site";
import CopyPortfolioLink from "./copy-portfolio-link";

export const metadata: Metadata = {
  title: "Connect — Howard Cheng",
  description:
    "Get in touch with Howard Cheng regarding software engineering, project collaborations, and professional opportunities.",
};

interface ContactPageProps {
  showHeader?: boolean;
  showFooter?: boolean;
}

export default function ContactPage({
  showHeader = true,
  showFooter = true,
}: ContactPageProps = {}) {
  return (
    <div id="contact">
      <section className="contact-section page-section">
        {showHeader && <Header />}
        <div className="page-inner contact-inner">
          <PageHeader
            eyebrow="05 // DEPARTURE GATE"
            title="Let's Connect"
            description="Find me online or reach out directly."
            stats={[
              { icon: "💼", value: "Open", label: "Opportunity" },
              { icon: "🌐", value: "Global", label: "Open to Relocate" },
              { icon: "📍", value: "Seattle, WA", label: "" }
            ]}
          />

          <div className="contact-links">
            <a
              href="https://www.linkedin.com/in/howard-ch"
              target="_blank"
              rel="noreferrer"
            >
              <span>LinkedIn</span>
              <small>www.linkedin.com/in/howard-ch</small>
              <strong>↗</strong>
            </a>
            <a
              href="https://github.com/chwrd"
              target="_blank"
              rel="noreferrer"
            >
              <span>GitHub</span>
              <small>github.com/chwrd</small>
              <strong>↗</strong>
            </a>
            <CopyPortfolioLink />
          </div>
        </div>
      </section>
      {showFooter && <Footer standalone={false} />}
    </div>
  );
}
