import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./starlux.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://chwrd.github.io";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Howard Cheng — Software/Web Developer",
  description:
    "The personal website of Howard Cheng, a software and web developer.",
  icons: {
    icon: "/favicon.ico",
  },
  other: {
    "darkreader-lock": "",
  },
  openGraph: {
    title: "Howard Cheng — Software/Web Developer",
    description:
      "The personal website of Howard Cheng, a software and web developer.",
    type: "website",
    images: [
      {
        url: "/illustrated-portrait.png",
        alt: "Illustrated portrait of Howard Cheng",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${jetBrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body data-mood="night" className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
