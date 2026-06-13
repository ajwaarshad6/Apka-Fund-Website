import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Best Online Trading App in Pakistan | Mobile Stock Trading",
  description: "Trade stocks on the go with Pakistan best online trading app. Secure, fast, and user-friendly mobile and web platforms for PSX trading.",
  keywords: ["online trading app", "mobile stock trading", "psx app", "buy stocks online", "trading software"],
  openGraph: {
    title: "Best Online Trading App in Pakistan | Mobile Stock Trading",
    description: "Trade stocks on the go with Pakistan best online trading app. Secure, fast, and user-friendly mobile and web platforms for PSX trading.",
    url: "https://apkafund.com/services/online-trading",
    images: [{ url: "/slider-1.jpg", width: 1200, height: 630, alt: "Smartphone displaying a candlestick stock chart application" }],
  },
};

const pageContent = {
  id: 7,
  title: "Online Trading",
  icon: "FaLaptopCode", // String
  tagline: "The market in your pocket.",
  desc: "Robust mobile and web apps put the power of the stock exchange in your pocket.",
  color: "from-indigo-500 to-blue-400",
  heroImage: "/slider-1.jpg",
  imgAltText: "Smartphone displaying a candlestick stock chart application",
  stats: [{ label: "Uptime", value: "99.9%" }, { label: "Platforms", value: "Web/App" }, { label: "Latency", value: "Low" }],
  benefits: [
      { title: "Cross-Platform", desc: "Works on iOS, Android, and Web.", icon: "FaMobileAlt" }, // String
      { title: "Live Charts", desc: "Technical indicators and drawing tools built-in.", icon: "FaChartLine" }, // String
      { title: "Instant Alerts", desc: "Price notifications sent to your device.", icon: "FaClock" }, // String
      { title: "Secure Login", desc: "Biometric and 2FA protection.", icon: "FaFingerprint" } // String
  ],
  features: ["Live Quotes", "One-Click Trade", "Portfolio View", "Watchlists"],
  process: [
      { step: "01", title: "Login", desc: "Secure credentials." },
      { step: "02", title: "Analyze", desc: "View charts and data." },
      { step: "03", title: "Trade", desc: "Buy or sell instantly." }
  ],
  faq: [
      { q: "Is the app free?", a: "Yes, the trading app is free for all account holders." },
      { q: "Does it support stop-loss?", a: "Yes, advanced order types are supported." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}