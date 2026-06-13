import ServiceDetailClient from "@/components/ServiceDetailClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "24/7 Dedicated Financial Customer Support | Apka Fund",
  description: "Get round-the-clock support for your trading and investment queries. Our dedicated team is here to assist you via phone, email, and live chat.",
  keywords: ["trading support", "customer service", "financial helpdesk", "24/7 support", "contact apka fund"],
  openGraph: {
    title: "24/7 Dedicated Financial Customer Support | Apka Fund",
    description: "Get round-the-clock support for your trading and investment queries. Our dedicated team is here to assist you via phone, email, and live chat.",
    url: "https://apkafund.com/services/customer-support",
    images: [{ url: "/slider-2.jpg", width: 1200, height: 630, alt: "Customer support agent with headset helping a client" }],
  },
};

const pageContent = {
  id: 8,
  title: "Customer Support",
  icon: "FaHeadset", // String
  tagline: "Here for you, always.",
  desc: "Our support team is available around the clock to resolve technical issues and answer queries.",
  color: "from-violet-500 to-purple-400",
  heroImage: "/slider-2.jpg",
  imgAltText: "Customer support agent with headset helping a client",
  stats: [{ label: "Response", value: "<2min" }, { label: "Availability", value: "24/7" }, { label: "Channels", value: "Multi" }],
  benefits: [
      { title: "Human Support", desc: "Talk to real people, not just bots.", icon: "FaHeadset" }, // String
      { title: "Multi-Channel", desc: "Phone, Email, Chat, and WhatsApp.", icon: "FaMobileAlt" }, // String
      { title: "Expert Desk", desc: "Trading desk support for critical orders.", icon: "FaChartLine" }, // String
      { title: "Feedback Loop", desc: "We constantly improve based on your suggestions.", icon: "FaHandshake" } // String
  ],
  features: ["Live Chat", "Phone Support", "Email Ticketing", "Remote Assistance"],
  process: [
      { step: "01", title: "Contact", desc: "Reach out via any channel." },
      { step: "02", title: "Resolve", desc: "Expert assistance provided." },
      { step: "03", title: "Feedback", desc: "Rate your experience." }
  ],
  faq: [
      { q: "Do you have a call center?", a: "Yes, available during market hours and beyond." },
      { q: "How do I file a complaint?", a: "You can email our dedicated grievance officer." }
  ]
};

export default function Page() {
  return <ServiceDetailClient service={pageContent} />;
}