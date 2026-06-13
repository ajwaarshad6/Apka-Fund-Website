import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Investment Advisory & Wealth Management | Apka Fund",
  description: "Personalized investment advisory services. We build custom portfolios and provide wealth management strategies tailored to your financial goals.",
  keywords: ["investment advisory", "wealth management", "portfolio management", "financial planning", "asset management"],
  openGraph: {
    title: "Investment Advisory & Wealth Management | Apka Fund",
    description: "Personalized investment advisory services. We build custom portfolios and provide wealth management strategies tailored to your financial goals.",
    url: "https://apkafund.com/services/advisory",
    images: [{ url: "/slider-1.jpg", width: 1200, height: 630, alt: "Financial advisor discussing portfolio options with a client" }],
  },
};

const pageContent = {
  id: 4,
  title: "Advisory",
  icon: "FaHandshake", // String
  tagline: "Your personal wealth architect.",
  desc: "Our advisory team provides personalized wealth management strategies tailored to your specific goals.",
  color: "from-emerald-500 to-green-400",
  heroImage: "/slider-1.jpg",
  imgAltText: "Financial advisor discussing portfolio options with a client",
  stats: [{ label: "Clients", value: "2000+" }, { label: "AUM", value: "High" }, { label: "Satisfaction", value: "99%" }],
  benefits: [
      { title: "Personalized Plans", desc: "Portfolios built around your risk appetite.", icon: "FaUserShield" }, // String
      { title: "Regular Rebalancing", desc: "We adjust your portfolio as the market changes.", icon: "FaChartLine" }, // String
      { title: "Tax Efficiency", desc: "Strategies to minimize your tax liability legally.", icon: "FaGavel" }, // String
      { title: "Dedicated Manager", desc: "A single point of contact for all your needs.", icon: "FaHeadset" } // String
  ],
  features: ["Portfolio Management", "Risk Assessment", "Retirement Planning", "Tax Efficiency"],
  process: [
      { step: "01", title: "Profile", desc: "Assess risk appetite." },
      { step: "02", title: "Plan", desc: "Create custom portfolio." },
      { step: "03", title: "Manage", desc: "Regular rebalancing." }
  ],
  faq: [
      { q: "What is the minimum investment?", a: "Advisory services typically start from PKR 1 Million." },
      { q: "Can I withdraw funds anytime?", a: "Yes, liquidity is a key part of our strategy." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}