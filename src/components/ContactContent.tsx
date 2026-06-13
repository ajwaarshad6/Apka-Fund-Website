"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaComments, FaCheckCircle, FaSpinner } from "react-icons/fa";

// --- COMPONENTS ---

const ContactNode = ({ icon: Icon, title, value, link, delay }: any) => (
  <motion.a
    href={link}
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.5 }}
    viewport={{ once: true }}
    whileTap={{ scale: 0.95 }} // Added for mobile touch feedback
    className="flex items-center gap-5 p-5 md:p-6 bg-white rounded-2xl shadow-lg border border-gray-100 group hover:border-[#FFC107] active:border-[#FFC107] transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
  >
    {/* Added group-active classes to trigger color change on tap */}
    <div className="w-12 h-12 md:w-14 md:h-14 bg-[#37023F] text-white rounded-full flex items-center justify-center text-lg md:text-xl group-hover:bg-[#FFC107] group-hover:text-[#37023F] group-active:bg-[#FFC107] group-active:text-[#37023F] transition-colors duration-300 shadow-md flex-shrink-0">
      <Icon />
    </div>
    <div className="overflow-hidden">
      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</p>
      <p className="text-base md:text-xl font-bold text-[#37023F] break-words">{value}</p>
    </div>
  </motion.a>
);

const InputField = ({ label, type = "text", placeholder, rows }: any) => (
  <div className="relative group">
    <label className="text-xs font-bold text-[#FFC107] uppercase tracking-widest mb-2 block opacity-80 group-focus-within:opacity-100 transition-opacity">
      {label}
    </label>
    {rows ? (
      <textarea
        rows={rows}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#FFC107] focus:bg-white/10 transition-all duration-300 resize-none text-base"
      />
    ) : (
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none focus:border-[#FFC107] focus:bg-white/10 transition-all duration-300 text-base"
      />
    )}
  </div>
);

export default function ContactContent() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    // Simulate network request
    setTimeout(() => {
      setFormStatus("sent");
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-[#F9FAFB] font-sans pb-20 overflow-x-hidden">
      
      {/* --- HERO SECTION --- */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
         <div className="absolute inset-0 z-0">
           <Image
             src="/slider-1.jpg" 
             alt="Contact Apka Fund Support - 24/7 Financial Assistance"
             fill
             className="object-cover"
             priority
           />
           <div className="absolute inset-0 bg-[#37023F]/85 mix-blend-multiply"></div>
           <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#FFC107 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
         </div>

        <div className="relative z-10 text-center px-4 mt-0 md:mt-10">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg"
          >
            Let's Start a <span className="text-[#FFC107]">Conversation</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl mx-auto drop-shadow-md leading-relaxed"
          >
            Whether you have a question about funding, need assistance, or just want to talk strategy—we are here.
          </motion.p>
        </div>
      </section>

      {/* --- MAIN SPLIT CONTENT --- */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-12 md:py-24 -mt-10 md:-mt-20 relative z-20">
        <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[800px]">
          
          {/* LEFT SIDE: INFO HUB */}
          <div className="w-full lg:w-5/12 p-6 md:p-14 flex flex-col justify-between bg-white relative">
            
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-8">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                System Online
              </div>

              <h2 className="text-3xl font-bold text-[#37023F] mb-6">Contact Nodes</h2>
              <p className="text-gray-500 mb-8 md:mb-10 leading-relaxed text-base">
                Our support team is available 24/7 to assist you. Select a channel below for immediate response.
              </p>

              <div className="space-y-4 md:space-y-6">
                <ContactNode 
                  icon={FaPhoneAlt} 
                  title="Direct Line" 
                  value="+1 (555) 000-1234" 
                  link="tel:+15550001234"
                  delay={0.1}
                />
                <ContactNode 
                  icon={FaEnvelope} 
                  title="Official Support" 
                  value="help@apkafund.com" 
                  link="mailto:help@apkafund.com"
                  delay={0.2}
                />
                <ContactNode 
                  icon={FaMapMarkerAlt} 
                  title="Headquarters" 
                  value="Lahore, Pakistan" 
                  link="#"
                  delay={0.3}
                />
              </div>
            </div>

            {/* Stylized Map Link */}
            <div className="mt-8 md:mt-12 relative group cursor-pointer overflow-hidden rounded-2xl h-40 md:h-48 bg-gray-100 active:scale-95 transition-transform duration-200">
               <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Lahore,Pakistan&zoom=13&size=600x300&maptype=roadmap&style=feature:all|saturation:-100&key=YOUR_API_KEY_HERE')] bg-cover bg-center grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110"></div>
               <div className="absolute inset-0 bg-[#37023F]/5 opacity-100 bg-[linear-gradient(0deg,transparent_24%,rgba(55,2,63,.3)_25%,rgba(55,2,63,.3)_26%,transparent_27%,transparent_74%,rgba(55,2,63,.3)_75%,rgba(55,2,63,.3)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(55,2,63,.3)_25%,rgba(55,2,63,.3)_26%,transparent_27%,transparent_74%,rgba(55,2,63,.3)_75%,rgba(55,2,63,.3)_76%,transparent_77%,transparent)] bg-[length:30px_30px]"></div>

               <div className="absolute inset-0 flex items-center justify-center">
                 <button className="bg-white/90 backdrop-blur text-[#37023F] font-bold py-3 px-8 rounded-full shadow-lg transform group-hover:scale-105 transition-all text-sm">
                   View on Map
                 </button>
               </div>
            </div>

          </div>

          {/* RIGHT SIDE: COMMUNICATION PORTAL */}
          <div className="w-full lg:w-7/12 bg-[#37023F] p-6 md:p-14 relative overflow-hidden flex flex-col justify-center">
            
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFC107] rounded-full mix-blend-multiply filter blur-[100px] opacity-20 animate-pulse pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-[100px] opacity-20 pointer-events-none"></div>

            <div className="relative z-10">
              <div className="mb-8 md:mb-10 mt-4 md:mt-0">
                <h3 className="text-2xl font-bold text-white mb-2">Send a Message</h3>
                <p className="text-white/50 text-sm">We usually respond within 2 hours.</p>
              </div>

              {formStatus === "sent" ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/10 backdrop-blur-md border border-green-500/30 rounded-2xl p-10 text-center py-20"
                >
                  <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(34,197,94,0.5)]">
                    <FaCheckCircle className="text-white text-4xl" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Message Received</h3>
                  <p className="text-white/70 mb-8">Our team has been notified. We will get back to you shortly.</p>
                  <button 
                    onClick={() => setFormStatus("idle")}
                    className="text-[#FFC107] font-bold text-sm uppercase tracking-widest hover:text-white transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6 pb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <InputField label="Full Name" placeholder="John Doe" />
                    <InputField label="Email Address" type="email" placeholder="john@example.com" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    <InputField label="Phone (Optional)" type="tel" placeholder="+1 234..." />
                    <InputField label="Subject" placeholder="Investment Inquiry" />
                  </div>

                  <InputField label="Your Message" rows={4} placeholder="Tell us how we can help..." />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={formStatus === "sending"}
                    className="w-full bg-gradient-to-r from-[#FFC107] to-[#ffdb4d] text-[#37023F] font-bold py-5 rounded-xl shadow-lg hover:shadow-[#FFC107]/20 transition-all flex items-center justify-center gap-3 mt-4 disabled:opacity-70 disabled:cursor-not-allowed active:scale-95"
                  >
                    {formStatus === "sending" ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Send Transmission
                        <FaComments />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}