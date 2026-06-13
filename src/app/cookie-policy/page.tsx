import type { Metadata } from "next";
import CookiePolicyContent from "@/components/CookiePolicyContent";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Cookie Policy | Apka Fund - Data Transparency & Usage",
  description: "Learn about how Apka Fund uses cookies to enhance your experience, analyze site traffic, and ensure secure transactions.",
  keywords: "Apka Fund cookies, cookie policy, web tracking, user experience, financial data privacy, site analytics, secure browsing cookies",
  alternates: {
    canonical: "/cookie-policy",
  },
  openGraph: {
    title: "Cookie Policy | Apka Fund",
    description: "Transparency matters. Understand how and why we use cookies on the Apka Fund platform.",
    url: "https://apkafund.com/cookie-policy",
    siteName: "Apka Fund",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-cookies.jpg", // Ensure this exists in public/
        width: 1200,
        height: 630,
        alt: "Apka Fund Cookie Usage Policy",
      },
    ],
  },
};

export default function CookiePolicyPage() {
  return <CookiePolicyContent />;
}