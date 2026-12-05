import type { Metadata } from "next";
import { Footer, Header, PageHeader } from "../components/site";
import ProjectCard, { type ProjectCardInfo } from "./project-card";

export const metadata: Metadata = {
  title: "Projects — Howard Cheng",
  description:
    "Explore software engineering projects, web applications, and technical innovations by Howard Cheng.",
};

const projects: ProjectCardInfo[] = [
  {
    title: "HowCard",
    description:
      "Offline-first credit card benefits tracker, transfer partner bonus optimizer, and policy change directory.",
    image: "/howcard-screenshot.png",
    imageAlt: "HowCard credit card benefits and spend optimizer interface screenshot",
    url: "https://howcard.vercel.app/",
    githubUrl: "https://github.com/chwrd/card_tracker",
    highlights: [
      "Offline-first local persistence and instant sync",
      "Live transfer partner bonus calculator",
      "Annual fee and statement credit utilization tracker",
    ],
  },
  {
    title: "VendorLink",
    description:
      "A platform connecting vendors and customers through a streamlined marketplace experience.",
    image: "/vendorlink-screenshot.png",
    imageAlt: "VendorLink marketplace interface screenshot",
    url: "https://vendorlink.vercel.app/",
    githubUrl: "https://github.com/chwrd/LaunchPad-VendorLink",
    highlights: [
      "Streamlined storefront and inventory management",
      "Fast discovery and vendor-to-buyer messaging",
      "Modern full-stack web architecture",
    ],
  },
  {
    title: "SoloGo",
    description:
      "AI-powered travel assistant that empowers solo adventurers to explore the world",
    image: "/sologo.png",
    imageAlt: "SoloGo travel assistant logo",
    url: "https://sologo-uwbhacks.vercel.app/",
    githubUrl: "https://github.com/chwrd/UWB-Hacks-2025",
    highlights: [
      "Personalized AI day-by-day solo itineraries",
      "Transit and local neighborhood safety insights",
      "Built for agile international exploration",
    ],
  },
];

interface ProjectsPageProps {
  showHeader?: boolean;
  showFooter?: boolean;
}

export default function ProjectsPage({
  showHeader = true,
  showFooter = true,
}: ProjectsPageProps = {}) {
  return (
    <div id="projects">
      <section className="work-section page-section">
        {showHeader && <Header />}
        <div className="page-inner work-inner">
          <PageHeader
            eyebrow="02 // ENGINEERING DECK"
            title="Featured Projects"
            description="Full-stack web applications, production systems designed to streamline user experiences and solve practical challenges."
            stats={[
              { icon: "🚀", value: projects.length, label: "Featured Projects" },
              { icon: "⚡", value: "Full-Stack", label: "Next.js & AI" },
              { icon: "🌐", value: "Live", label: "Deployed Apps" },
              { icon: "💻", value: "Open", label: "Source Code" },
            ]}
          />

          <div className="project-list">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>
      {showFooter && <Footer standalone={false} />}
    </div>
  );
}
