import type { Metadata } from "next";
import { Footer, Header, PageHeader } from "../components/site";
import PortfolioCarousel, { type PhotoCard } from "./portfolio-carousel";

export const metadata: Metadata = {
  title: "Art Portfolio — Howard Cheng",
  description:
    "Photography portfolio featuring scenes from Jiangsu (2025).",
};

const portfolioPhotos: PhotoCard[] = [
  {
    id: "photo-1",
    title: "Suzhou Museum",
    description:
      "Modernist geometric pavilions and whitewashed walls mirrored across tranquil reflection pools, honoring classical Jiangnan aesthetics.",
    src: "/art-portfolio/Jiangsu%202025/DSC08987.jpg",
    alt: "Suzhou Museum modern geometric architecture and reflection pool",
  },
  {
    id: "photo-2",
    title: "Butterfly Reverie",
    description:
      "Traditional floral headdress and sheer embroidery framed within an antique carved wooden window.",
    src: "/art-portfolio/Jiangsu%202025/DSC09013.jpg",
    alt: "Woman in traditional Chinese attire holding butterfly fan in wooden window",
  },
  {
    id: "photo-3",
    title: "Pingjiang Road Guardian",
    description:
      "A moment of everyday rest beneath an ancient stone guardian lion along the historic canal streets.",
    src: "/art-portfolio/Jiangsu%202025/DSC09115.jpg",
    alt: "Stone guardian lion statue on street with man resting at the base",
  },
  {
    id: "photo-4",
    title: "Canal Waterway",
    description:
      "Lantern-draped bridges and whitewashed riverfront residences reflected along the canal waterways.",
    src: "/art-portfolio/Jiangsu%202025/DSC09137.jpg",
    alt: "Canal waterway lined with stone bridges and traditional houses",
  },
  {
    id: "photo-5",
    title: "Embroidered Elegance",
    description:
      "Sunlit portrait in a classic embroidered black qipao and pearls beside the historic stone embankment.",
    src: "/art-portfolio/Jiangsu%202025/DSC09145.jpg",
    alt: "Woman in black embroidered qipao seated by the canal",
  },
  {
    id: "photo-6",
    title: "Street Companions",
    description:
      "Curious feline companions and a woven basket basking in the afternoon light of a quiet storefront.",
    src: "/art-portfolio/Jiangsu%202025/DSC09155.jpg",
    alt: "Fluffy cats resting by a woven basket on cobblestone pavement",
  },
  {
    id: "photo-7",
    title: "City Rhythms",
    description:
      "A lively gathering of friends and passersby sheltered under the canopy of mature plane trees.",
    src: "/art-portfolio/Jiangsu%202025/DSC09167.jpg",
    alt: "Street crowd at crosswalk under leafy plane trees",
  },
  {
    id: "photo-8",
    title: "The Photographer",
    description:
      "A bright candid moment framed by verdant garden leaves and a traditional wooden tour boat.",
    src: "/art-portfolio/Jiangsu%202025/DSC09263.jpg",
    alt: "Photographer with camera smiling beside canal tour boat",
  },
  {
    id: "photo-9",
    title: "Afternoon Repose",
    description:
      "A peaceful outdoor breather accompanied by a loyal Shiba Inu companion on a warm day.",
    src: "/art-portfolio/Jiangsu%202025/DSC09313.jpg",
    alt: "Woman in lawn chair relaxing beside a Shiba Inu dog",
  },
];

interface ArtPortfolioPageProps {
  showHeader?: boolean;
  showFooter?: boolean;
}

export default function ArtPortfolioPage({
  showHeader = true,
  showFooter = true,
}: ArtPortfolioPageProps = {}) {
  return (
    <div id="art-portfolio">
      <section className="work-section page-section art-portfolio-section">
        {showHeader && <Header />}
        <div className="page-inner work-inner">
          <PageHeader
            eyebrow="03 // VISUAL JOURNEY"
            title="My Art Portfolio"
            description="A photographic series of architecture, canal streets, city life, and portraits from Jiangsu, China."
            stats={[
              { icon: "🎞️", value: portfolioPhotos.length, label: "Photographs" },
              { icon: "📍", value: 2, label: "Suzhou, Wuxi" },
              { icon: "🗓️", value: "2025", label: "Jiangsu Series" },
            ]}
          />

          <PortfolioCarousel photos={portfolioPhotos} />
        </div>
      </section>
      {showFooter && <Footer standalone={false} />}
    </div>
  );
}
