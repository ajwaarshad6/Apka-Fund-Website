// src/app/associated-companies/page.tsx

import AssociatedCompaniesClient from "@/components/AssociatedCompaniesClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Associated Companies & Strategic Partners | Apka Fund",
  description: "Explore the network of associated companies and strategic partners working with Apka Fund. From PSX and SECP to global fintech leaders.",
  keywords: ["apka fund partners", "associated companies", "financial partners pakistan", "corporate alliance", "psx partners", "secp compliance"],
  openGraph: {
    title: "Associated Companies & Strategic Partners | Apka Fund",
    description: "Discover our network of trusted financial partners and associated companies driving growth in Pakistan.",
    url: "https://apkafund.com/associated-companies",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-2.jpg", // Ensure this image exists in public folder
        width: 1200,
        height: 630,
        alt: "Apka Fund Corporate Network",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function AssociatedCompaniesPage() {
  return <AssociatedCompaniesClient />;
}