"use client";

import Image from "next/image";
import Link from "next/link"; // <--- Added Link import
import { motion } from "framer-motion";

export default function AboutContent() {
  return (
    <main className="min-h-screen bg-white text-[#333333] font-sans overflow-x-hidden">
      
      {/* --- SECTION 1: HERO HEADER --- */}
      <section className="relative w-full h-[600px] md:h-[800px] flex items-center justify-center text-black overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/slider-1.jpg"
            alt="About Apka Fund - Empowering Financial Freedom and Secure Funding"
            fill
            className="object-cover opacity-60" 
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white/90"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-[#37023F]"
          >
            About <span className="text-[#FFC107]">Apka Fund</span>
          </motion.h1>
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-24 h-1.5 bg-[#FFC107] mx-auto mb-8 shadow-sm"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium text-gray-800"
          >
            Empowering individuals and businesses with secure, transparent, and strategic financial solutions since 2023.
          </motion.p>
        </div>
      </section>

      {/* --- SECTION 2: PROFESSIONAL BENTO GRID --- */}
      <section className="py-20 md:py-32 px-6 md:px-12 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto">
            
            {/* Section Title */}
            <div className="mb-20 text-center md:text-left">
                <div className="inline-block bg-[#FFC107]/20 px-4 py-1.5 rounded-full mb-4">
                    <span className="text-[#37023F] font-bold text-sm tracking-widest uppercase">The Blueprint</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-[#37023F] tracking-tight">How It All Started</h2>
            </div>

            {/* THE GRID */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* CARD 1: THE SPARK */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100 transition-all duration-300 min-h-[500px] flex flex-col justify-between"
                >
                    <div>
                          <div className="w-16 h-16 bg-[#37023F]/10 rounded-2xl flex items-center justify-center text-[#37023F] mb-6">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                          </div>
                          <h3 className="text-3xl font-bold text-[#37023F] mb-4">The Spark</h3>
                    </div>

                    <div>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Born from a realization that traditional banking was too slow. We built a platform where <strong>trust is the currency</strong> and <strong>speed is the standard</strong>.
                        </p>
                    </div>
                </motion.div>

                {/* CARD 2: THE VISUAL */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="relative rounded-[2rem] overflow-hidden shadow-xl group min-h-[500px] transition-all duration-300"
                >
                    <Image 
                        src="/slider-2.jpg" 
                        alt="Apka Fund Vision - Strategic Financial Growth"
                        fill 
                        className="object-cover transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#37023F] via-[#37023F]/40 to-transparent opacity-90"></div>
                    
                    <div className="absolute bottom-0 left-0 w-full p-10">
                        <div className="backdrop-blur-md bg-white/10 border border-white/20 p-6 rounded-2xl">
                            <p className="text-[#FFC107] text-xs font-bold uppercase tracking-widest mb-2">Since 2023</p>
                            <h3 className="text-3xl font-bold text-white">Unstoppable Growth</h3>
                        </div>
                    </div>
                </motion.div>

                {/* CARD 3: THE IMPACT */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="bg-[#37023F] p-10 rounded-[2rem] shadow-xl text-white flex flex-col justify-center items-center relative overflow-hidden transition-all duration-300 min-h-[500px]"
                >
                      <div className="absolute inset-0 z-0">
                        <Image 
                            src="/slider-3.jpg" 
                            alt="Apka Fund Impact - Success Stories and Funded Projects"
                            fill 
                            className="object-cover opacity-30 mix-blend-overlay transition-transform duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-br from-[#37023F]/90 to-[#50035c]/90"></div>
                    </div>

                    <div className="text-7xl font-black text-[#FFC107] mb-4 z-10 tracking-tighter">5K+</div>
                    <p className="text-white/90 text-center font-medium z-10 text-xl">Stories Funded</p>
                    <p className="text-white/50 text-sm text-center z-10 mt-2 uppercase tracking-widest">Successfully</p>
                </motion.div>

                {/* CARD 4: THE PHILOSOPHY */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100 flex flex-col justify-center min-h-[500px] hover:bg-gray-50 transition-all duration-300 relative"
                >
                    <div className="absolute top-10 left-10 text-7xl text-[#FFC107]/20 font-serif leading-none z-10">&ldquo;</div>
                    
                    <div className="relative z-10 px-4 mt-4">
                        <p className="text-[#37023F] text-2xl font-medium leading-relaxed font-serif italic text-center">
                            Our mission is not just to provide funds, but to provide a future.
                        </p>
                    </div>

                    <div className="relative z-10 mt-10 text-center">
                        <div className="w-16 h-1 bg-[#FFC107] mx-auto mb-4"></div>
                        <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Founder, Apka Fund</p>
                    </div>
                </motion.div>

                {/* CARD 5: GLOBAL REACH */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="bg-[#37023F] p-10 rounded-[2rem] shadow-xl text-white flex flex-col justify-between relative transition-all duration-300 min-h-[500px]"
                >
                    <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png')] bg-cover bg-center mix-blend-screen z-0"></div>
                    
                    <div className="z-10">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-[#FFC107] mb-6">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </div>
                          <h3 className="text-5xl font-bold text-white mb-3">50+ Cities</h3>
                          <p className="text-white/70 text-lg">Connecting financial bridges across the entire nation.</p>
                    </div>
                </motion.div>

                {/* CARD 6: SMART TECH */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-100 transition-all duration-300 relative min-h-[500px] flex flex-col justify-between"
                >
                      
                    <div>
                        <div className="w-16 h-16 bg-[#37023F]/10 rounded-2xl flex items-center justify-center text-[#37023F] mb-6">
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                        </div>
                        <h3 className="text-3xl font-bold text-[#37023F] mb-4">Smart Tech</h3>
                    </div>

                      <div>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Leveraging AI-driven insights to provide instant approvals, making finance as fast as you are.
                        </p>
                    </div>
                </motion.div>

            </div>
        </div>
      </section>

      {/* --- SECTION 3: MISSION & VISION --- */}
      <section className="bg-white py-16 md:py-24 overflow-hidden border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            {/* ROW 1: MISSION */}
            <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20 mb-32">
                
                {/* 1. IMAGE SIDE */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="w-full md:w-1/2 relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-500"
                >
                    <Image 
                        src="/slider-2.jpg" 
                        alt="Our Mission - Bridging the Gap to Financial Freedom"
                        fill 
                        className="object-cover" 
                    />
                    <div className="absolute inset-0 bg-[#37023F]/20 mix-blend-multiply"></div>
                    <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-lg max-w-xs">
                        <p className="text-[#37023F] font-bold text-lg">Access for All</p>
                        <p className="text-sm text-gray-600">Democratizing capital since 2023.</p>
                    </div>
                </motion.div>

                {/* 2. TEXT SIDE */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2 text-left relative"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="h-px w-10 bg-[#FFC107]"></div>
                        <span className="text-[#FFC107] font-bold tracking-widest uppercase text-sm">Our Mission</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold text-[#37023F] mb-6 leading-tight">
                        Bridging the Gap to <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#37023F] to-purple-600">Financial Freedom.</span>
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                        We exist to tear down the walls of traditional banking. Our mission is to provide secure, fast, and transparent funding solutions that empower individuals to achieve their goals without the hurdles of bureaucracy.
                    </p>
                </motion.div>
            </div>

            {/* ROW 2: VISION */}
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                {/* 1. TEXT SIDE */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2 text-left relative"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <span className="text-[#FFC107] font-bold tracking-widest uppercase text-sm">Our Vision</span>
                        <div className="h-px w-10 bg-[#FFC107]"></div>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-bold text-[#37023F] mb-6 leading-tight">
                        A Global Ecosystem of <br/><span className="text-[#FFC107]">Opportunity.</span>
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                        To become the world&apos;s most trusted alternative funding partner, creating a global ecosystem where financial opportunity is available to everyone, everywhere, backed by cutting-edge technology.
                    </p>
                </motion.div>

                {/* 2. IMAGE SIDE */}
                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 1.05 }}
                    className="w-full md:w-1/2 relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl transition-transform duration-500"
                >
                    <Image 
                        src="/slider-3.jpg" 
                        alt="Our Vision - A Global Ecosystem of Financial Opportunity"
                        fill 
                        className="object-cover" 
                    />
                    <div className="absolute inset-0 bg-[#FFC107]/10 mix-blend-multiply"></div>
                </motion.div>
            </div>

        </div>
      </section>

      {/* --- SECTION 4: CORE VALUES (UPDATED: Added group-active for Mobile Color Change) --- */}
      <section className="py-16 md:py-24 px-6 md:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#37023F] uppercase tracking-wide">Our Core Values</h2>
            <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            
            {/* Value 1 */}
            <motion.div 
              whileHover={{ y: -10 }} 
              whileTap={{ scale: 0.95 }} 
              className="p-6 text-center group cursor-pointer"
            >
              <div className="w-20 h-20 mx-auto bg-white shadow-md rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FFC107] group-active:bg-[#FFC107] transition-colors duration-300">
                <svg className="w-10 h-10 text-[#37023F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#37023F]">Integrity</h3>
              <p className="text-sm text-gray-500">We operate with complete honesty and transparency in every transaction.</p>
            </motion.div>

            {/* Value 2 */}
            <motion.div 
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.95 }}
              className="p-6 text-center group cursor-pointer"
            >
              <div className="w-20 h-20 mx-auto bg-white shadow-md rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FFC107] group-active:bg-[#FFC107] transition-colors duration-300">
                <svg className="w-10 h-10 text-[#37023F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#37023F]">Security</h3>
              <p className="text-sm text-gray-500">Your data and funds are protected by industry-leading encryption protocols.</p>
            </motion.div>

            {/* Value 3 */}
            <motion.div 
               whileHover={{ y: -10 }}
               whileTap={{ scale: 0.95 }}
               className="p-6 text-center group cursor-pointer"
            >
               <div className="w-20 h-20 mx-auto bg-white shadow-md rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FFC107] group-active:bg-[#FFC107] transition-colors duration-300">
                <svg className="w-10 h-10 text-[#37023F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#37023F]">Innovation</h3>
              <p className="text-sm text-gray-500">Constantly evolving our technology to provide faster and smarter solutions.</p>
            </motion.div>

            {/* Value 4 */}
            <motion.div 
               whileHover={{ y: -10 }}
               whileTap={{ scale: 0.95 }}
               className="p-6 text-center group cursor-pointer"
            >
               <div className="w-20 h-20 mx-auto bg-white shadow-md rounded-full flex items-center justify-center mb-4 group-hover:bg-[#FFC107] group-active:bg-[#FFC107] transition-colors duration-300">
                <svg className="w-10 h-10 text-[#37023F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-[#37023F]">Support</h3>
              <p className="text-sm text-gray-500">Dedicated 24/7 support to ensure you never face financial challenges alone.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 5: CTA (Join Us) --- */}
      <section className="relative py-20 px-6 md:px-20 bg-[#37023F] text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_50%,#000_50%,#000_75%,transparent_75%,transparent)] bg-[length:20px_20px]"></div>
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
          <p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg">
            Join thousands of satisfied members who have secured their future with Apka Fund.
          </p>
          
          {/* UPDATED: Button is now a Link to /register */}
          <Link 
            href="/register" 
            className="inline-block bg-[#FFC107] text-[#333333] font-bold py-4 px-12 rounded-full text-lg hover:bg-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            Create Free Account
          </Link>
        </motion.div>
      </section>

    </main>
  );
}