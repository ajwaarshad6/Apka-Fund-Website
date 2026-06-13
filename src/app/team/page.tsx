import TeamShowcase from "@/components/TeamShowcase";
import { Metadata } from "next";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Meet Our Team | Apka Fund - The Architects of Your Wealth",
  description: "Meet the expert minds behind Apka Fund. From seasoned traders to compliance officers, our team is dedicated to secure, transparent, and strategic financial growth.",
  keywords: ["Apka Fund executives", "financial analysts", "stock market traders", "wealth management team", "secure investment platform staff", "Ali Raza CEO", "Investment experts Pakistan"],
  openGraph: {
    title: "Meet Our Team | Apka Fund",
    description: "The expert minds behind Apka Fund. Dedicated to secure, transparent, and strategic financial growth.",
    images: [
      {
        url: "/slider-2.jpg", // Uses the team background image
        width: 1200,
        height: 630,
        alt: "Apka Fund Team working in the office",
      },
    ],
  },
};

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      <TeamShowcase />
    </main>
  );
}