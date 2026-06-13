import type { Metadata } from "next";
import PrivacyPolicyContent from "@/components/PrivacyPolicyContent";

// --- SEO CONFIGURATION ---
// Slug: /privacy-policy
// Focus Key Phrase: Apka Fund Privacy Policy
// SEO Key Phrase: Secure Data Protection Pakistan
export const metadata: Metadata = {
  title: "Privacy Policy | Apka Fund - Secure Data & Financial Protection",
  description: "Read the Apka Fund Privacy Policy. We ensure your personal and financial data is protected with top-tier security and full SECP compliance.",
  keywords: "Apka Fund privacy, data protection, financial security, SECP compliance, secure investment platform, banking privacy policy, Pakistan financial laws",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Apka Fund - Secure Data & Financial Protection",
    description: "Your security is our priority. Learn how Apka Fund protects your data and ensures safe financial transactions.",
    url: "https://apkafund.com/privacy-policy",
    siteName: "Apka Fund",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-privacy.jpg", // Ensure this image exists or use a default
        width: 1200,
        height: 630,
        alt: "Apka Fund Privacy and Security Shield", // <--- Img Alt Text for SEO
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Apka Fund",
    description: "We are committed to protecting your financial data. Read our full policy.",
    images: ["/og-privacy.jpg"], // <--- Img Alt Text implied by OG
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}