import type { Metadata } from "next";
import TermsOfServiceContent from "@/components/TermsOfServiceContent";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Terms of Service | Apka Fund - User Agreement & Policies",
  description: "Read the Terms of Service for Apka Fund. Understand your rights, responsibilities, and our policies regarding funding, account security, and usage.",
  keywords: "Apka Fund terms, user agreement, financial service terms, SECP compliance, funding policies, legal disclaimer, Pakistan financial regulations",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Apka Fund",
    description: "Understand the rules and regulations governing the use of Apka Fund's financial services.",
    url: "https://apkafund.com/terms-of-service",
    siteName: "Apka Fund",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-terms.jpg", 
        width: 1200,
        height: 630,
        alt: "Apka Fund Terms and Conditions",
      },
    ],
  },
};

export default function TermsPage() {
  return <TermsOfServiceContent />;
}