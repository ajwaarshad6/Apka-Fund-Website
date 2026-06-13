"use client";

import Image from "next/image";
import { FaShieldAlt, FaLock, FaUserShield, FaServer, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";

export default function PrivacyPolicyContent() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/privacy-hero.png" 
            alt="Privacy Protection Background"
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
              <FaShieldAlt />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">
              Privacy Policy
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed drop-shadow-md font-medium">
              We are committed to transparency, integrity, and protecting your financial data with bank-grade security protocols.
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
          {/* Last Updated Tag */}
          <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-6">
             <div className="flex items-center gap-2 text-[#37023F] font-bold">
                <FaLock />
                <span>Encrypted & Secure</span>
             </div>
             <span className="bg-gray-100 text-gray-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Last Updated: October 2025
             </span>
          </div>

          <div className="space-y-12">
            
            {/* 1. INTRODUCTION */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">1</span>
                 Introduction
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed space-y-4 text-center md:text-left">
                <p>
                  Welcome to Apka Fund. We value your trust and are committed to protecting your personal data. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website or use our mobile application.
                </p>
                <p>
                  By accessing or using our services, you signify that you have read, understood, and agree to our collection, storage, use, and disclosure of your personal information as described in this Privacy Policy and our Terms of Service.
                </p>
              </div>
            </section>

            {/* 2. DATA COLLECTION */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">2</span>
                 Information We Collect
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed space-y-4 text-center md:text-left">
                <p>We collect information to provide better services to all our users. The types of information we collect include:</p>
                <ul className="list-disc list-inside md:list-outside pl-0 md:pl-5 space-y-2 mt-2 bg-gray-50 p-6 rounded-xl border border-gray-100 inline-block md:block w-full text-left md:text-left">
                   <li><strong>Personal Identification:</strong> Name, CNIC number, date of birth, and gender.</li>
                   <li><strong>Contact Information:</strong> Email address, mobile phone number, and physical mailing address.</li>
                   <li><strong>Financial Details:</strong> Bank account numbers, transaction history, and source of funds declarations (as required by SECP).</li>
                   <li><strong>Technical Data:</strong> IP address, browser type, device information, and operating system.</li>
                </ul>
              </div>
            </section>

            {/* 3. HOW WE USE DATA */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">3</span>
                 How We Use Your Data
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left">
                <p className="mb-4">Your information is used strictly for legitimate business purposes, including:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                  <div className="flex items-start gap-3 justify-center md:justify-start">
                    <FaServer className="text-[#FFC107] mt-1 shrink-0" />
                    <span>Processing your funding applications and transactions securely.</span>
                  </div>
                  <div className="flex items-start gap-3 justify-center md:justify-start">
                    <FaUserShield className="text-[#FFC107] mt-1 shrink-0" />
                    <span>Verifying your identity to prevent fraud and money laundering (AML compliance).</span>
                  </div>
                  <div className="flex items-start gap-3 justify-center md:justify-start">
                    <FaShieldAlt className="text-[#FFC107] mt-1 shrink-0" />
                    <span>Complying with regulatory requirements set by the SECP and State Bank of Pakistan.</span>
                  </div>
                  <div className="flex items-start gap-3 justify-center md:justify-start">
                    <FaPhoneAlt className="text-[#FFC107] mt-1 shrink-0" />
                    <span>Sending you important account updates, security alerts, and support messages.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. SECURITY */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">4</span>
                 Data Protection & Security
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed space-y-4 text-center md:text-left">
                <p>
                  We implement robust security measures designed to protect your information from unauthorized access, disclosure, alteration, and destruction.
                </p>
                <p>
                  Our platform uses <strong>256-bit SSL encryption</strong> for all data in transit. We regularly conduct security audits and vulnerability assessments. Access to your personal data is restricted to employees and partners who need to know that information in order to process it for us, and who are subject to strict contractual confidentiality obligations.
                </p>
              </div>
            </section>

            {/* 5. THIRD PARTIES */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">5</span>
                 Disclosure to Third Parties
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left">
                <p>
                  We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners, trusted affiliates, and advertisers for the purposes outlined above.
                </p>
                <p className="mt-4">
                  We may disclose your information to Law Enforcement Agencies (LEAs) or regulatory bodies if required by law or to protect our rights.
                </p>
              </div>
            </section>

            {/* 6. COOKIES */}
            <section className="group">
              <h2 className="text-2xl font-bold text-[#37023F] mb-4 flex items-center gap-3">
                 <span className="w-10 h-10 rounded-full bg-[#FFC107] text-[#37023F] text-lg flex items-center justify-center font-bold shadow-md shrink-0">6</span>
                 Cookies Policy
              </h2>
              <div className="pl-0 md:pl-14 text-gray-600 leading-relaxed text-center md:text-left">
                <p>
                  Our website uses "cookies" to enhance user experience. Your web browser places cookies on your hard drive for record-keeping purposes and sometimes to track information about them. You may choose to set your web browser to refuse cookies or to alert you when cookies are being sent. If you do so, note that some parts of the Site may not function properly.
                </p>
              </div>
            </section>

            {/* 7. CONTACT US */}
            <section className="group bg-gray-50 p-8 rounded-2xl border border-dashed border-gray-300 mt-8 text-center md:text-left">
              <h2 className="text-xl font-bold text-[#37023F] mb-4">Have Questions regarding this policy?</h2>
              <p className="text-gray-600 mb-6">
                If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at:
              </p>
              <div className="flex flex-col md:flex-row gap-8 justify-center md:justify-start">
                <div>
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Email Support</span>
                   {/* ADDED active:text-[#FFC107] for mobile tap feedback */}
                   <a 
                     href="mailto:privacy@apkafund.com" 
                     className="text-[#37023F] font-bold hover:text-[#FFC107] active:text-[#FFC107] transition-colors text-lg"
                   >
                     privacy@apkafund.com
                   </a>
                </div>
                <div>
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Helpline</span>
                   {/* ADDED active:text-[#FFC107] for mobile tap feedback */}
                   <a 
                     href="tel:+921234567890" 
                     className="text-[#37023F] font-bold hover:text-[#FFC107] active:text-[#FFC107] transition-colors text-lg"
                   >
                     +92 (000) 123-4567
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