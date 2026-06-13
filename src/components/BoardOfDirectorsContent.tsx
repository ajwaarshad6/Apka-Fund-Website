"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaLinkedinIn } from "react-icons/fa"; 

// --- MOCK DATA ---
const directors = [
  {
    id: 1,
    name: "Mian Hashim Haroon",
    role: "Founder",
    image: "/slider-1.jpg", 
    // SEO Optimized Alt Text
    altText: "Mian Hashim Haroon - Founder of Apka Fund - Visionary Leadership in Finance",
    quote: "True leadership is not about being in charge. It is about taking care of those in your charge.",
    bio: "As the Founder of Apka Fund, Mian Hashim Haroon brings a visionary approach to global finance and strategic policy. His leadership focuses on creating inclusive economic growth and empowering individuals through secure financial solutions.",
  },
  {
    id: 2,
    name: "Ayyan Shiraz",
    role: "Co Founder",
    image: "/slider-2.jpg",
    // SEO Optimized Alt Text
    altText: "Ayyan Shiraz - Co Founder of Apka Fund - Fintech Innovation and Strategy",
    quote: "Innovation distinguishes between a leader and a follower. We choose to innovate daily.",
    bio: "A pioneer in Fintech, Ayyan Shiraz co-founded Apka Fund with a mission to bridge the gap between traditional banking and modern digital solutions. His expertise drives the technological and operational excellence of the platform.",
  },
];

export default function BoardOfDirectorsContent() {
  const [selectedId, setSelectedId] = useState(1);
  const activeDirector = directors.find((d) => d.id === selectedId) || directors[0];

  return (
    <main className="min-h-screen bg-[#F9FAFB] font-sans">
      
      {/* --- HERO SECTION --- */}
      <section className="relative py-24 md:py-32 bg-[#37023F] overflow-hidden flex items-center justify-center">
        
        {/* BACKGROUND IMAGE + OVERLAY */}
        <div className="absolute inset-0 z-0">
           <Image
             src="/slider-1.jpg" 
             alt="Apka Fund Board of Directors - Leadership Team" // Generic SEO Alt for Hero
             fill
             className="object-cover"
             priority
           />
           <div className="absolute inset-0 bg-[#37023F]/85 mix-blend-multiply"></div>
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg"
          >
            Board of <span className="text-[#FFC107]">Directors</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto drop-shadow-md"
          >
            Guiding our vision with integrity, expertise, and a commitment to financial excellence.
          </motion.p>
        </div>
      </section>

      {/* --- INTERACTIVE DIRECTOR SHOWCASE --- */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-16 md:py-24">
        
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 min-h-[600px]">
          
          {/* LEFT SIDE: THE ROSTER (Navigation) */}
          <div className="w-full lg:w-1/3 space-y-4">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-200 pb-2">
              Select a Director
            </h3>
            
            <div className="space-y-3">
              {directors.map((director) => (
                <button
                  key={director.id}
                  onClick={() => setSelectedId(director.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 flex items-center gap-4 group ${
                    selectedId === director.id 
                      ? "bg-[#37023F] text-white shadow-lg scale-105" 
                      : "bg-white text-gray-600 hover:bg-gray-50 border border-transparent hover:border-gray-200"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full overflow-hidden border-2 flex-shrink-0 ${selectedId === director.id ? "border-[#FFC107]" : "border-gray-200 group-hover:border-[#37023F]"}`}>
                      <Image 
                        src={director.image} 
                        alt={director.altText} 
                        width={48} 
                        height={48} 
                        className="object-cover w-full h-full" 
                      />
                  </div>
                  <div>
                    <h4 className={`font-bold text-lg leading-tight ${selectedId === director.id ? "text-white" : "text-[#37023F]"}`}>
                      {director.name}
                    </h4>
                    <p className={`text-xs uppercase tracking-wider ${selectedId === director.id ? "text-[#FFC107]" : "text-gray-400"}`}>
                      {director.role}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE: THE SPOTLIGHT (Detail View) */}
          <div className="w-full lg:w-2/3 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDirector.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="h-full"
              >
                {/* Profile Card */}
                <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-gray-100 h-full relative overflow-hidden">
                  
                  {/* Decorative Background Blotches */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFC107]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#37023F]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                  <div className="relative z-10">
                    
                    {/* Header: Role & Name */}
                    <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-100 pb-8 mb-8 gap-6">
                      <div>
                        <div className="inline-block bg-[#FFC107] text-[#37023F] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                          {activeDirector.role}
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#37023F] mb-1">
                          {activeDirector.name}
                        </h2>
                      </div>
                    </div>

                    {/* Content: Quote & Bio */}
                    <div className="space-y-8">
                      <div className="relative">
                        {/* Professional Inline Quotes */}
                        <p className="text-xl md:text-2xl text-[#37023F] font-medium italic leading-relaxed">
                          <span className="text-[#FFC107] text-3xl md:text-4xl font-serif leading-none pr-1">“</span>
                          {activeDirector.quote}
                          <span className="text-[#FFC107] text-3xl md:text-4xl font-serif leading-none pl-1">”</span>
                        </p>
                      </div>

                      <div className="text-gray-600 leading-loose text-lg">
                        {activeDirector.bio}
                      </div>
                    </div>

                    {/* Footer: Social Links (Only LinkedIn) */}
                    <div className="mt-12 pt-8 border-t border-gray-100 flex gap-4">
                      <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-[#37023F] hover:bg-[#0077b5] hover:text-white transition-all duration-300">
                        <FaLinkedinIn />
                      </button>
                    </div>

                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

    </main>
  );
}