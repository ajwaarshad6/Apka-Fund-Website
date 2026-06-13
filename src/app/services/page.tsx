// src/app/services/page.tsx

import ServicesHubClient from "@/components/ServicesHubClient";
import { Metadata } from "next";

// --- SEO METADATA FOR SERVICES HUB ---
export const metadata: Metadata = {
  title: "Financial Services & Investment Solutions | Apka Fund",
  description: "Explore our comprehensive suite of financial services including Equity Trading, Research, Corporate Finance, and Roshan Digital Accounts. Empowering your financial future in Pakistan.",
  keywords: ["financial services pakistan", "equity trading", "investment advisory", "corporate finance", "roshan digital account", "apka fund services"],
  openGraph: {
    title: "Financial Services & Investment Solutions | Apka Fund",
    description: "Explore our comprehensive suite of financial services including Equity Trading, Research, Corporate Finance, and Roshan Digital Accounts.",
    url: "https://apkafund.com/services",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg", 
        width: 1200, 
        height: 630, 
        alt: "Overview of Apka Fund Financial Services Ecosystem"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Services & Investment Solutions | Apka Fund",
    description: "Explore our comprehensive suite of financial services including Equity Trading, Research, and Corporate Finance.",
    images: ["/slider-1.jpg"],
  },
};

export default function ServicesPage() {
  return <ServicesHubClient />;
}