import type { Metadata } from "next";
import ContactContent from "@/components/ContactContent"; // Import the client component

// --- SEO METADATA (Server Side) ---
export const metadata: Metadata = {
  title: "Contact Apka Fund | Get in Touch for Secure Funding", // SEO Title
  description: "Reach out to Apka Fund for direct funding inquiries, support, or partnership opportunities. Our team is available 24/7 to assist with your financial growth.", // Meta Description
  keywords: "contact apka fund, financial support, funding inquiry, customer service, lahore office, investment queries, business funding help", // SEO Keywords
  alternates: {
    canonical: "/contact", // Slug / Canonical URL
  },
  openGraph: {
    title: "Contact Apka Fund | 24/7 Financial Support", // Focus Key Phrase
    description: "Need help or have questions about funding? Contact Apka Fund today for immediate assistance and strategic guidance.",
    url: "https://apkafund.com/contact",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg", 
        width: 1200,
        height: 630,
        alt: "Contact Apka Fund Customer Support Team", // Img Alt Text for Social
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}