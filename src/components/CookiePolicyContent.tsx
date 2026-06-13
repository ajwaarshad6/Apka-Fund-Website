"use client";

import Image from "next/image";
import { FaCookieBite, FaCheckCircle, FaCog, FaChartBar, FaShieldAlt, FaToggleOn } from "react-icons/fa";
import { motion } from "framer-motion";

export default function CookiePolicyContent() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          {/* Ensure 'cookies-hero.png' exists in your public folder */}
          <Image
            src="/cookies-hero.png" 
            alt="Cookie Policy Background"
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
              <FaCookieBite />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
              Cookie Policy
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed drop-shadow-md font-medium">
              We use cookies to improve your experience, analyze site traffic, and ensure our services are secure and reliable.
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
                <FaToggleOn className="text-xl" />
                <span>Preference Center</span>
             </div>
             <span className="bg-gray-100 text-gray-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Last Updated: Oct 2025
             </span>
          </div>

          <div className="space-y-12">
            
            {/* 1. WHAT ARE COOKIES */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">1</span>
                 What Are Cookies?
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left text-justify">
                <p>
                  Cookies are small text files that are stored on your computer or mobile device when you visit a website. They allow the website to remember your actions and preferences (such as login, language, font size, and other display preferences) over a period of time, so you don’t have to keep re-entering them whenever you come back to the site.
                </p>
              </div>
            </section>

            {/* 2. TYPES OF COOKIES */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">2</span>
                 How We Use Cookies
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left">
                <p className="mb-6 text-justify">We use distinct categories of cookies to optimize our platform:</p>
                
                <div className="grid grid-cols-1 gap-6">
                  {/* Essential Cookies */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl shrink-0">
                      <FaShieldAlt />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#37023F] mb-2">Essential Cookies</h3>
                      <p className="text-sm text-gray-500">
                        Strictly necessary for the website to function. They enable core features like security, network management, and accessibility. You cannot switch these off.
                      </p>
                    </div>
                  </div>

                  {/* Performance Cookies */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl shrink-0">
                      <FaChartBar />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#37023F] mb-2">Performance & Analytics</h3>
                      <p className="text-sm text-gray-500">
                        These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve site speed and usability.
                      </p>
                    </div>
                  </div>

                  {/* Functional Cookies */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xl shrink-0">
                      <FaCog />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#37023F] mb-2">Functionality Cookies</h3>
                      <p className="text-sm text-gray-500">
                        These enable the website to provide enhanced functionality and personalization, such as remembering your language choice or region.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. MANAGING COOKIES */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">3</span>
                 Managing Your Preferences
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left text-justify">
                <p>
                  Most web browsers allow you to control cookies through their settings preferences. However, if you limit the ability of websites to set cookies, you may worsen your overall user experience, since it will no longer be personalized to you. It may also stop you from saving customized settings like login information.
                </p>
              </div>
            </section>

            {/* CONTACT BOX */}
            <section className="group bg-gray-50 p-8 rounded-2xl border border-dashed border-gray-300 mt-8 text-center md:text-left">
              <h2 className="text-xl font-bold text-[#37023F] mb-4">Questions regarding Cookies?</h2>
              <p className="text-gray-600 mb-6">
                If you have questions about our use of cookies or other technologies, please email us:
              </p>
              <div className="flex flex-col md:flex-row gap-8 justify-center md:justify-start">
                <div>
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Data Privacy Team</span>
                   <a 
                     href="mailto:privacy@apkafund.com" 
                     className="text-[#37023F] font-bold hover:text-[#FFC107] active:text-[#FFC107] transition-colors text-lg"
                   >
                     privacy@apkafund.com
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