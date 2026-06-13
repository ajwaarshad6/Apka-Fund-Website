import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent"; // Import the client component

// --- SEO METADATA (Server Side) ---
export const metadata: Metadata = {
  title: "About Apka Fund | Empowering Financial Freedom & Growth", // SEO Title
  description: "Learn about Apka Fund's mission to democratize finance. Discover our story, core values, and how we provide secure, fast, and transparent funding solutions globally.", // Meta Description
  keywords: "Apka Fund, about us, financial mission, secure funding, business loans, financial freedom, fintech pakistan, investment growth", // SEO Keywords
  alternates: {
    canonical: "/about", // Slug / Canonical URL
  },
  openGraph: {
    title: "About Apka Fund | Empowering Financial Freedom", // Focus Key Phrase
    description: "Discover the story behind Apka Fund. We provide secure, transparent, and fast financial solutions to empower your future.",
    url: "https://apkafund.com/about",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg",
        width: 1200,
        height: 630,
        alt: "About Apka Fund Team and Mission", // Img Alt Text for Social
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}