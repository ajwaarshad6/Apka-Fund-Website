import type { Metadata } from "next";
import BoardOfDirectorsContent from "@/components/BoardOfDirectorsContent"; // Import the client component

// --- SEO METADATA (Server Side) ---
export const metadata: Metadata = {
  title: "Board of Directors | Apka Fund Leadership", // SEO Title
  description: "Meet the visionary leadership behind Apka Fund. Founder Mian Hashim Haroon and Co-Founder Ayyan Shiraz are driving financial innovation and inclusive growth.", // Meta Description
  keywords: "Apka Fund directors, Mian Hashim Haroon, Ayyan Shiraz, fintech leadership, financial growth, Pakistan board of directors, corporate governance", // SEO Keywords
  alternates: {
    canonical: "/board-of-directors", // Slug / Canonical URL
  },
  openGraph: {
    title: "Board of Directors | Apka Fund Leadership", // Focus Key Phrase in Title
    description: "Meet the leaders driving Apka Fund's vision for a secure financial future.",
    url: "https://apkafund.com/board-of-directors",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg", // Using Founder image for social preview
        width: 1200,
        height: 630,
        alt: "Apka Fund Board of Directors Leadership", // Img Alt Text
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function BoardOfDirectorsPage() {
  return <BoardOfDirectorsContent />;
}