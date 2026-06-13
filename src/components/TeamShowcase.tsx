"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaLinkedinIn, FaEnvelope, FaChartLine, FaCode, FaGavel, FaUserTie, FaHandPointUp } from "react-icons/fa";

// --- TEAM DATA ---
const teamMembers = [
  {
    id: 1,
    name: "Ali Raza",
    role: "Chief Executive Officer",
    dept: "Executive",
    image: "/slider-1.jpg", 
    skills: ["Strategy", "Leadership", "Global Markets"],
    bio: "Visionary leader with 15+ years in fintech and equity markets.",
    icon: FaUserTie
  },
  {
    id: 2,
    name: "Sarah Ahmed",
    role: "Head of Equities",
    dept: "Trading",
    image: "/slider-2.jpg",
    skills: ["Portfolio Mgmt", "Risk Analysis", "Derivatives"],
    bio: "Top-performing trader known for navigating high-volatility markets.",
    icon: FaChartLine
  },
  {
    id: 3,
    name: "Bilal Khan",
    role: "Chief Technology Officer",
    dept: "Tech",
    image: "/slider-3.jpg",
    skills: ["Blockchain", "Cybersecurity", "AI Trading"],
    bio: "Building the secure, low-latency infrastructure that powers Apka Fund.",
    icon: FaCode
  },
  {
    id: 4,
    name: "Zainab Malik",
    role: "Head of Compliance",
    dept: "Operations",
    image: "/slider-1.jpg",
    skills: ["SECP Laws", "Auditing", "Corporate Governance"],
    bio: "Ensuring integrity and transparency in every transaction.",
    icon: FaGavel
  },
  {
    id: 5,
    name: "Omer Farooq",
    role: "Senior Analyst",
    dept: "Research",
    image: "/slider-2.jpg",
    skills: ["Data Science", "Market Forecasting", "Valuation"],
    bio: "The brain behind our daily market pulses and sector reports.",
    icon: FaChartLine
  },
  {
    id: 6,
    name: "Hina Javid",
    role: "Director of Operations",
    dept: "Operations",
    image: "/slider-3.jpg",
    skills: ["Process Optimization", "HR", "Client Relations"],
    bio: "Keeping the Apka Fund engine running smoothly 24/7.",
    icon: FaUserTie
  }
];

const departments = ["All", "Executive", "Trading", "Tech", "Operations", "Research"];

