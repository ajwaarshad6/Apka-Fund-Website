"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaEnvelope, FaSearch, FaShieldAlt, FaCheckCircle, FaWifi } from "react-icons/fa";

export default function ForgotPasswordContent() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "searching" | "found" | "sent">("idle");
  const [logs, setLogs] = useState<string[]>([]);

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("searching");
    setLogs([]);

    // Simulate a technical recovery process with logs
    const sequence = [
      { msg: "Initiating recovery protocol...", delay: 500 },
      { msg: "Scanning secure database...", delay: 1500 },
      { msg: "Identity hash verified.", delay: 2500 },
      { msg: "Dispatching reset token...", delay: 3000 },
    ];

    let currentDelay = 0;
    sequence.forEach(({ msg, delay }) => {
      currentDelay = delay;
      setTimeout(() => {
        setLogs(prev => [...prev, msg]);
      }, delay);
    });

    setTimeout(() => {
      setStatus("sent");
    }, currentDelay + 500);
  };

  return (
    // UPDATED: Changed 'pt-4' to 'pt-1' for mobile to reduce top space further.
    // Desktop maintains 'md:p-12' for centered layout.
    <main className="min-h-screen bg-gray-50 text-gray-900 font-sans flex items-center justify-center pt-1 pb-10 px-4 md:p-12">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        {/* Back Link */}
        <Link href="/login" className="flex items-center gap-2 text-gray-400 hover:text-[#37023F] font-bold text-sm mb-6 transition-colors group">
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Return to Terminal
        </Link>

        {/* RECOVERY CARD */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative">
          
          {/* Top Status Bar */}
          <div className="bg-[#37023F] px-6 py-3 flex justify-between items-center">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <p className="text-[#FFC107] text-[10px] font-mono tracking-widest uppercase">Protocol: Recovery</p>
          </div>

          <div className="p-8 md:p-12">
            
            <AnimatePresence mode="wait">
              {/* STATE 1: INPUT FORM */}
              {status === "idle" && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 mx-auto border border-gray-100">
                    <FaShieldAlt className="text-[#37023F] text-3xl" />
                  </div>
                  
                  <h1 className="text-3xl font-bold text-center text-[#37023F] mb-2">Identify Yourself</h1>
                  <p className="text-center text-gray-500 text-sm mb-8">Enter your registered email to initiate the secure password reset sequence.</p>

                  <form onSubmit={handleRecovery} className="space-y-6">
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#FFC107] transition-colors">
                        <FaEnvelope />
                      </div>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="identity@apkafund.com"
                        className="w-full bg-gray-50 border-2 border-gray-100 rounded-xl py-4 pl-12 pr-4 font-medium text-[#37023F] focus:outline-none focus:border-[#FFC107] focus:bg-white transition-all"
                      />
                    </div>

                    <button className="w-full bg-[#37023F] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                      <FaSearch className="text-[#FFC107]" />
                      Locate Account
                    </button>
                  </form>
                </motion.div>
              )}

              {/* STATE 2: SCANNING (ANIMATION) */}
              {status === "searching" && (
                <motion.div
                  key="scanning"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-8"
                >
                  {/* Radar Animation */}
                  <div className="relative w-32 h-32 mx-auto mb-8 flex items-center justify-center">
                    <div className="absolute inset-0 bg-[#FFC107]/20 rounded-full animate-ping"></div>
                    <div className="absolute inset-4 bg-[#FFC107]/40 rounded-full animate-pulse"></div>
                    <div className="relative z-10 bg-white p-4 rounded-full shadow-lg">
                      <FaWifi className="text-[#37023F] text-4xl" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#37023F] mb-6 animate-pulse">Running Diagnostics...</h3>

                  {/* Terminal Logs */}
                  <div className="bg-gray-900 rounded-lg p-4 font-mono text-xs text-left h-32 overflow-hidden flex flex-col justify-end">
                    {logs.map((log, i) => (
                      <motion.p 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-green-400 mb-1"
                      >
                        {`> ${log}`}
                      </motion.p>
                    ))}
                    <span className="w-2 h-4 bg-green-500 animate-blink inline-block"></span>
                  </div>
                </motion.div>
              )}

              {/* STATE 3: SUCCESS */}
              {status === "sent" && (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                    <FaCheckCircle className="text-4xl" />
                  </div>
                  
                  <h2 className="text-2xl font-bold text-[#37023F] mb-2">Transmission Complete</h2>
                  <p className="text-gray-500 text-sm mb-8">
                    A secure recovery link has been dispatched to <strong>{email}</strong>. The link will self-destruct in 15 minutes.
                  </p>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-xs text-yellow-800 text-left mb-8">
                    <strong>Note:</strong> If you do not see the transmission in your primary inbox, scan your spam/junk frequencies immediately.
                  </div>

                  <button 
                    onClick={() => setStatus("idle")}
                    className="text-gray-400 hover:text-[#37023F] text-sm font-bold transition-colors"
                  >
                    Try Different Identity
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
          
          {/* Decorative Bottom */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#37023F] via-[#FFC107] to-[#37023F]"></div>
        </div>

      </motion.div>
    </main>
  );
}