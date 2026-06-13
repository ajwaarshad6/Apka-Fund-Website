import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Finance Advisory & Capital Raising | Apka Fund",
  description: "Strategic corporate finance solutions including IPO advisory, mergers & acquisitions, and debt restructuring for businesses in Pakistan.",
  keywords: ["corporate finance pakistan", "ipo advisory", "mergers and acquisitions", "capital raising", "business restructuring"],
  openGraph: {
    title: "Corporate Finance Advisory & Capital Raising | Apka Fund",
    description: "Strategic corporate finance solutions including IPO advisory, mergers & acquisitions, and debt restructuring for businesses in Pakistan.",
    url: "https://apkafund.com/services/corporate-finance",
    images: [{ url: "/slider-3.jpg", width: 1200, height: 630, alt: "Corporate executives shaking hands after a successful merger deal" }],
  },
};

const pageContent = {
  id: 3,
  title: "Corporate Finance",
  icon: "FaBuilding", // String
  tagline: "Fueling corporate growth engines.",
  desc: "We assist businesses in raising capital, restructuring, and managing mergers and acquisitions.",
  color: "from-amber-500 to-orange-400",
  heroImage: "/slider-3.jpg",
  imgAltText: "Corporate executives shaking hands after a successful merger deal",
  stats: [{ label: "Deals", value: "100+" }, { label: "Capital", value: "$500M" }, { label: "Sectors", value: "Diverse" }],
  benefits: [
      { title: "Tailored Strategy", desc: "Custom financial roadmaps aligned with your business goals.", icon: "FaChartLine" }, // String
      { title: "Network Access", desc: "Connect with top-tier investors and institutions.", icon: "FaGlobe" }, // String
      { title: "Regulatory Ease", desc: "We handle the SECP and PSX compliance paperwork.", icon: "FaGavel" }, // String
      { title: "End-to-End Support", desc: "From valuation to deal closure, we are with you.", icon: "FaHandshake" } // String
  ],
  features: ["IPO Advisory", "Mergers & Acquisitions", "Debt Restructuring", "Private Equity"],
  process: [
      { step: "01", title: "Consultation", desc: "Understand business needs." },
      { step: "02", title: "Strategy", desc: "Develop financial roadmap." },
      { step: "03", title: "Execution", desc: "Close the deal successfully." }
  ],
  faq: [
      { q: "What sectors do you specialize in?", a: "We have experience across Manufacturing, Tech, and Textiles." },
      { q: "How long does an IPO take?", a: "Typically 6-12 months depending on regulatory approvals." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}