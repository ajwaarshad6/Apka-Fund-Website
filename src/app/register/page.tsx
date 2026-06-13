import type { Metadata } from "next";
import RegisterContent from "@/components/RegisterContent"; // Import the client component

// --- SEO METADATA (Server Side) ---
export const metadata: Metadata = {
  title: "Register Account | Apka Fund Member Portal", // SEO Title
  description: "Create your secure Apka Fund identity. Access exclusive funding pools, manage investments, and unlock financial growth with our secure registration.", // Meta Description
  keywords: "register apka fund, create account, financial funding, investment portal, secure sign up, fintech pakistan, business loans", // SEO Keywords
  alternates: {
    canonical: "/register", // Slug / Canonical URL
  },
  openGraph: {
    title: "Register Account | Apka Fund Member Portal", // Focus Key Phrase
    description: "Join Apka Fund today. Create your account to access secure funding and investment opportunities.",
    url: "https://apkafund.com/register",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg", 
        width: 1200,
        height: 630,
        alt: "Apka Fund Secure Account Registration", // Img Alt Text
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RegisterPage() {
  return <RegisterContent />;
}