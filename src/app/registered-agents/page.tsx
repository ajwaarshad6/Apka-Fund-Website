// src/app/registered-agents/page.tsx

import RegisteredAgentsClient from "@/components/RegisteredAgentsClient";
import { Metadata } from "next";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Verified Registered Agents & Investment Brokers | Apka Fund",
  description: "Find verified registered agents and investment brokers near you. Apka Fund connects you with authorized professionals for secure equity trading and financial guidance in Pakistan.",
  keywords: ["registered agents", "investment brokers", "apka fund agents", "stock market advisor", "financial consultant pakistan", "verified brokers karachi", "islamabad investment agents"],
  openGraph: {
    title: "Verified Registered Agents & Investment Brokers | Apka Fund",
    description: "Connect with verified Apka Fund agents for secure stock market investments and expert financial advice.",
    url: "https://apkafund.com/registered-agents",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-3.jpg",
        width: 1200,
        height: 630,
        alt: "Map of Pakistan showing locations of Registered Agents",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find a Registered Agent | Apka Fund",
    description: "Locate authorized investment partners near you.",
    images: ["/slider-3.jpg"],
  },
  // Custom fields for your reference (Next.js won't render these automatically but good to keep)
  other: {
    "focus-key-phrase": "Registered Agents Pakistan",
    "seo-key-phrase": "Find Investment Broker",
    "slug": "registered-agents",
  }
};

export default function RegisteredAgentsPage() {
  return <RegisteredAgentsClient />;
}