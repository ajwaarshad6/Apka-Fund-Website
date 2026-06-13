"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaUser, FaEnvelope, FaLock, FaArrowRight, FaCheckCircle, FaCrown, FaGem } from "react-icons/fa";

export default function RegisterContent() {
  // State for form fields
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    tier: "gold" // 'gold' or 'platinum'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTierChange = (tier: string) => {
    setFormData(prev => ({ ...prev, tier }));
  };

  return (
    // Padding Logic: 'pt-4' for mobile (reduced), 'md:pt-24' for desktop.
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-8 font-sans pt-4 md:pt-24 pb-12">
      
      {/* Layout: Stack on mobile, Side-by-side on Desktop */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start lg:items-center">
        
        {/* --- LEFT SIDE: THE FORM --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/50 relative overflow-hidden order-2 lg:order-1"
        >
          {/* Decorative Top Bar */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#37023F] to-[#FFC107]"></div>

          <div className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#37023F] mb-3">Begin Application</h1>
            <p className="text-gray-500 text-sm md:text-base">Create your secure identity to access exclusive funding pools.</p>
          </div>

          <form className="space-y-6">
            
            {/* Name Input */}
            <div className="group">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block group-focus-within:text-[#FFC107] transition-colors">Full Legal Name</label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#37023F] transition-colors" />
                <input 
                  type="text" 
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. Mian Hashim"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-gray-800 font-medium focus:outline-none focus:bg-white focus:border-[#37023F] focus:shadow-lg transition-all duration-300"
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="group">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block group-focus-within:text-[#FFC107] transition-colors">Email Address</label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#37023F] transition-colors" />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-gray-800 font-medium focus:outline-none focus:bg-white focus:border-[#37023F] focus:shadow-lg transition-all duration-300"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="group">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block group-focus-within:text-[#FFC107] transition-colors">Secure Passcode</label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-[#37023F] transition-colors" />
                <input 
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-4 pl-12 pr-4 text-gray-800 font-medium focus:outline-none focus:bg-white focus:border-[#37023F] focus:shadow-lg transition-all duration-300"
                />
              </div>
            </div>

            {/* Tier Selection */}
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 block">Select Membership Tier</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleTierChange("gold")}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all duration-300 ${formData.tier === "gold" ? "border-[#FFC107] bg-[#FFC107]/10" : "border-gray-100 bg-white hover:border-gray-200"}`}
                >
                  <FaCrown className={`text-2xl ${formData.tier === "gold" ? "text-[#FFC107]" : "text-gray-300"}`} />
                  <span className={`font-bold text-sm ${formData.tier === "gold" ? "text-[#37023F]" : "text-gray-400"}`}>Gold Member</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleTierChange("platinum")}
                  className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all duration-300 ${formData.tier === "platinum" ? "border-[#37023F] bg-[#37023F]/10" : "border-gray-100 bg-white hover:border-gray-200"}`}
                >
                  <FaGem className={`text-2xl ${formData.tier === "platinum" ? "text-[#37023F]" : "text-gray-300"}`} />
                  <span className={`font-bold text-sm ${formData.tier === "platinum" ? "text-[#37023F]" : "text-gray-400"}`}>Platinum Access</span>
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button className="w-full bg-[#37023F] text-white font-bold py-5 rounded-xl shadow-xl hover:bg-[#50035c] hover:shadow-2xl transition-all flex items-center justify-center gap-3 group mt-4 active:scale-95">
              <span>Mint Identity</span>
              <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-center text-sm text-gray-400 mt-6">
              Already have an ID? <Link href="/login" className="text-[#FFC107] font-bold hover:underline">Access Terminal</Link>
            </p>

          </form>
        </motion.div>

        {/* --- RIGHT SIDE: LIVE CARD PREVIEW --- */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col items-center justify-center relative order-1 lg:order-2 w-full px-4 md:px-0"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-[#FFC107]/20 to-[#37023F]/20 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="mb-6 lg:mb-8 text-center">
            <h3 className="text-xl md:text-2xl font-bold text-[#37023F]">Live Preview</h3>
            <p className="text-gray-500 text-xs md:text-sm">This is how your digital key will look.</p>
          </div>

          {/* THE CARD */}
          <div className="relative w-full max-w-sm lg:max-w-md aspect-[1.58/1] perspective-1000 group">
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className={`w-full h-full rounded-2xl md:rounded-3xl shadow-2xl relative overflow-hidden flex flex-col justify-between p-6 md:p-8 text-white transition-all duration-500 border border-white/20
                ${formData.tier === "gold" 
                  ? "bg-gradient-to-br from-[#FFC107] via-[#b8860b] to-[#FFC107]" 
                  : "bg-gradient-to-br from-[#37023F] via-[#1a011f] to-[#37023F]"
                }
              `}
            >
              {/* Card Texture Overlay */}
              <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>

              {/* Card Header */}
              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] opacity-80">Apka Fund</p>
                  <p className="text-[9px] md:text-[10px] opacity-60">Secure Access Pass</p>
                </div>
                {formData.tier === "gold" ? <FaCrown className="text-2xl md:text-3xl opacity-80" /> : <FaGem className="text-2xl md:text-3xl opacity-80" />}
              </div>

              {/* Card Chip */}
              <div className="relative z-10 w-10 h-8 md:w-12 md:h-9 bg-gradient-to-r from-yellow-200 to-yellow-400 rounded-md border border-yellow-600/30 flex items-center justify-center overflow-hidden">
                 <div className="w-full h-[1px] bg-yellow-600/40 mb-1"></div>
                 <div className="w-full h-[1px] bg-yellow-600/40 mb-1"></div>
                 <div className="w-full h-[1px] bg-yellow-600/40"></div>
              </div>

              {/* Card Details */}
              <div className="relative z-10">
                <p className="font-mono text-base md:text-lg tracking-widest mb-1 opacity-90 shadow-black drop-shadow-md truncate">
                  {formData.fullName || "YOUR NAME"}
                </p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[8px] md:text-[9px] uppercase tracking-widest opacity-60 mb-0.5">Member Tier</p>
                    <p className="text-xs md:text-sm font-bold uppercase tracking-wide">{formData.tier}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] md:text-[9px] uppercase tracking-widest opacity-60 mb-0.5">Valid Thru</p>
                    <p className="text-xs md:text-sm font-bold">12/30</p>
                  </div>
                </div>
              </div>

              {/* Holographic Shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent skew-x-12 translate-x-[-150%] animate-[shimmer_3s_infinite]"></div>

            </motion.div>
          </div>

          <div className="mt-8 lg:mt-12 flex gap-4 text-xs md:text-sm font-bold text-gray-400 uppercase tracking-widest">
            <span className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> AES-256</span>
            <span className="flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Instant</span>
          </div>

        </motion.div>

      </div>
    </main>
  );
}