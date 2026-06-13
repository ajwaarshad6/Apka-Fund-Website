"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { 
  FaBalanceScale, 
  FaShieldAlt, 
  FaFilePdf, 
  FaDownload, 
  FaBuilding, 
  FaGavel, 
  FaExternalLinkAlt, 
  FaCheckCircle 
} from "react-icons/fa";

// --- MOCK DATA ---
const licenses = [
  {
    id: "TREC",
    title: "TREC Holder",
    issuer: "Pakistan Stock Exchange",
    number: "TREC-123-456",
    status: "Active",
    desc: "Trading Rights Entitlement Certificate holder, authorized to trade on the PSX.",
  },
  {
    id: "SECP",
    title: "Securities Broker",
    issuer: "SECP",
    number: "BRK-789",
    status: "Active",
    desc: "Licensed by the Securities and Exchange Commission of Pakistan as a full-service broker.",
  },
  {
    id: "PMEX",
    title: "PMEX Member",
    issuer: "Pakistan Mercantile Exchange",
    number: "PMEX-456",
    status: "Active",
    desc: "Authorized clearing and trading member of the commodity exchange.",
  }
];

// UPDATED: Added 'url' property for download links
const documents = [
  { title: "Account Opening Form", size: "2.4 MB", type: "PDF", url: "/documents/account-opening-form.pdf" },
  { title: "Risk Disclosure Document", size: "1.1 MB", type: "PDF", url: "/documents/risk-disclosure.pdf" },
  { title: "Commission Structure", size: "0.5 MB", type: "PDF", url: "/documents/commission-structure.pdf" },
  { title: "Investor Complaint Guide", size: "3.2 MB", type: "PDF", url: "/documents/investor-complaint.pdf" },
  { title: "KYC / AML Policy", size: "1.8 MB", type: "PDF", url: "/documents/kyc-policy.pdf" },
  { title: "Terms & Conditions", size: "4.0 MB", type: "PDF", url: "/documents/terms-conditions.pdf" },
];

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  },
};

// Create a motion component for Link to enable animations
const MotionLink = motion(Link);

