"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaFingerprint, FaShieldAlt } from "react-icons/fa";

export default function LoginContent() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<"idle" | "scanning" | "success">("idle");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("scanning");
    
    // Simulate Biometric Scan / API Call
    setTimeout(() => {
      setStatus("success");
      // Redirect logic would go here
    }, 2500);
  };

  return (
    <main 
      className="min-h-screen bg-gray-50 text-gray-900 font-sans flex items-center justify-center py-10 md:py-20 px-4"
    >
      
      {/* --- THE SECURITY CONSOLE (Main Card) --- */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-2xl"
      >
        {/* Clean White Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden relative border border-gray-100">
          
          {/* Top Decorative Line - Hidden on mobile, visible on desktop */}
          <div className="hidden md:block h-2 w-full bg-gradient-to-r from-[#37023F] via-[#FFC107] to-[#37023F]"></div>

          <div className="p-8 md:p-16">
            
            {/* Header */}
            <div className="text-center mb-8 md:mb-12">
              <div 
                className="w-16 h-16 md:w-20 md:h-20 bg-[#37023F] rounded-2xl mx-auto flex items-center justify-center mb-6 shadow-lg"
              >
                <FaShieldAlt className="text-[#FFC107] text-2xl md:text-3xl" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-wide text-gray-900">Secure Access</h2>
              <p className="text-gray-500 text-sm md:text-base mt-2">Enter your credentials to unlock the vault.</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-6 md:space-y-8">
              
              {/* Email Input */}
              <div className="space-y-2 group">
                <label className="text-xs font-bold text-yellow-600 uppercase tracking-widest ml-1 block">
                    Identity / Email
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-yellow-600 transition-colors">
                    <FaEnvelope />
                  </div>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@apkafund.com"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl py-3 md:py-4 pl-12 pr-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-200 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-2 group">
                <label className="text-xs font-bold text-yellow-600 uppercase tracking-widest ml-1 block">
                    Passcode
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-yellow-600 transition-colors">
                    <FaLock />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl py-3 md:py-4 pl-12 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-yellow-500 focus:bg-white focus:ring-2 focus:ring-yellow-200 transition-all duration-300"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition-colors focus:outline-none"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="flex justify-end">
                <Link 
                  href="/forgot-password" 
                  className="text-sm text-yellow-600 hover:text-yellow-700 font-medium transition-colors cursor-pointer"
                >
                  Forgot Passcode?
                </Link>
              </div>

              {/* BIOMETRIC ACTION BUTTON */}
              <div className="relative h-14 md:h-16 w-full">
                <AnimatePresence mode="wait">
                  {status === "idle" && (
                    <motion.button
                      key="login-btn"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="absolute inset-0 w-full bg-[#FFC107] hover:bg-[#ffdb4d] text-[#37023F] font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-3 text-lg"
                    >
                      Authenticate Access
                    </motion.button>
                  )}

                  {status === "scanning" && (
                    <motion.div
                      key="scanning"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 w-full bg-gray-100 border border-yellow-400 rounded-xl flex items-center justify-center overflow-hidden"
                    >
                      <div className="flex flex-col items-center">
                          <div className="relative">
                            <FaFingerprint className="text-yellow-600 text-3xl md:text-4xl opacity-50" />
                            {/* Scanning Beam Animation */}
                            <motion.div 
                              className="absolute top-0 left-0 w-full h-1 bg-yellow-500 shadow-[0_0_10px_#EAB308]"
                              animate={{ top: ["0%", "100%", "0%"] }}
                              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            />
                          </div>
                          <p className="text-yellow-700 text-[10px] md:text-xs font-bold mt-2 tracking-widest animate-pulse">VERIFYING...</p>
                      </div>
                    </motion.div>
                  )}

                  {status === "success" && (
                    <motion.div
                      key="success"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute inset-0 w-full bg-green-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-md text-lg"
                    >
                      ACCESS GRANTED
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </form>

            {/* Footer Text */}
            <div className="mt-8 md:mt-10 text-center">
              <p className="text-gray-600 text-sm">
                Don't have an account?{" "}
                <Link href="/register" className="text-yellow-600 hover:text-yellow-700 font-bold hover:underline cursor-pointer">
                  Apply for Membership
                </Link>
              </p>
            </div>

          </div>
          
          {/* Bottom Security Bar */}
          <div className="bg-gray-50 py-3 md:py-4 px-6 md:px-10 flex justify-between items-center text-[10px] md:text-xs text-gray-500 border-t border-gray-200 font-medium">
            <span className="flex items-center gap-2">
               <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-green-500 animate-pulse"></span>
               ENCRYPTED CONNECTION
            </span>
            <span>APKA FUND ID v2.0</span>
          </div>

        </div>
      </motion.div>

    </main>
  );
}