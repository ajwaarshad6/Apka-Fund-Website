import type { Metadata } from "next";
import ForgotPasswordContent from "@/components/ForgotPasswordContent"; // Import the client component

// --- SEO METADATA (Server Side) ---
export const metadata: Metadata = {
  title: "Recover Account | Apka Fund Security", // SEO Title
  description: "Initiate secure password recovery protocol for your Apka Fund account. Reset your credentials safely.", // Meta Description
  keywords: "forgot password, account recovery, password reset, secure login, apka fund support, lost credentials", // SEO Keywords
  alternates: {
    canonical: "/forgot-password", // Slug / Canonical URL
  },
  openGraph: {
    title: "Recover Account | Apka Fund Security", // Focus Key Phrase
    description: "Lost access? Initiate our secure recovery protocol to restore your account access.",
    url: "https://apkafund.com/forgot-password",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg", 
        width: 1200,
        height: 630,
        alt: "Apka Fund Secure Account Recovery", // Img Alt Text for Social
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordContent />;
}