export default function RegulatoryContent() {
  const [hoveredDoc, setHoveredDoc] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20 overflow-x-hidden">
      
      {/* --- HERO: THE VIRTUAL VAULT --- */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] bg-[#37023F] flex flex-col items-center justify-center overflow-hidden px-6 text-center pb-20 md:pb-32">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/slider-1.jpg" 
            alt="Apka Fund Regulatory Compliance and Licenses"
            fill
            className="object-cover opacity-30" 
            priority
          />
          <div className="absolute inset-0 bg-[#37023F]/70 mix-blend-multiply"></div>
        </div>

        {/* Background Grid Animation */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] z-1 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#37023F]/50 to-[#37023F] z-1 pointer-events-none"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 mt-10 md:mt-0"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-[#FFC107]/10 border border-[#FFC107] rounded-full flex items-center justify-center mb-6 md:mb-8 shadow-[0_0_30px_rgba(255,193,7,0.3)]"
          >
            <FaBalanceScale className="text-[#FFC107] text-2xl md:text-3xl" />
          </motion.div>
          
          <h1 className="text-3xl md:text-6xl font-bold text-white mb-4 md:mb-6 tracking-tight">
            Regulatory <span className="text-[#FFC107]">Transparency</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/70 max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
          >
            We operate under strict regulatory frameworks to ensure the safety of your assets. 
            Access our licenses, legal documents, and compliance records below.
          </motion.p>
        </motion.div>
      </section>


      {/* --- SECTION 1: LIVE LICENSE STATUS --- */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 -mt-10 md:-mt-24 relative z-20">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {licenses.map((license, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileTap={{ scale: 0.98, borderColor: "#FFC107" }} 
              whileHover={{ y: -5, borderColor: "#FFC107" }}
              className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl border border-gray-100 relative overflow-hidden transition-all duration-300 cursor-pointer"
            >
              <div className="absolute top-6 right-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-xs font-bold text-green-600 uppercase tracking-wider">{license.status}</span>
              </div>

              <div className="mb-6">
                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">{license.id} Authorization</h3>
                <h2 className="text-xl md:text-2xl font-bold text-[#37023F]">{license.title}</h2>
              </div>

              <motion.div 
                whileTap={{ backgroundColor: "rgba(55, 2, 63, 0.05)" }}
                className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100 transition-colors"
              >
                <p className="text-sm text-gray-500 font-mono mb-1">License Number</p>
                <p className="text-lg font-bold text-[#37023F] tracking-widest">{license.number}</p>
              </motion.div>

              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {license.desc}
              </p>

              <div className="flex items-center gap-2 text-[#FFC107] font-bold text-sm hover:underline">
                <FaCheckCircle /> Verified by {license.issuer}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>


      {/* --- SECTION 2: THE DOCUMENT VAULT (UPDATED) --- */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-start md:items-end justify-between mb-8 md:mb-12 gap-4 md:gap-6"
        >
          <div>
            <span className="text-[#FFC107] font-bold uppercase tracking-widest text-sm">The Archive</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#37023F] mt-2">Public Disclosures</h2>
          </div>
          <div className="h-px bg-gray-200 flex-grow ml-8 hidden md:block"></div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {documents.map((doc, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              onMouseEnter={() => setHoveredDoc(i)}
              onMouseLeave={() => setHoveredDoc(null)}
              whileTap="tap"
              whileHover="hover"
              className="bg-white p-6 rounded-2xl border border-gray-200 hover:shadow-2xl hover:border-[#37023F]/20 active:border-[#37023F]/20 transition-all duration-300 cursor-pointer group relative"
            >
              <div className="flex items-start justify-between mb-4">
                <motion.div 
                  variants={{
                    idle: { backgroundColor: "#f3f4f6", color: "#9ca3af" },
                    hover: { backgroundColor: "#37023F", color: "#ffffff" },
                    tap: { backgroundColor: "#37023F", color: "#ffffff" }
                  }}
                  className="p-3 rounded-xl transition-colors duration-300"
                >
                  <FaFilePdf className="text-2xl" />
                </motion.div>
                
                <div className="text-right">
                  <span className="block text-xs font-bold text-gray-400">{doc.type}</span>
                  <span className="block text-xs font-bold text-[#37023F]">{doc.size}</span>
                </div>
              </div>

              <motion.h3 
                variants={{
                  idle: { color: "#1f2937" },
                  hover: { color: "#37023F" },
                  tap: { color: "#37023F" }
                }}
                className="text-lg font-bold mb-2 transition-colors"
              >
                {doc.title}
              </motion.h3>
              <p className="text-sm text-gray-500">Official regulatory document. Last updated 2024.</p>

              {/* UPDATED: Download button is now an anchor tag with href and download attribute */}
              <a 
                href={doc.url}
                download
                className={`mt-6 flex items-center gap-2 text-sm font-bold text-[#FFC107] transition-all duration-300 opacity-100 translate-x-0 md:opacity-0 md:-translate-x-4 ${hoveredDoc === i ? "md:translate-x-0 md:opacity-100" : ""}`}
                onClick={(e) => e.stopPropagation()} // Prevent card click event if necessary
              >
                <FaDownload /> Download File
              </a>
            </motion.div>
          ))}
        </motion.div>
      </section>


      {/* --- SECTION 3: COMPLIANCE COMMITMENT --- */}
      <section className="bg-[#37023F] py-16 md:py-20 overflow-hidden relative">
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-[#FFC107] rounded-full opacity-10 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Uncompromising <br/> <span className="text-[#FFC107]">Integrity</span>
              </h2>
              <div className="space-y-8">
                {/* Compliance List Items */}
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-[#FFC107]">
                    <FaShieldAlt size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">AML / CFT Compliant</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      We strictly adhere to Anti-Money Laundering and Counter-Financing of Terrorism laws as mandated by the State Bank of Pakistan.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-[#FFC107]">
                    <FaGavel size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Dispute Resolution</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      A dedicated independent committee handles all investor grievances to ensure fair and impartial resolution.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center text-[#FFC107]">
                    <FaBuilding size={20} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Corporate Governance</h4>
                    <p className="text-white/60 text-sm leading-relaxed">
                      Our board maintains the highest standards of ethics, accountability, and transparency in all operations.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Visual/Link Card */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-10 rounded-[2.5rem] relative"
            >
              <h3 className="text-white font-bold text-2xl mb-6">External Verification</h3>
              <p className="text-white/60 mb-8">
                You can verify our registration status directly through the official regulatory portals.
              </p>
              
              <div className="space-y-4">
                <motion.a 
                  href="#" 
                  whileTap={{ scale: 0.98, backgroundColor: "#f9fafb" }} 
                  whileHover={{ scale: 1.02 }} 
                  className="flex items-center justify-between bg-white p-4 rounded-xl transition-all cursor-pointer"
                >
                  <span className="font-bold text-[#37023F]">Verify on SECP Portal</span>
                  <FaExternalLinkAlt className="text-gray-400" />
                </motion.a>
                <motion.a 
                  href="#" 
                  whileTap={{ scale: 0.98, backgroundColor: "#f9fafb" }} 
                  whileHover={{ scale: 1.02 }} 
                  className="flex items-center justify-between bg-white p-4 rounded-xl transition-all cursor-pointer"
                >
                  <span className="font-bold text-[#37023F]">Verify on PSX Website</span>
                  <FaExternalLinkAlt className="text-gray-400" />
                </motion.a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
      <section className="max-w-4xl mx-auto px-6 mt-16 md:mt-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Have a compliance concern?</h2>
          <p className="text-gray-500 mb-8">
            If you believe we have fallen short of our regulatory duties, you can file a direct report.
          </p>
          
          <MotionLink 
            href="/contact"
            initial="idle"
            whileHover="hover"
            whileTap="tap"
            variants={{
                idle: { backgroundColor: "transparent", color: "#37023F" },
                hover: { backgroundColor: "#37023F", color: "#ffffff", scale: 1.05 },
                tap: { backgroundColor: "#37023F", color: "#ffffff", scale: 0.95 }
            }}
            className="inline-block border-2 border-[#37023F] font-bold py-3 px-8 rounded-full transition-all duration-200"
          >
              Lodge Official Complaint
          </MotionLink>
        </motion.div>
      </section>

    </main>
  );
}