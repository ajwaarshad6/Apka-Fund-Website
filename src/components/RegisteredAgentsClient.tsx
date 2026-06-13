// src/components/RegisteredAgentsClient.tsx
"use client";

import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  FaUserTie, FaMapMarkerAlt, FaPhone, FaCheckCircle, 
  FaSearch, FaEnvelope, FaIdCard 
} from "react-icons/fa";

// --- AGENTS DATA WITH SEO FIELDS ---
const agents = [
  {
    id: 1,
    name: "Ahmed Raza",
    location: "Karachi, Clifton",
    license: "REG-2024-KHI-01",
    status: "Verified",
    phone: "+92 300 1234567",
    email: "ahmed.raza@apkafund.com",
    // SEO Fields
    slug: "ahmed-raza-broker-karachi",
    seoTitle: "Ahmed Raza - Verified Investment Agent in Clifton Karachi",
    metaDescription: "Contact Ahmed Raza, a certified Apka Fund agent in Clifton. Expert in equity trading and portfolio management.",
    focusKeyPhrase: "Ahmed Raza Karachi",
    seoKeyPhrase: "Investment Agent Clifton",
    imgAltText: "Portrait of Ahmed Raza, financial advisor",
    seoKeywords: ["ahmed raza", "broker clifton", "karachi investment agent"]
  },
  {
    id: 2,
    name: "Fatima Khan",
    location: "Lahore, DHA Phase 5",
    license: "REG-2024-LHR-09",
    status: "Verified",
    phone: "+92 321 9876543",
    email: "fatima.khan@apkafund.com",
    // SEO Fields
    slug: "fatima-khan-advisor-lahore",
    seoTitle: "Fatima Khan - Financial Advisor DHA Lahore | Apka Fund",
    metaDescription: "Fatima Khan offers expert financial advice in DHA Lahore. Verified registered agent for Apka Fund.",
    focusKeyPhrase: "Fatima Khan Lahore",
    seoKeyPhrase: "Financial Advisor DHA",
    imgAltText: "Fatima Khan, registered investment advisor in Lahore",
    seoKeywords: ["fatima khan", "dha lahore broker", "female investment advisor"]
  },
  {
    id: 3,
    name: "Usman Tariq",
    location: "Islamabad, Blue Area",
    license: "REG-2024-ISL-44",
    status: "Verified",
    phone: "+92 333 5551212",
    email: "usman.tariq@apkafund.com",
    // SEO Fields
    slug: "usman-tariq-broker-islamabad",
    seoTitle: "Usman Tariq - Stock Broker Blue Area Islamabad",
    metaDescription: "Verified stock broker Usman Tariq located in Blue Area, Islamabad. Get secure access to PSX trading.",
    focusKeyPhrase: "Usman Tariq Islamabad",
    seoKeyPhrase: "Stock Broker Blue Area",
    imgAltText: "Usman Tariq, certified stock broker",
    seoKeywords: ["usman tariq", "islamabad stock broker", "blue area investment"]
  },
  {
    id: 4,
    name: "Zainab Ali",
    location: "Faisalabad, Civil Lines",
    license: "REG-2024-FSD-12",
    status: "Verified",
    phone: "+92 301 7778899",
    email: "zainab.ali@apkafund.com",
    // SEO Fields
    slug: "zainab-ali-agent-faisalabad",
    seoTitle: "Zainab Ali - Investment Consultant Faisalabad",
    metaDescription: "Consult Zainab Ali in Civil Lines, Faisalabad for all your Apka Fund investment needs.",
    focusKeyPhrase: "Zainab Ali Faisalabad",
    seoKeyPhrase: "Investment Consultant Faisalabad",
    imgAltText: "Zainab Ali, financial consultant",
    seoKeywords: ["zainab ali", "faisalabad broker", "civil lines agent"]
  },
  {
    id: 5,
    name: "Bilal Sheikh",
    location: "Multan, Cantt",
    license: "REG-2024-MUL-03",
    status: "Verified",
    phone: "+92 345 6667788",
    email: "bilal.sheikh@apkafund.com",
    // SEO Fields
    slug: "bilal-sheikh-broker-multan",
    seoTitle: "Bilal Sheikh - Registered Agent Multan Cantt",
    metaDescription: "Bilal Sheikh provides trusted investment services in Multan Cantt. Verified Apka Fund partner.",
    focusKeyPhrase: "Bilal Sheikh Multan",
    seoKeyPhrase: "Multan Cantt Broker",
    imgAltText: "Bilal Sheikh, investment partner",
    seoKeywords: ["bilal sheikh", "multan investment", "cantt broker"]
  },
  {
    id: 6,
    name: "Ayesha Malik",
    location: "Rawalpindi, Bahria Town",
    license: "REG-2024-RWP-21",
    status: "Verified",
    phone: "+92 312 4443322",
    email: "ayesha.malik@apkafund.com",
    // SEO Fields
    slug: "ayesha-malik-advisor-rawalpindi",
    seoTitle: "Ayesha Malik - Wealth Manager Bahria Town Rawalpindi",
    metaDescription: "Expert wealth management with Ayesha Malik in Bahria Town, Rawalpindi. Secure your financial future.",
    focusKeyPhrase: "Ayesha Malik Rawalpindi",
    seoKeyPhrase: "Wealth Manager Bahria Town",
    imgAltText: "Ayesha Malik, wealth manager",
    seoKeywords: ["ayesha malik", "bahria town advisor", "rawalpindi agent"]
  }
];

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0, 
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function RegisteredAgentsClient() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredAgents = agents.filter((agent) => 
    agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative bg-[#37023F] py-24 px-6 overflow-hidden min-h-[50vh] flex items-center">
        <div className="absolute inset-0 z-0">
           <Image 
             src="/slider-3.jpg" 
             alt="Registered Agents Background" 
             fill 
             className="object-cover opacity-40" 
             priority
           />
           <div className="absolute inset-0 bg-[#37023F]/80 mix-blend-multiply"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block mb-4 p-2 px-4 rounded-full border border-[#FFC107]/30 bg-[#FFC107]/10 backdrop-blur-sm"
          >
             <span className="text-[#FFC107] font-bold text-xs uppercase tracking-[0.2em]">Verified Partners</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-lg"
          >
            Registered <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC107] to-yellow-200">Agents</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed drop-shadow-md mb-8"
          >
            Connect with our authorized representatives across Pakistan. Our registered agents are trained to guide you through your investment journey.
          </motion.p>

          {/* SEARCH BAR */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-md mx-auto relative group"
          >
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city or name..." 
              className="w-full py-4 px-6 pl-12 rounded-full border border-white/20 bg-white/10 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-[#FFC107] focus:bg-white/20 shadow-lg backdrop-blur-md transition-all"
            />
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70" />
          </motion.div>
        </div>
      </section>

      {/* --- AGENTS GRID --- */}
      <section className="max-w-7xl mx-auto px-6 mt-20 relative z-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          layout
        >
           {filteredAgents.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               <AnimatePresence>
                 {filteredAgents.map((agent) => (
                    <motion.div
                      layout
                      key={agent.id}
                      variants={cardVariants}
                      initial="hidden" 
                      animate="visible"
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ y: -10 }}
                      className="bg-white rounded-3xl p-0 shadow-lg border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all duration-300"
                    >
                      {/* Card Header */}
                      <div className="bg-gray-50 p-6 border-b border-gray-100 flex justify-between items-start">
                        <div className="w-14 h-14 rounded-full bg-[#37023F]/10 flex items-center justify-center text-[#37023F] text-2xl">
                            <FaUserTie />
                        </div>
                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                          <FaCheckCircle size={10} /> {agent.status}
                        </span>
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-[#37023F] mb-1">{agent.name}</h3>
                        <p className="text-sm text-gray-500 flex items-center gap-2 mb-4">
                          <FaMapMarkerAlt className="text-[#FFC107]" /> {agent.location}
                        </p>

                        <div className="space-y-3">
                          <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                              <FaIdCard className="text-gray-400" />
                              <span className="font-mono text-xs">{agent.license}</span>
                          </div>
                          <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                              <FaPhone className="text-gray-400" />
                              <span>{agent.phone}</span>
                          </div>
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-gray-100">
                            {/* Direct Link with Tap Animation */}
                            <Link href="/contact" className="block w-full" style={{ WebkitTapHighlightColor: "transparent" }}>
                              <motion.div 
                                initial={{ backgroundColor: "#ffffff", color: "#37023F" }}
                                whileHover={{ backgroundColor: "#37023F", color: "#ffffff" }}
                                whileTap={{ scale: 0.96, backgroundColor: "#37023F", color: "#ffffff" }}
                                transition={{ duration: 0.1 }}
                                className="w-full py-3 rounded-xl border border-[#37023F] font-bold flex items-center justify-center gap-2 cursor-pointer select-none"
                              >
                                <FaEnvelope /> Contact Agent
                              </motion.div>
                            </Link>
                        </div>
                      </div>
                    </motion.div>
                 ))}
               </AnimatePresence>
             </div>
           ) : (
             <div className="text-center py-20">
               <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                 <FaSearch size={30} />
               </div>
               <h3 className="text-2xl font-bold text-gray-400">No agents found</h3>
               <p className="text-gray-400 mt-2">Try searching for a different name or city.</p>
             </div>
           )}
        </motion.div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="max-w-4xl mx-auto px-6 mt-24 text-center">
         <div className="bg-[#FFC107] rounded-[2.5rem] p-10 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-[#37023F] mb-4">Become a Registered Agent</h2>
              <p className="text-[#37023F]/80 text-lg mb-8 max-w-lg mx-auto">
                Join our growing network of financial professionals. Earn competitive commissions and help others achieve financial freedom.
              </p>
              <Link href="/register">
                <button className="bg-[#37023F] text-white font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform shadow-lg">
                  Apply for Registration
                </button>
              </Link>
            </div>
            <div className="absolute top-0 right-0 opacity-10">
               <FaUserTie size={300} />
            </div>
         </div>
      </section>

    </main>
  );
}