import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

// Note: No React Icon imports here anymore!

// SEO METADATA
export const metadata: Metadata = {
  title: "Equity Trading Services in Pakistan | PSX Stock Market Access",
  description: "Experience seamless equity trading in Pakistan with Apka Fund. Get direct PSX market access, real-time data, and low-latency execution for maximum returns.",
  keywords: ["equity trading pakistan", "psx trading", "stock market pakistan", "online trading account", "share market investment"],
  openGraph: {
    title: "Equity Trading Services in Pakistan | PSX Stock Market Access",
    description: "Experience seamless equity trading in Pakistan with Apka Fund. Get direct PSX market access, real-time data, and low-latency execution for maximum returns.",
    url: "https://apkafund.com/services/equity-trading",
    images: [{ url: "/slider-1.jpg", width: 1200, height: 630, alt: "Graph showing equity trading trends on mobile screen" }],
  },
};

// PAGE CONTENT
const pageContent = {
  id: 1,
  title: "Equity Trading",
  icon: "FaChartLine", // STRING
  tagline: "Precision execution for the modern investor.",
  desc: "Experience seamless access to the stock market with our state-of-the-art trading platforms. We provide real-time data analysis, low-latency execution, and expert insights to help you build a robust equity portfolio.",
  color: "from-blue-500 to-cyan-400",
  heroImage: "/slider-1.jpg",
  imgAltText: "Graph showing equity trading trends on mobile screen",
  stats: [
    { label: "Market Access", value: "PSX" },
    { label: "Execution Speed", value: "<50ms" },
    { label: "Active Traders", value: "50k+" }
  ],
  benefits: [
    { title: "Direct Market Access", desc: "Trade directly on the exchange without dealer intervention for maximum speed and transparency.", icon: "FaLaptopCode" }, // STRING
    { title: "Institutional Grade Research", desc: "Get the same reports and data analysis that the big banks use to make decisions.", icon: "FaSearchDollar" }, // STRING
    { title: "Bank-Level Security", desc: "Your funds and shares are protected by 256-bit encryption and custodial segregation.", icon: "FaLock" }, // STRING
    { title: "Mobile & Web Sync", desc: "Start a trade on your laptop and close it on your phone. Seamless synchronization.", icon: "FaMobileAlt" } // STRING
  ],
  features: [
    "Real-time Market Data Stream",
    "Advanced Charting Tools",
    "Limit, Market & Stop-Loss Orders",
    "Margin Trading Facilities"
  ],
  process: [
    { step: "01", title: "Open Account", desc: "Digital onboarding in 5 minutes via our secure portal." },
    { step: "02", title: "Fund Wallet", desc: "Instant transfer via any banking app in Pakistan." },
    { step: "03", title: "Start Trading", desc: "Execute trades instantly on our web or mobile terminal." }
  ],
  faq: [
    { q: "What is the minimum amount to start?", a: "You can start trading with as little as PKR 5,000. We believe in making the market accessible to everyone." },
    { q: "Are there any hidden fees?", a: "No. We charge a standard commission per trade as regulated by the PSX. There are no monthly platform fees." },
    { q: "Is my money safe?", a: "Absolutely. Your shares are held in CDC (Central Depository Company) under your name, and funds are in segregated bank accounts." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}