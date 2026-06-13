"use client";

import Image from "next/image";
import { FaFileContract, FaUserCheck, FaBan, FaExclamationTriangle, FaGavel, FaHandshake } from "react-icons/fa";
import { motion } from "framer-motion";

export default function TermsOfServiceContent() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          {/* Ensure you have an image named 'terms-hero.png' or update this path */}
          <Image
            src="/terms-hero.png" 
            alt="Terms of Service Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#37023F]/90 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#37023F] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-[#FFC107] rounded-2xl flex items-center justify-center text-[#37023F] text-4xl mb-6 shadow-[0_0_30px_rgba(255,193,7,0.4)]">
              <FaFileContract />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
              Terms of Service
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed drop-shadow-md font-medium">
              Please read these terms carefully. They govern your use of Apka Fund’s services, platform, and financial products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="max-w-5xl mx-auto px-6 py-16 relative z-20">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true, amount: 0.05 }} 
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white rounded-[2rem] p-8 md:p-14 shadow-2xl border border-gray-100"
        >
          {/* Header Bar */}
          <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-6">
             <div className="flex items-center gap-2 text-[#37023F] font-bold">
                <FaHandshake />
                <span>User Agreement</span>
             </div>
             <span className="bg-gray-100 text-gray-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Effective: Oct 2025
             </span>
          </div>

          <div className="space-y-12">
            
            {/* 1. ACCEPTANCE */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">1</span>
                 Acceptance of Terms
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left text-justify">
                <p>
                  By accessing or using the Apka Fund website, mobile application, or any of our financial services, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to these terms, you may not access or use the services.
                </p>
              </div>
            </section>

            {/* 2. ELIGIBILITY */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">2</span>
                 Eligibility & Account
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left text-justify">
                <p className="mb-4">To use our services, you must be at least 18 years old and legally capable of entering into binding contracts.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="flex items-start gap-3 justify-center md:justify-start">
                    <FaUserCheck className="text-[#FFC107] mt-1 shrink-0" />
                    <span>You must provide accurate, current, and complete information during registration.</span>
                  </div>
                  <div className="flex items-start gap-3 justify-center md:justify-start">
                    <FaUserCheck className="text-[#FFC107] mt-1 shrink-0" />
                    <span>You are responsible for maintaining the confidentiality of your account credentials.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. PROHIBITED ACTIVITIES */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">3</span>
                 Prohibited Activities
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left text-justify">
                <p className="mb-4">Users are strictly prohibited from:</p>
                <ul className="list-disc list-inside md:list-outside pl-0 md:pl-5 space-y-2 bg-gray-50 p-6 rounded-xl border border-gray-100 inline-block md:block w-full text-left md:text-left">
                   <li className="flex items-start gap-2">
                      <FaBan className="text-red-400 mt-1 shrink-0" /> Using the service for money laundering or illegal activities.
                   </li>
                   <li className="flex items-start gap-2">
                      <FaBan className="text-red-400 mt-1 shrink-0" /> Attempting to gain unauthorized access to our systems.
                   </li>
                   <li className="flex items-start gap-2">
                      <FaBan className="text-red-400 mt-1 shrink-0" /> Submitting false or misleading financial documents.
                   </li>
                </ul>
              </div>
            </section>

            {/* 4. LIABILITY */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">4</span>
                 Limitation of Liability
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left text-justify">
                <div className="flex flex-col md:flex-row gap-4 items-center md:items-start bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                   <FaExclamationTriangle className="text-yellow-600 text-3xl shrink-0" />
                   <p className="text-sm md:text-base">
                     Apka Fund is not liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the service.
                   </p>
                </div>
              </div>
            </section>

            {/* 5. GOVERNING LAW */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">5</span>
                 Governing Law
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left text-justify flex flex-col md:flex-row items-center md:items-start gap-4">
                 <FaGavel className="text-gray-400 text-4xl shrink-0" />
                 <p>
                  These Terms shall be governed and construed in accordance with the laws of Pakistan, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                 </p>
              </div>
            </section>

            {/* CONTACT BOX */}
            <section className="group bg-gray-50 p-8 rounded-2xl border border-dashed border-gray-300 mt-8 text-center md:text-left">
              <h2 className="text-xl font-bold text-[#37023F] mb-4">Questions about our Terms?</h2>
              <p className="text-gray-600 mb-6">
                If you need clarification regarding any part of this agreement, please contact our legal team:
              </p>
              <div className="flex flex-col md:flex-row gap-8 justify-center md:justify-start">
                <div>
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Legal Support</span>
                   <a 
                     href="mailto:legal@apkafund.com" 
                     className="text-[#37023F] font-bold hover:text-[#FFC107] active:text-[#FFC107] transition-colors text-lg"
                   >
                     legal@apkafund.com
                   </a>
                </div>
              </div>
            </section>

          </div>
        </motion.div>
      </div>
      
    </main>
  );
}