"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, 
  FaPaperPlane, FaSpinner, FaCheck, FaExclamationCircle 
} from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
      return;
    }
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }, 2000);
  };

  return (
    <footer className="bg-[#37023F] text-white pt-16 pb-8 border-t-4 border-white relative z-50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. BRAND INFO */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Apka <span className="text-[#FFC107]">Fund</span>
            </h2>
            <p className="text-white/70 leading-relaxed text-sm">
              Empowering your financial future with secure, transparent, and innovative funding solutions.
            </p>
            <div className="flex gap-4">
              {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, idx) => (
                <motion.a key={idx} href="#" whileHover={{ y: -3, color: "#FFC107" }} className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-white/80 hover:bg-white/10 transition-colors">
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#FFC107] uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4 text-sm text-white/70">
              {['Home', 'About', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} className="hover:text-white hover:pl-2 transition-all duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FFC107] rounded-full"></span> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. LEGAL (UPDATED PATHS) */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#FFC107] uppercase tracking-wider">Legal</h3>
            <ul className="space-y-4 text-sm text-white/70">
              {[
                { name: 'Privacy Policy', url: '/privacy-policy' },
                { name: 'Terms of Service', url: '/terms-of-service' },
                { name: 'Cookie Policy', url: '/cookie-policy' },
                { name: 'FAQs', url: '/faq' }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.url} className="hover:text-white hover:pl-2 transition-all duration-300 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FFC107] rounded-full"></span> {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. NEWSLETTER */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#FFC107] uppercase tracking-wider">Stay Updated</h3>
            <p className="text-white/70 text-sm mb-4">Subscribe to get the latest financial insights.</p>
            <form onSubmit={handleSubscribe} className="relative">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email" 
                disabled={status === "loading" || status === "success"}
                className={`w-full bg-white/5 border rounded-full py-3 px-5 text-sm text-white focus:outline-none transition-all placeholder:text-white/30 pr-12 ${status === "error" ? "border-red-500" : "border-white/10 focus:border-[#FFC107]"} ${status === "success" ? "border-green-500 text-green-400" : ""}`}
              />
              <button type="submit" disabled={status === "loading" || status === "success"} className={`absolute right-1.5 top-1.5 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${status === "success" ? "bg-green-500 text-white" : "bg-[#FFC107] text-[#37023F] hover:bg-white"}`}>
                {status === "loading" ? <FaSpinner className="animate-spin" size={14} /> : status === "success" ? <FaCheck size={14} /> : <FaPaperPlane size={14} />}
              </button>
            </form>
            <div className="h-6 mt-2 text-xs font-bold">
              <AnimatePresence mode="wait">
                {status === "success" && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-green-400 flex items-center gap-1"><FaCheck size={10} /> Subscribed!</motion.p>}
                {status === "error" && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-red-400 flex items-center gap-1"><FaExclamationCircle size={10} /> Invalid email.</motion.p>}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>

        {/* UPDATED BOTTOM BAR: Removed Extra Links, Centered Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-sm text-white/50">
          <p>&copy; {currentYear} Apka Fund - All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}