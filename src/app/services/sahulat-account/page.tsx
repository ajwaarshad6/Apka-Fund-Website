import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sahulat Account | Easy Stock Trading for Beginners",
  description: "Start investing with a Sahulat Account. Low entry barriers, minimal documentation, and simplified access to the Pakistan Stock Exchange.",
  keywords: ["sahulat account", "beginner trading account", "low deposit trading", "easy investment", "simplified trading account"],
  openGraph: {
    title: "Sahulat Account | Easy Stock Trading for Beginners",
    description: "Start investing with a Sahulat Account. Low entry barriers, minimal documentation, and simplified access to the Pakistan Stock Exchange.",
    url: "https://apkafund.com/services/sahulat-account",
    images: [{ url: "/slider-1.jpg", width: 1200, height: 630, alt: "Beginner investor checking stock prices on a tablet" }],
  },
};

const pageContent = {
  id: 10,
  title: "Sahulat Account",
  icon: "FaUserShield", // String
  tagline: "Investing made simple.",
  desc: "Designed for beginners with reduced documentation requirements and lower entry barriers.",
  color: "from-yellow-400 to-orange-500",
  heroImage: "/slider-1.jpg",
  imgAltText: "Beginner investor checking stock prices on a tablet",
  stats: [{ label: "Entry", value: "Low" }, { label: "Docs", value: "Basic" }, { label: "Limit", value: "Capped" }],
  benefits: [
      { title: "Minimal Docs", desc: "Only CNIC is required to start.", icon: "FaFingerprint" }, // String
      { title: "Low Fees", desc: "Discounted commission structure for small traders.", icon: "FaTrophy" }, // String
      { title: "Education", desc: "Free access to beginner trading courses.", icon: "FaLaptopCode" }, // String
      { title: "Safe Limits", desc: "Trading limits to prevent over-exposure.", icon: "FaLock" } // String
  ],
  features: ["Easy Sign-up", "Low Initial Deposit", "Guided Trading", "Secure custody"],
  process: [
      { step: "01", title: "Select", desc: "Choose Sahulat type." },
      { step: "02", title: "Submit", desc: "Minimal docs needed." },
      { step: "03", title: "Trade", desc: "Start small, grow big." }
  ],
  faq: [
      { q: "What is the trading limit?", a: "Sahulat accounts have a purchase limit of PKR 800,000." },
      { q: "Can I upgrade later?", a: "Yes, you can convert to a normal account anytime." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}