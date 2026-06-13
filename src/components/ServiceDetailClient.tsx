"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { 
  FaArrowLeft, FaCheck, FaBolt, FaPlus, FaMinus,
  // Import ALL potential icons here
  FaChartLine, FaSearchDollar, FaBuilding, FaHandshake, FaGavel, 
  FaGlobe, FaLaptopCode, FaHeadset, FaFingerprint, FaUserShield,
  FaTrophy, FaClock, FaLock, FaMobileAlt
} from "react-icons/fa";

// --- ICON MAPPING ---
// This allows us to pass strings like "FaSearchDollar" from the server
const iconMap: Record<string, any> = {
  FaChartLine, FaSearchDollar, FaBuilding, FaHandshake, FaGavel,
  FaGlobe, FaLaptopCode, FaHeadset, FaFingerprint, FaUserShield,
  FaTrophy, FaClock, FaLock, FaMobileAlt
};

// Helper to safely get an icon
const getIconComponent = (iconName: string) => {
  return iconMap[iconName] || FaChartLine; // Default fallback
};

// --- SUB-COMPONENT: Animated Counter ---
function StatCounter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  
  const numberMatch = value.match(/[\d,.]+/);
  if (!numberMatch) {
    return <span>{value}</span>; 
  }

  const numberString = numberMatch[0];
  const numericValue = parseFloat(numberString.replace(/,/g, ''));
  const prefix = value.split(numberString)[0];
  const suffix = value.split(numberString).slice(1).join("");

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (numberString.includes('.')) {
        return latest.toFixed(1);
    }
    return Math.round(latest).toLocaleString();
  });

  useEffect(() => {
    if (isInView) {
      animate(count, numericValue, { duration: 2.5, ease: "circOut" });
    }
  }, [isInView, numericValue, count]);

  return (
    <span ref={ref} className="inline-flex">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export default function ServiceDetailClient({ service }: { service: any }) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // LOOKUP THE ICON HERE
  const ServiceIcon = getIconComponent(service.icon);

  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20 pt-24">
      
      {/* --- HEADER --- */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto mb-10">
        <Link href="/services" className="inline-flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#37023F] transition-colors mb-6 uppercase tracking-widest">
           <FaArrowLeft /> Return to Hub
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-2 border-gray-200 pb-8"
        >
           <div>
             <div className="flex items-center gap-3 mb-2">
                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">System Active</span>
             </div>
             <h1 className="text-4xl md:text-6xl font-black text-[#37023F] uppercase tracking-tighter">
                {service.title}
             </h1>
           </div>
           <div className="text-right hidden md:block">
              <span className="block text-5xl font-bold text-gray-200">
                 {service.id.toString().padStart(2, '0')}
              </span>
           </div>
        </motion.div>
      </section>

      {/* --- DASHBOARD GRID --- */}
      <section className="px-4 md:px-12 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: VISUALS */}
        <div className="lg:col-span-4 space-y-8 h-fit lg:sticky lg:top-24">
           <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.5 }}
             className="relative h-80 rounded-[2rem] overflow-hidden shadow-2xl group"
           >
              <Image 
                src={service.heroImage || "/slider-1.jpg"} 
                alt={service.imgAltText || service.title} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-90 mix-blend-multiply`}></div>
              
              <div className="absolute bottom-0 left-0 p-8 text-white">
                 <ServiceIcon className="text-5xl mb-4 opacity-80" />
                 <h2 className="text-2xl font-bold leading-tight">{service.tagline}</h2>
              </div>
           </motion.div>

           {/* --- ACTIVE STATS SECTION --- */}
           <div className="grid grid-cols-3 gap-3">
              {service.stats?.map((stat: any, i: number) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  whileHover={{ y: -5, borderColor: "#FFC107" }}
                  className="bg-white p-4 rounded-2xl shadow-sm border-2 border-transparent transition-all duration-300 text-center cursor-default group"
                >
                   <p className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider group-hover:text-[#FFC107] transition-colors">
                     {stat.label}
                   </p>
                   
                   <p className="text-lg font-black text-[#37023F] group-hover:scale-110 transition-transform flex justify-center">
                     <StatCounter value={stat.value} />
                   </p>
                </motion.div>
              ))}
           </div>
           
           <div className="bg-[#37023F] text-white p-8 rounded-[2rem] text-center shadow-xl relative overflow-hidden hidden lg:block">
              <div className="relative z-10">
                 <h3 className="text-xl font-bold mb-2">Ready to Activate?</h3>
                 <Link href="/contact" className="block w-full mt-4">
                   <button className="w-full bg-[#FFC107] text-[#37023F] font-bold py-3 px-6 rounded-full hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-1">
                      <FaBolt /> Deploy Service
                   </button>
                 </Link>
              </div>
           </div>
        </div>

        {/* RIGHT COLUMN: CONTENT */}
        <div className="lg:col-span-8 space-y-8">
           
           {/* 1. Brief */}
           <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-[#FFC107] uppercase tracking-widest mb-4">01 // Mission Brief</h3>
              <p className="text-xl text-gray-700 leading-relaxed font-medium">
                 {service.desc}
              </p>
           </div>

           {/* 2. Benefits */}
           {service.benefits && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {service.benefits.map((benefit: any, i: number) => {
                 // LOOKUP BENEFIT ICON
                 const BenefitIcon = getIconComponent(benefit.icon);
                 
                 return (
                   <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 hover:border-[#FFC107] transition-colors group">
                     <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform`}>
                       <BenefitIcon />
                     </div>
                     <h4 className="font-bold text-[#37023F] text-lg mb-2">{benefit.title}</h4>
                     <p className="text-sm text-gray-500 leading-relaxed">{benefit.desc}</p>
                   </div>
                 )
               })}
             </div>
           )}

           {/* 3. Features */}
           <div className="bg-gray-100 p-8 md:p-12 rounded-[2.5rem]">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">03 // System Capabilities</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {service.features?.map((feature: string, i: number) => (
                    <motion.div 
                      key={i}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-4 bg-white p-5 rounded-2xl shadow-sm border border-gray-200"
                    >
                       <div className="w-8 h-8 rounded-full bg-[#FFC107]/20 flex items-center justify-center text-[#37023F] text-sm">
                          <FaCheck />
                       </div>
                       <span className="font-bold text-gray-800">{feature}</span>
                    </motion.div>
                 ))}
              </div>
           </div>

           {/* 4. Process */}
           <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
               <h3 className="text-sm font-bold text-[#FFC107] uppercase tracking-widest mb-8">04 // Execution Protocol</h3>
               <div className="space-y-6">
                  {service.process?.map((step: any, i: number) => (
                     <div key={i} className="flex items-start gap-6 group">
                        <div className="flex-shrink-0 w-12 text-right">
                           <span className="text-2xl font-black text-gray-200 group-hover:text-[#37023F] transition-colors">
                              {step.step}
                           </span>
                        </div>
                        <div className="flex-grow pt-1 border-t border-gray-100 group-hover:border-[#FFC107] transition-colors">
                           <h4 className="text-lg font-bold text-[#37023F] mb-1">{step.title}</h4>
                           <p className="text-gray-500 text-sm">{step.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>
           </div>

           {/* 5. FAQ */}
           {service.faq && (
             <div className="bg-[#37023F] p-8 md:p-12 rounded-[2.5rem] text-white shadow-2xl">
                <h3 className="text-sm font-bold text-[#FFC107] uppercase tracking-widest mb-8">05 // Knowledge Base</h3>
                <div className="space-y-4">
                  {service.faq.map((item: any, i: number) => (
                    <div key={i} className="border-b border-white/10 pb-4 last:border-0">
                      <button 
                        onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                        className="w-full flex justify-between items-center text-left py-4 focus:outline-none group"
                      >
                        <span className={`font-bold text-lg transition-colors duration-300 ${openFaqIndex === i ? "text-[#FFC107]" : "text-white group-hover:text-[#FFC107]"}`}>
                          {item.q}
                        </span>
                        <span className={`text-[#FFC107] bg-white/10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${openFaqIndex === i ? "bg-[#FFC107] text-[#37023F] rotate-180" : ""}`}>
                          {openFaqIndex === i ? <FaMinus size={12} /> : <FaPlus size={12} />}
                        </span>
                      </button>
                      
                      <AnimatePresence>
                        {openFaqIndex === i && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2 mb-4 pl-6 border-l-4 border-[#FFC107] bg-white/5 p-6 rounded-r-xl backdrop-blur-sm">
                              <p className="text-white text-base md:text-lg leading-relaxed font-medium">
                                {item.a}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
             </div>
           )}

        </div>
      </section>
      
      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 w-full p-4 bg-white border-t border-gray-200 lg:hidden z-50">
        <Link href="/contact" className="block w-full">
            <button className="w-full bg-[#FFC107] text-[#37023F] font-bold py-3 px-6 rounded-full shadow-lg">
            Deploy Service Now
            </button>
        </Link>
      </div>

    </main>
  );
}