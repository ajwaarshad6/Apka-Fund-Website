import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent"; // Import the client component

// --- SEO METADATA (Server Side) ---
export const metadata: Metadata = {
  title: "Apka Fund | Direct Funding & Secure Financial Growth",
  description: "Secure your financial future with Apka Fund. We provide direct funding, strategic growth analysis, and secure savings options. Trusted by top banks.",
  keywords: "Apka Fund, direct funding, financial support, secure savings, business loans, investment growth, Pakistan banking partners",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Apka Fund | Direct Funding & Secure Financial Growth",
    description: "Get direct financial support and grow your capital with Apka Fund. Trusted by major banks. Apply now.",
    url: "https://apkafund.com",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-2.jpg",
        width: 1200,
        height: 630,
        alt: "Apka Fund Financial Services and Growth",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function Home() {
  return <HomeContent />;
}