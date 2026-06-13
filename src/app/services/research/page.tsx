import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

// Note: No React Icon imports here anymore!

// SEO METADATA
export const metadata: Metadata = {
  title: "Financial Market Research & Stock Analysis | Apka Fund",
  description: "Get expert financial market research and daily stock analysis. Our deep-dive reports on PSX sectors help you make informed investment decisions.",
  keywords: ["stock market research", "financial analysis", "psx reports", "investment insights", "market trends pakistan"],
  openGraph: {
    title: "Financial Market Research & Stock Analysis | Apka Fund",
    description: "Get expert financial market research and daily stock analysis. Our deep-dive reports on PSX sectors help you make informed investment decisions.",
    url: "https://apkafund.com/services/research",
    images: [{ url: "/slider-2.jpg", width: 1200, height: 630, alt: "Financial analyst reviewing stock market data on multiple screens" }],
  },
};

// PAGE CONTENT
const pageContent = {
  id: 2,
  title: "Research",
  icon: "FaSearchDollar", // PASSED AS STRING
  tagline: "Intelligence that drives profitability.",
  desc: "Our dedicated research wing decodes complex market trends. From daily market pulses to in-depth sector analysis, we arm you with knowledge.",
  color: "from-purple-500 to-pink-400",
  heroImage: "/slider-2.jpg",
  imgAltText: "Financial analyst reviewing stock market data on multiple screens",
  stats: [{ label: "Reports", value: "Daily" }, { label: "Analysts", value: "Top Tier" }, { label: "Accuracy", value: "94%" }],
  benefits: [
    { title: "Deep Dive Analysis", desc: "We go beyond the headlines to understand the why behind market moves.", icon: "FaSearchDollar" }, // STRING
    { title: "Sector Coverage", desc: "Comprehensive reports on Cement, Oil & Gas, Tech, and more.", icon: "FaChartLine" }, // STRING
    { title: "Timely Alerts", desc: "Get notifications before the market reacts, not after.", icon: "FaClock" }, // STRING
    { title: "Expert Access", desc: "Direct access to analyst calls and webinars for premium members.", icon: "FaHeadset" } // STRING
  ],
  features: ["Daily Morning Briefings", "Sector-wise Analysis", "Technical Reports", "Economic Forecasting"],
  process: [
      { step: "01", title: "Subscribe", desc: "Choose your research tier." },
      { step: "02", title: "Receive Alerts", desc: "Get notifications on WhatsApp/Email." },
      { step: "03", title: "Act", desc: "Make informed investment decisions." }
  ],
  faq: [
      { q: "Can I request specific stock analysis?", a: "Yes, premium members can request detailed reports on specific tickers." },
      { q: "How is the research delivered?", a: "Via Email, WhatsApp, and directly inside your trading dashboard." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}