export default function TeamShowcase() {
  const [filter, setFilter] = useState("All");
  const filteredTeam = filter === "All" ? teamMembers : teamMembers.filter(m => m.dept === filter);

  // NEW: State to track which card is "open" on mobile
  const [activeCard, setActiveCard] = useState<number | null>(null);

  // Handler for mobile tap
  const handleCardClick = (id: number) => {
    // If clicking the same card, close it. If clicking a new one, open it.
    setActiveCard(activeCard === id ? null : id);
  };

  return (
    <>
      {/* --- HERO SECTION --- */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[#37023F]">
        
        <div className="absolute inset-0">
          <Image 
            src="/slider-2.jpg" 
            alt="Apka Fund trading team working in the office"
            fill
            className="object-cover opacity-20" 
          />
          <div className="absolute inset-0 bg-[#37023F]/80 mix-blend-multiply"></div> 
        </div>

        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_2px,transparent_2px)] bg-[length:30px_30px] pointer-events-none"></div>
        
        <div className="relative z-10 text-center max-w-3xl px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-block bg-[#FFC107] text-[#37023F] font-bold px-4 py-1 rounded-full text-xs uppercase tracking-widest mb-6"
          >
            The Architects
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-7xl font-bold text-white mb-6"
          >
            Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC107] to-yellow-200">Minds</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/70 text-lg md:text-xl leading-relaxed"
          >
            Behind every successful trade is a team of experts dedicated to your financial growth.
          </motion.p>
        </div>
      </section>

      {/* --- FILTER TABS --- */}
      <section className="sticky top-20 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          {/* UPDATED: flex-wrap ensures it breaks into multiple lines on mobile */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setFilter(dept)}
                className={`px-4 py-2 md:px-6 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${
                  filter === dept 
                    ? "bg-[#37023F] text-white shadow-lg scale-105" 
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-[#37023F]"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* --- TEAM GRID --- */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 overflow-hidden">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          <AnimatePresence>
            {filteredTeam.map((member) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={member.id}
                className="group relative h-[500px] perspective-1000 cursor-pointer"
                onClick={() => handleCardClick(member.id)} // Mobile Tap Handler
              >
                {/* CARD CONTAINER */}
                <div className="w-full h-full relative preserve-3d transition-transform duration-700">
                  
                  {/* --- FRONT OF CARD (Visual) --- */}
                  <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-xl bg-white group-hover:shadow-2xl transition-shadow duration-300">
                    
                    {/* Image Area */}
                    <div className="h-[65%] relative overflow-hidden">
                      <Image 
                        src={member.image} 
                        alt={`Portrait of ${member.name}, ${member.role} at Apka Fund`}
                        fill 
                        className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#37023F] via-transparent to-transparent opacity-80"></div>
                      
                      {/* Dept Badge */}
                      <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                        {member.dept}
                      </div>

                       {/* MOBILE HINT: Small icon to show "Tap Me" (Visible only when not active) */}
                       {activeCard !== member.id && (
                          <div className="absolute bottom-4 right-4 md:hidden text-white/70 animate-bounce">
                             <FaHandPointUp />
                          </div>
                       )}
                    </div>

                    {/* Content Area */}
                    <div className="h-[35%] bg-[#37023F] p-8 text-white relative z-10 flex flex-col justify-between">
                      {/* Overlapping Icon */}
                      <div className="absolute -top-8 left-8 w-12 h-12 bg-[#FFC107] rounded-xl flex items-center justify-center text-[#37023F] text-xl shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300">
                        <member.icon />
                      </div>

                      <div className="mt-4">
                        <h3 className="text-2xl font-bold">{member.name}</h3>
                        <p className="text-[#FFC107] text-sm font-medium uppercase tracking-wider">{member.role}</p>
                      </div>

                      <div className="flex gap-4 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
                        <a href="#" className="hover:text-[#FFC107] transition-colors"><FaLinkedinIn /></a>
                        <a href="#" className="hover:text-[#FFC107] transition-colors"><FaEnvelope /></a>
                      </div>
                    </div>

                    {/* --- DETAILS REVEAL (Hover + Click) --- */}
                    {/* LOGIC: Show if hovered (desktop) OR if activeCard matches ID (mobile tap) */}
                    <div 
                      className={`absolute inset-0 bg-[#37023F]/95 backdrop-blur-sm transition-all duration-500 flex flex-col justify-center items-center p-8 text-center
                        ${activeCard === member.id 
                            ? "opacity-100 translate-y-0"  // Active State (Mobile)
                            : "opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0" // Hover State (Desktop)
                        }
                      `}
                    >
                        <h4 className="text-[#FFC107] font-bold uppercase tracking-widest mb-4 text-sm">Expertise</h4>
                        <div className="flex flex-wrap justify-center gap-2 mb-8">
                          {member.skills.map((skill, i) => (
                            <span key={i} className="bg-white/10 text-white text-xs px-3 py-1 rounded-full border border-white/10">
                              {skill}
                            </span>
                          ))}
                        </div>
                        <p className="text-white/80 italic text-sm leading-relaxed mb-8">
                          "{member.bio}"
                        </p>
                        <button className="bg-[#FFC107] text-[#37023F] px-6 py-2 rounded-full font-bold text-sm hover:bg-white transition-colors">
                          View Profile
                        </button>
                        
                        {/* Close Hint for Mobile */}
                        <p className="md:hidden text-white/40 text-[10px] mt-4 uppercase tracking-widest">Tap to close</p>
                    </div>

                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </>
  );
}