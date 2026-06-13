import type { Metadata } from "next";
import RegulatoryContent from "@/components/RegulatoryContent"; 

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Regulatory Information | Apka Fund Compliance", 
  description: "View Apka Fund's regulatory licenses, SECP registration, TREC holder status, and compliance documents. We are committed to transparency and investor safety.", 
  keywords: "regulatory information, SECP license, TREC holder, psx broker, financial compliance, legal documents, apka fund legal, investor protection",
  alternates: {
    canonical: "/regulatory-information", 
  },
  openGraph: {
    title: "Regulatory Information | Apka Fund Compliance", 
    description: "Transparency is our foundation. Verify our licenses and access legal disclosures.",
    url: "https://apkafund.com/regulatory-information",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg", 
        width: 1200,
        height: 630,
        alt: "Apka Fund Regulatory Licenses and Compliance", 
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RegulatoryPage() {
  return <RegulatoryContent />;
}