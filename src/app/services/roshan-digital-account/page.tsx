import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Roshan Digital Account (RDA) for Overseas Pakistanis",
  description: "Open your Roshan Digital Account (RDA) today. Seamless banking and investment in PSX and Naya Pakistan Certificates for Overseas Pakistanis.",
  keywords: ["roshan digital account", "rda pakistan", "overseas pakistanis investment", "naya pakistan certificates", "psx investment for overseas"],
  openGraph: {
    title: "Roshan Digital Account (RDA) for Overseas Pakistanis",
    description: "Open your Roshan Digital Account (RDA) today. Seamless banking and investment in PSX and Naya Pakistan Certificates for Overseas Pakistanis.",
    url: "https://apkafund.com/services/roshan-digital-account",
    images: [{ url: "/slider-3.jpg", width: 1200, height: 630, alt: "Overseas Pakistani using smartphone to access Roshan Digital Account" }],
  },
};

const pageContent = {
  id: 6,
  title: "Roshan Digital Account",
  icon: "FaGlobe", // String
  tagline: "Your homeland connection.",
  desc: "A fully digital lifestyle banking solution for Overseas Pakistanis. Invest in PSX and government bonds.",
  color: "from-teal-500 to-emerald-400",
  heroImage: "/slider-3.jpg",
  imgAltText: "Overseas Pakistani using smartphone to access Roshan Digital Account",
  stats: [{ label: "Accounts", value: "Growing" }, { label: "Transfers", value: "Instant" }, { label: "Investment", value: "Secure" }],
  benefits: [
      { title: "Remote Access", desc: "Manage everything from abroad without visiting a branch.", icon: "FaGlobe" }, // String
      { title: "Tax Benefits", desc: "Simplified tax regime for RDA investors.", icon: "FaGavel" }, // String
      { title: "Full Repatriation", desc: "Send your funds back abroad anytime without hassle.", icon: "FaHandshake" }, // String
      { title: "Multiple Currencies", desc: "Invest in PKR, USD, GBP, or EUR.", icon: "FaSearchDollar" } // String
  ],
  features: ["Digital Opening", "Stock Market Access", "Naya Pakistan Certificates", "Bill Payments"],
  process: [
      { step: "01", title: "Apply", desc: "Online application." },
      { step: "02", title: "Verify", desc: "Remote verification." },
      { step: "03", title: "Invest", desc: "Start investing in Pakistan." }
  ],
  faq: [
      { q: "Who is eligible?", a: "Non-Resident Pakistanis (NRPs) and Resident Pakistanis with declared assets abroad." },
      { q: "Can I buy property?", a: "Yes, RDA allows investment in real estate." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}