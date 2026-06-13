// src/components/ServicesHubClient.tsx
"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaChartLine, FaSearchDollar, FaBuilding, FaHandshake, FaGavel, 
  FaGlobe, FaLaptopCode, FaHeadset, FaFingerprint, FaUserShield,
  FaArrowRight
} from "react-icons/fa";

// --- ICON MAP (Fixes the "Function cannot be passed" error) ---
const iconMap: Record<string, any> = {
  FaChartLine, FaSearchDollar, FaBuilding, FaHandshake, FaGavel,
  FaGlobe, FaLaptopCode, FaHeadset, FaFingerprint, FaUserShield
};

// --- DATA FOR THE HUB LIST ---
const servicesList = [
  {
    id: 1,
    slug: "equity-trading",
    title: "Equity Trading",
    icon: "FaChartLine", // String!
    short: "Maximize returns in the stock market.",
    desc: "Experience seamless access to the stock market with our state-of-the-art trading platforms.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    id: 2,
    slug: "research",
    title: "Research",
    icon: "FaSearchDollar",
    short: "Data-driven market intelligence.",
    desc: "Our dedicated research wing decodes complex market trends to arm you with knowledge.",
    color: "from-purple-500 to-pink-400",
  },
  {
    id: 3,
    slug: "corporate-finance",
    title: "Corporate Finance",
    icon: "FaBuilding",
    short: "Strategic capital solutions.",
    desc: "We assist businesses in raising capital, restructuring, and managing mergers and acquisitions.",
    color: "from-amber-500 to-orange-400",
  },
  {
    id: 4,
    slug: "advisory",
    title: "Advisory",
    icon: "FaHandshake",
    short: "Tailored investment guidance.",
    desc: "Our advisory team provides personalized wealth management strategies tailored to your specific goals.",
    color: "from-emerald-500 to-green-400",
  },
  {
    id: 5,
    slug: "compliance",
    title: "Compliance",
    icon: "FaGavel",
    short: "Regulatory adherence & safety.",
    desc: "We ensure all your transactions adhere strictly to SECP regulations and global financial standards.",
    color: "from-red-500 to-rose-400",
  },
  {
    id: 6,
    slug: "roshan-digital-account",
    title: "Roshan Digital Account",
    icon: "FaGlobe",
    short: "Connecting Overseas Pakistanis.",
    desc: "A fully digital lifestyle banking solution for Overseas Pakistanis. Invest in PSX remotely.",
    color: "from-teal-500 to-emerald-400",
  },
  {
    id: 7,
    slug: "online-trading",
    title: "Online Trading",
    icon: "FaLaptopCode",
    short: "Trade from anywhere, anytime.",
    desc: "Robust mobile and web apps put the power of the stock exchange in your pocket.",
    color: "from-indigo-500 to-blue-400",
  },
  {
    id: 8,
    slug: "customer-support",
    title: "Customer Support",
    icon: "FaHeadset",
    short: "24/7 Dedicated assistance.",
    desc: "Our support team is available around the clock to resolve technical issues and answer queries.",
    color: "from-violet-500 to-purple-400",
  },
  {
    id: 9,
    slug: "digital-account-opening",
    title: "Digital Account Opening",
    icon: "FaFingerprint",
    short: "Paperless, instant onboarding.",
    desc: "Biometric-enabled digital onboarding allows you to open a full trading account in minutes.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 10,
    slug: "sahulat-account",
    title: "Sahulat Account",
    icon: "FaUserShield",
    short: "Simplified access for everyone.",
    desc: "Designed for beginners with reduced documentation requirements and lower entry barriers.",
    color: "from-yellow-400 to-orange-500",
  }
];

