import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Compliance & Risk Management Services",
  description: "Ensure regulatory adherence with our financial compliance services. We handle KYC/AML checks, SECP reporting, and transaction monitoring.",
  keywords: ["financial compliance", "risk management", "aml checks", "secp regulations", "kyc verification"],
  openGraph: {
    title: "Financial Compliance & Risk Management Services",
    description: "Ensure regulatory adherence with our financial compliance services. We handle KYC/AML checks, SECP reporting, and transaction monitoring.",
    url: "https://apkafund.com/services/compliance",
    images: [{ url: "/slider-2.jpg", width: 1200, height: 630, alt: "Compliance officer reviewing legal documents and regulations" }],
  },
};

const pageContent = {
  id: 5,
  title: "Compliance",
  icon: "FaGavel", // String
  tagline: "Safety and integrity first.",
  desc: "We ensure all your transactions adhere strictly to SECP regulations and global financial standards.",
  color: "from-red-500 to-rose-400",
  heroImage: "/slider-2.jpg",
  imgAltText: "Compliance officer reviewing legal documents and regulations",
  stats: [{ label: "Standards", value: "Global" }, { label: "Audits", value: "Regular" }, { label: "Security", value: "100%" }],
  benefits: [
      { title: "Risk Mitigation", desc: "Prevent legal issues before they arise.", icon: "FaUserShield" }, // String
      { title: "Global Standards", desc: "Adherence to FATF and international guidelines.", icon: "FaGlobe" }, // String
      { title: "Data Privacy", desc: "Strict protocols to protect client information.", icon: "FaLock" }, // String
      { title: "Audit Ready", desc: "Clean records that are always ready for inspection.", icon: "FaSearchDollar" } // String
  ],
  features: ["KYC/AML Checks", "SECP Reporting", "Transaction Monitoring", "Data Privacy"],
  process: [
      { step: "01", title: "Verify", desc: "Thorough documentation check." },
      { step: "02", title: "Monitor", desc: "Ongoing transaction oversight." },
      { step: "03", title: "Report", desc: "Timely regulatory filings." }
  ],
  faq: [
      { q: "Why do you need so many documents?", a: "To comply with KYC (Know Your Customer) regulations for your safety." },
      { q: "Is my data shared?", a: "No, unless required by law enforcement or regulatory bodies." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}