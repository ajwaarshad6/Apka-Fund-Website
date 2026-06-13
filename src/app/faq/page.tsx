import type { Metadata } from "next";
import FaqContent from "@/components/FaqContent";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "FAQs | Apka Fund - Frequently Asked Questions",
  description: "Find answers to common questions about Apka Fund. Learn about our funding process, eligibility, security measures, and how to get started.",
  keywords: "Apka Fund FAQ, funding help, financial support questions, loan eligibility Pakistan, how to apply, secure funding, investment queries",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "FAQs | Apka Fund - Frequently Asked Questions",
    description: "Got questions? We have answers. Explore our comprehensive FAQs to understand how Apka Fund empowers your financial future.",
    url: "https://apkafund.com/faq",
    siteName: "Apka Fund",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-faq.jpg", // Ensure this exists in public/
        width: 1200,
        height: 630,
        alt: "Apka Fund Frequently Asked Questions",
      },
    ],
  },
};

export default function FaqPage() {
  return <FaqContent />;
}