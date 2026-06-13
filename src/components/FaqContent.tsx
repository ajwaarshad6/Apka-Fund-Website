"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuestionCircle, FaChevronDown, FaShieldAlt, FaMoneyBillWave, FaUserCog } from "react-icons/fa";

// --- DATA: FAQ ITEMS ---
const faqs = [
  {
    category: "General",
    icon: <FaQuestionCircle />,
    questions: [
      {
        id: 1,
        question: "What is Apka Fund?",
        answer: "Apka Fund is a secure financial platform dedicated to providing direct funding, strategic growth analysis, and secure savings options to help individuals and businesses in Pakistan achieve financial stability."
      },
      {
        id: 2,
        question: "Is Apka Fund registered with SECP?",
        answer: "Yes, Apka Fund operates in full compliance with the Securities and Exchange Commission of Pakistan (SECP) regulations, ensuring a safe and legal environment for your financial activities."
      }
    ]
  },
  {
    category: "Funding & Eligibility",
    icon: <FaMoneyBillWave />,
    questions: [
      {
        id: 3,
        question: "How do I apply for funding?",
        answer: "Applying is simple. Create an account, verify your identity using your CNIC, and submit a funding request through your dashboard. Our team will review your application within 24-48 hours."
      },
      {
        id: 4,
        question: "What are the eligibility criteria?",
        answer: "To be eligible, you must be a Pakistani citizen aged 18 or above, have a valid CNIC, and meet our basic credit assessment requirements. Specific criteria may vary based on the funding amount requested."
      },
      {
        id: 5,
        question: "How long does disbursement take?",
        answer: "Once your application is approved and verification is complete, funds are typically transferred to your designated bank account within 1 business day."
      }
    ]
  },
  {
    category: "Account & Security",
    icon: <FaShieldAlt />,
    questions: [
      {
        id: 6,
        question: "Is my personal data safe?",
        answer: "Absolutely. We use bank-grade 256-bit SSL encryption to protect your data. We strictly adhere to our Privacy Policy and never share your personal details with unauthorized third parties."
      },
      {
        id: 7,
        question: "How do I reset my password?",
        answer: "If you've forgotten your password, go to the Login page and click 'Forgot Passcode?'. Follow the instructions sent to your registered email address to reset it securely."
      }
    ]
  }
];

export default function FaqContent() {
  // State to track which question is currently open (by ID)
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFaq = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          {/* Make sure to add 'faq-hero.png' to your public folder */}
          <Image
            src="/faq-hero.png" 
            alt="FAQ Background"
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
            <div className="w-16 h-16 md:w-20 md:h-20 bg-[#FFC107] rounded-2xl flex items-center justify-center text-[#37023F] text-3xl md:text-4xl mb-6 shadow-[0_0_30px_rgba(255,193,7,0.4)]">
              <FaQuestionCircle />
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight drop-shadow-lg">
              Frequently Asked Questions
            </h1>
            <p className="text-base md:text-xl text-gray-200 max-w-2xl leading-relaxed drop-shadow-md font-medium">
              Have questions? We're here to help. Browse our most common queries below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT CONTAINER --- */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 relative z-20">
        
        {/* Render Each Category */}
        {faqs.map((section, idx) => (
          <motion.div 
            key={section.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="mb-10"
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-6 ml-2">
              <span className="text-[#FFC107] text-2xl">{section.icon}</span>
              <h2 className="text-xl md:text-2xl font-bold text-[#37023F]">{section.category}</h2>
            </div>

            {/* Questions List */}
            <div className="bg-white rounded-[1.5rem] shadow-xl border border-gray-100 overflow-hidden">
              {section.questions.map((item, qIdx) => (
                <div key={item.id} className="border-b border-gray-100 last:border-0">
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors focus:outline-none group"
                  >
                    <span className={`font-bold text-base md:text-lg transition-colors ${openId === item.id ? "text-[#FFC107]" : "text-gray-700 group-hover:text-[#37023F]"}`}>
                      {item.question}
                    </span>
                    <span className={`transform transition-transform duration-300 text-gray-400 ${openId === item.id ? "rotate-180 text-[#FFC107]" : ""}`}>
                      <FaChevronDown />
                    </span>
                  </button>

                  <AnimatePresence>
                    {openId === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 pt-0 text-gray-500 leading-relaxed text-sm md:text-base border-t border-dashed border-gray-100 mt-2">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* --- STILL HAVE QUESTIONS? --- */}
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="bg-[#37023F] rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden mt-16 shadow-2xl"
        >
           {/* Decorative circles */}
           <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFC107] rounded-full opacity-10 blur-2xl translate-x-10 -translate-y-10"></div>
           <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#FFC107] rounded-full opacity-10 blur-2xl -translate-x-10 translate-y-10"></div>

           <div className="relative z-10">
             <h3 className="text-2xl md:text-3xl font-bold mb-4">Still have questions?</h3>
             <p className="text-white/70 mb-8 max-w-lg mx-auto">
               Can’t find the answer you’re looking for? Please chat to our friendly team.
             </p>
             <a 
               href="/contact" 
               className="inline-block bg-[#FFC107] text-[#37023F] font-bold py-3 px-8 rounded-full hover:bg-white hover:scale-105 transition-all duration-300 shadow-lg"
             >
               Get in Touch
             </a>
           </div>
        </motion.div>

      </div>
    </main>
  );
}