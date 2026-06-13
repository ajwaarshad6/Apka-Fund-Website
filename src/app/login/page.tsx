import type { Metadata } from "next";
import LoginContent from "@/components/LoginContent"; // Import the client component

// --- SEO METADATA (Server Side) ---
export const metadata: Metadata = {
  title: "Secure Login | Apka Fund Member Portal", // SEO Title
  description: "Access your Apka Fund account securely. Manage your investments, view funding status, and track your financial growth with our encrypted portal.", // Meta Description
  keywords: "Apka Fund login, member portal, secure access, financial dashboard, investment login, account management", // SEO Keywords
  alternates: {
    canonical: "/login", // Slug / Canonical URL
  },
  openGraph: {
    title: "Secure Login | Apka Fund Member Portal", // Focus Key Phrase
    description: "Securely access your Apka Fund dashboard to manage investments and view funding status.",
    url: "https://apkafund.com/login",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg", 
        width: 1200,
        height: 630,
        alt: "Apka Fund Secure Login Portal", // Img Alt Text for Social
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function LoginPage() {
  return <LoginContent />;
}