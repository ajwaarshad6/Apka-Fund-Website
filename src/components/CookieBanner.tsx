"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaCookieBite, FaTimes } from "react-icons/fa";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem("cookieConsent", "false");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-[100] flex justify-center pointer-events-none"
        >
          {/* UPDATED: Reduced vertical padding (py-4) to decrease height */}
          <div className="bg-white pointer-events-auto w-full shadow-[0_-10px_40px_rgba(0,0,0,0.1)] border-t border-gray-200 p-4 md:py-4 flex flex-col md:flex-row items-center justify-center gap-4 relative overflow-hidden">
            
            {/* Top Line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#37023F] via-[#FFC107] to-[#37023F]"></div>

            <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center gap-4 md:gap-8 px-2 md:px-4">

              {/* Icon & Text */}
              <div className="flex items-center gap-3 flex-1 w-full">
                {/* UPDATED: Smaller Icon (w-10 h-10) */}
                <div className="w-10 h-10 bg-[#FFC107]/20 rounded-full flex items-center justify-center text-[#FFC107] text-xl shrink-0">
                  <FaCookieBite />
                </div>
                <div className="text-sm text-gray-600 leading-snug text-left flex-1">
                  <span className="font-bold text-[#37023F] block md:inline md:mr-1">We value your privacy.</span>
                  We use cookies to enhance your experience. 
                  <Link 
                    href="/cookie-policy" 
                    className="relative z-10 text-[#37023F] font-bold underline ml-1 hover:text-[#FFC107] active:text-[#FFC107] transition-colors"
                  >
                    Read Policy
                  </Link>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-2 shrink-0 w-full md:w-auto">
                {/* UPDATED: Smaller Buttons (py-2) */}
                <button
                  onClick={handleDecline}
                  className="flex-1 md:flex-none py-2 px-4 rounded-lg border border-gray-300 text-gray-600 font-bold text-xs hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  Decline
                </button>
                <button
                  onClick={handleAccept}
                  className="flex-1 md:flex-none py-2 px-6 rounded-lg bg-[#37023F] text-white font-bold text-xs hover:bg-[#5a0b63] transition-colors shadow-md"
                >
                  Accept
                </button>
              </div>

            </div>

            {/* Close X */}
            <button 
              onClick={handleDecline}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors pointer-events-auto p-2"
            >
              <FaTimes />
            </button>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}