export default function ServicesHubClient() {
  const [activeId, setActiveId] = useState(servicesList[0].id);
  const activeService = servicesList.find((s) => s.id === activeId) || servicesList[0];
  const listRef = useRef<HTMLDivElement>(null);

  // Helper to get the actual icon component
  const getIcon = (name: string) => iconMap[name] || FaChartLine;
  const ActiveIcon = getIcon(activeService.icon);

  return (
    <main className="min-h-screen bg-[#F9FAFB] font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-[#37023F] pb-20 pt-20">
         <div className="absolute inset-0 z-0">
           <Image 
             src="/slider-1.jpg" 
             alt="Financial Services Background" 
             fill 
             className="object-cover opacity-60" 
             priority
           />
           <div className="absolute inset-0 bg-gradient-to-b from-[#37023F]/90 via-[#37023F]/80 to-[#37023F]/95 mix-blend-multiply"></div>
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         </div>
         
         <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-block mb-4 p-2 px-4 rounded-full border border-[#FFC107]/50 bg-[#FFC107]/10 backdrop-blur-md shadow-lg"
            >
              <span className="text-[#FFC107] font-bold text-xs uppercase tracking-[0.2em]">Our Ecosystem</span>
            </motion.div>
            
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl"
            >
              Financial <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC107] to-yellow-200">Excellence</span>
            </motion.h1>
            
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-white/80 leading-relaxed drop-shadow-md"
            >
              A complete suite of services designed to empower your journey from a beginner investor to a market leader.
            </motion.p>
         </div>
         
         <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#F9FAFB] to-transparent z-10"></div>
      </section>

      {/* --- THE COMMAND CENTER --- */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mt-12 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* LEFT COLUMN: LIST */}
          <div className="w-full lg:w-5/12" ref={listRef}>
            <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-2 md:p-4">
              <div className="flex flex-col gap-2">
                {servicesList.map((service) => {
                  const ListIcon = getIcon(service.icon);
                  return (
                    <Link 
                      key={service.id} 
                      href={`/services/${service.slug}`} 
                      className="block w-full"
                    >
                      <div
                        onMouseEnter={() => setActiveId(service.id)}
                        className={`group relative flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 border-2 cursor-pointer ${
                          activeId === service.id 
                            ? "bg-[#37023F] border-[#37023F] shadow-lg scale-[1.02] z-10" 
                            : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-100"
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl transition-colors duration-300 ${
                          activeId === service.id 
                            ? "bg-[#FFC107] text-[#37023F]" 
                            : "bg-gray-100 text-gray-400 group-hover:bg-[#FFC107]/20 group-hover:text-[#37023F]"
                        }`}>
                          <ListIcon />
                        </div>

                        <div>
                          <h3 className={`font-bold text-lg ${activeId === service.id ? "text-white" : "text-gray-800"}`}>
                            {service.title}
                          </h3>
                          <p className={`text-xs ${activeId === service.id ? "text-white/60" : "text-gray-400"}`}>
                            {service.short}
                          </p>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: PREVIEW SCREEN */}
          <div className="w-full lg:w-7/12 relative">
            <div className="lg:sticky lg:top-24 h-auto lg:h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, x: 20, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -20, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="h-full"
                >
                  {/* HOLOGRAPHIC CARD */}
                  <div className="relative h-full bg-[#37023F] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col text-white p-8 md:p-16 border border-[#37023F]">
                    
                    <div className={`absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br ${activeService.color} rounded-full blur-[120px] opacity-30 -translate-y-1/2 translate-x-1/3`}></div>
                    
                    <div className="relative z-10 flex-1 flex flex-col justify-between">
                      
                      <div className="flex justify-between items-start">
                          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-3xl shadow-lg">
                            <ActiveIcon className="text-[#FFC107]" />
                          </div>
                          <span className="font-mono text-6xl font-black text-white/5 select-none">
                            {activeService.id.toString().padStart(2, '0')}
                          </span>
                      </div>

                      <div className="mt-8">
                        <motion.h2 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                          className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
                        >
                          {activeService.title}
                        </motion.h2>
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className="text-lg text-white/80 leading-relaxed max-w-md"
                        >
                          {activeService.desc}
                        </motion.p>
                      </div>

                      <div className="mt-12 pt-8 border-t border-white/10 flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase tracking-widest text-white/40">Status</span>
                          <span className="text-green-400 font-bold text-sm flex items-center gap-2">
                             <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                             Available Now
                          </span>
                        </div>
                        
                        <Link href={`/services/${activeService.slug}`}>
                          <button className="bg-[#FFC107] hover:bg-white text-[#37023F] font-bold py-3 px-8 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2">
                            Explore Service <FaArrowRight size={14} />
                          </button>
                        </Link>
                      </div>

                    </div>

                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
      <section className="max-w-4xl mx-auto px-4 mt-24 text-center">
        <h2 className="text-3xl font-bold text-[#37023F] mb-4">Need a Custom Solution?</h2>
        <p className="text-gray-500 mb-8">
          Not sure which service fits your needs? Our consultants are here to guide you.
        </p>
        <Link href="/contact">
          <button className="text-[#37023F] font-bold border-b-2 border-[#FFC107] hover:bg-[#FFC107] hover:border-transparent hover:px-4 hover:py-2 hover:rounded-lg transition-all duration-300">
            Contact Support Team &rarr;
          </button>
        </Link>
      </section>

    </main>
  );
}