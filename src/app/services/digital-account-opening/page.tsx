import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Instant Digital Account Opening | Trade Stocks in Minutes",
  description: "Open your stock trading account digitally in minutes. Paperless onboarding with biometric verification and instant access to the PSX.",
  keywords: ["digital account opening", "open trading account online", "paperless account", "instant psx access", "biometric verification"],
  openGraph: {
    title: "Instant Digital Account Opening | Trade Stocks in Minutes",
    description: "Open your stock trading account digitally in minutes. Paperless onboarding with biometric verification and instant access to the PSX.",
    url: "https://apkafund.com/services/digital-account-opening",
    images: [{ url: "/slider-3.jpg", width: 1200, height: 630, alt: "Fingerprint scan on a digital screen for secure account opening" }],
  },
};

const pageContent = {
  id: 9,
  title: "Digital Account Opening",
  icon: "FaFingerprint", // String
  tagline: "Seamless start to trading.",
  desc: "Biometric-enabled digital onboarding allows you to open a full trading account in minutes.",
  color: "from-cyan-500 to-blue-500",
  heroImage: "/slider-3.jpg",
  imgAltText: "Fingerprint scan on a digital screen for secure account opening",
  stats: [{ label: "Time", value: "5 Mins" }, { label: "Paperwork", value: "Zero" }, { label: "Approval", value: "Fast" }],
  benefits: [
      { title: "Zero Visits", desc: "No need to visit a branch physically.", icon: "FaGlobe" }, // String
      { title: "E-Signatures", desc: "Sign documents digitally.", icon: "FaLaptopCode" }, // String
      { title: "Instant KYC", desc: "Automated checks against NADRA database.", icon: "FaUserShield" }, // String
      { title: "Welcome Bonus", desc: "Get access to premium research for 1 month.", icon: "FaTrophy" } // String
  ],
  features: ["Biometric Verify", "Document Upload", "E-Signatures", "Instant Activation"],
  process: [
      { step: "01", title: "Details", desc: "Fill basic info." },
      { step: "02", title: "Upload", desc: "CNIC and proof of income." },
      { step: "03", title: "Active", desc: "Account ready to use." }
  ],
  faq: [
      { q: "What documents do I need?", a: "CNIC, Proof of Income, and Bank Account details." },
      { q: "Is video verification required?", a: "Yes, a short live video call is part of the process." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}