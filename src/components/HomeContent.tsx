"use client";

import { useState, useEffect, useRef, MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroSlideshow from "@/components/HeroSlideshow";
import { motion, useMotionValue, useTransform, animate, useInView, AnimatePresence } from "framer-motion";

// --- SUB-COMPONENT: Rolling Number Counter ---
function RollingNumber({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 3.5,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.1,
      });
      return controls.stop;
    }
  }, [count, isInView, value]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

// --- DATA: WHAT WE DO ---
const whatWeDoData = [
  {
    id: 0,
    title: "Direct Funding",
    short: "Immediate Capital",
    description: "Skip the long waiting periods. We provide direct, immediate financial injection to eligible candidates ready to start their journey today.",
    iconPath: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    bgGradient: "linear-gradient(135deg, #1a001f 0%, #37023F 50%, #5e006b 100%)",
    accent: "#FFC107"
  },
  {
    id: 1,
    title: "Strategic Growth",
    short: "Market Mastery",
    description: "Our expert analysts utilize cutting-edge market data to devise strategies that ensure your capital grows steadily with minimized risk.",
    iconPath: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
    bgGradient: "linear-gradient(135deg, #0A192F 0%, #112240 50%, #37023F 100%)",
    accent: "#64FFDA" 
  },
  {
    id: 2,
    title: "Secure Savings",
    short: "Fortified Future",
    description: "Sleep soundly knowing your funds are managed on banking-grade secure platforms with complete transparency and regulatory compliance.",
    iconPath: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 12c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
    bgGradient: "linear-gradient(135deg, #002A22 0%, #004d40 50%, #37023F 100%)",
    accent: "#00E676" 
  },
];

// --- DATA: PARTNERS ---
const partners = [
  { name: "State Bank of Pakistan", logo: "/logos/sbp.png" },
  { name: "National Bank of Pakistan", logo: "/logos/nbp.png" },
  { name: "The Bank of Punjab", logo: "/logos/bop.png" },
  { name: "Habib Bank Limited", logo: "/logos/hbl1.png" },
  { name: "Silkbank", logo: "/logos/silk.png" },
  { name: "United Bank Limited", logo: "/logos/ubl.png" },
  { name: "MCB Bank", logo: "/logos/mcb2.png" },
  { name: "Allied Bank", logo: "/logos/abl.png" },
  { name: "Meezan Bank", logo: "/logos/meezan.png" },
  { name: "Soneri Bank", logo: "/logos/soneri.png" },
  { name: "BankIslami", logo: "/logos/bankislami.png" },
  { name: "Summit Bank", logo: "/logos/sb.png" },
  { name: "Bank Alfalah", logo: "/logos/alfalah.png" },
  { name: "Askari Bank", logo: "/logos/askari.png" },
  { name: "Faysal Bank", logo: "/logos/faysal.png" },
  { name: "Bank Al Habib", logo: "/logos/alhabib.png" },
  { name: "Standard Chartered", logo: "/logos/sc.png" },
  { name: "JS Bank", logo: "/logos/js.png" },
  { name: "JazzCash", logo: "/logos/jazzcash.png" },
  { name: "Easypaisa", logo: "/logos/easypaisa.png" },
  { name: "Dubai Islamic Bank", logo: "/logos/dib2.png" }
];

// --- DATA: ACCOUNT STEPS ---
const accountSteps = [
  {
    id: "01",
    title: "Start Application",
    desc: "Click the 'Login' button on the top menu to access our secure portal.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" /></svg>
  },
  {
    id: "02",
    title: "Enter Details",
    desc: "Fill in your personal information and set up your secure credentials.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>
  },
  {
    id: "03",
    title: "Verify Identity",
    desc: "Check your email for a verification link to confirm your identity.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
  },
  {
    id: "04",
    title: "Get Funded",
    desc: "Access your dashboard instantly and apply for funding immediately.",
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  }
];

export default function HomeContent() {
  const [isHowWeDoVisible, setIsHowWeDoVisible] = useState(false);
  const [activePortalIndex, setActivePortalIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  const howWeDoRef = useRef(null);
  const portalsContainerRef = useRef<HTMLDivElement>(null);

  // Motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const handlePortalMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!portalsContainerRef.current) return;
    const rect = portalsContainerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePortalMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setActivePortalIndex(null);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.target === howWeDoRef.current) setIsHowWeDoVisible(entry.isIntersecting);
      });
    };
    const observer = new IntersectionObserver(observerCallback, { threshold: 0.2 });
    if (howWeDoRef.current) observer.observe(howWeDoRef.current);
    
    return () => {
      window.removeEventListener("resize", handleResize);
      if (howWeDoRef.current) observer.unobserve(howWeDoRef.current);
    };
  }, []);

  return (
    <main className="min-h-screen bg-white text-[#333333] font-sans overflow-x-hidden">
      <style jsx global>{`
        @keyframes float-y { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-15px); } }
        @keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-float-slow { animation: float-y 6s ease-in-out infinite; }
        .animate-float-medium { animation: float-y 5s ease-in-out infinite; animation-delay: 1s; }
        .animate-float-fast { animation: float-y 4.5s ease-in-out infinite; animation-delay: 0.5s; }
        .animate-scroll { animation: scroll 60s linear infinite; }
        .perspective-container { perspective: 1500px; }
        .card-3d { transform-style: preserve-3d; transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease; }
        .card-3d:hover { transform: rotateX(10deg) rotateY(-5deg) translateY(-10px); box-shadow: 20px 30px 50px rgba(55, 2, 63, 0.4); }
        .card-content-pop { transform: translateZ(40px); transition: transform 0.4s ease; }
        .card-title-pop { transform: translateZ(20px); }
        .portal-card { flex: none; }
        @media (min-width: 768px) {
          .portal-card { flex: 1; transition: flex 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
          .portal-card.active { flex: 3.5; }
          .portal-card.inactive { flex: 0.5; }
        }
      `}</style>

      {/* --- HERO --- */}
      <HeroSlideshow />

      {/* --- 1. WHAT WE DO --- */}
      <section className="w-full bg-white py-16 md:py-20 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 md:px-20 text-center mb-10 relative z-10">
           <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#37023F] uppercase tracking-wider drop-shadow-sm">What We Do</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-[#FFC107] to-[#FF8F00] mx-auto mt-6 rounded-full"></div>
            <p className="text-gray-600 mt-6 text-lg max-w-2xl mx-auto">We bridge the gap between ambition and capital through three core pillars of financial empowerment.</p>
           </motion.div>
        </div>

        <div 
          ref={portalsContainerRef}
          className="max-w-[1400px] mx-auto px-4 md:px-10 flex flex-col md:flex-row gap-4 perspective-container relative z-20"
          style={{ height: 'auto', minHeight: '600px' }}
          onMouseMove={handlePortalMouseMove}
          onMouseLeave={handlePortalMouseLeave}
        >
          {whatWeDoData.map((item, index) => {
            const isActive = activePortalIndex === index;
            const isSomeoneActive = activePortalIndex !== null;
            const mobileHeight = isActive ? "h-auto min-h-[450px]" : "h-[100px]";
            const desktopHeight = "md:h-[550px]";
            const desktopFlex = isActive ? { flex: 3.5 } : (isSomeoneActive ? { flex: 0.5 } : { flex: 1 });
            let desktopClass = "portal-card";
            if (isActive) desktopClass += " active";
            else if (isSomeoneActive) desktopClass += " inactive";

            return (
              <motion.div
                key={item.id}
                layout
                onClick={() => setActivePortalIndex(isActive ? null : index)}
                onMouseEnter={() => { if(isDesktop) setActivePortalIndex(index) }}
                className={`relative rounded-[2rem] overflow-hidden cursor-pointer group shadow-2xl border-2 ease-out ${isActive ? 'border-[#FFC107]' : 'border-white/10 hover:border-white/30'} ${mobileHeight} ${desktopHeight} w-full md:w-auto ${desktopClass}`}
                style={{ background: item.bgGradient }}
                animate={{
                  flex: isDesktop ? (isActive ? 3.5 : (isSomeoneActive ? 0.5 : 1)) : "unset",
                  height: isDesktop ? "550px" : (isActive ? "auto" : "100px")
                }}
                transition={{ layout: { duration: 0.5, type: "spring", stiffness: 100, damping: 20 }, flex: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }, height: { duration: 0.5, ease: "easeInOut" }}}
              >
                {/* Desktop 3D Layer */}
                <motion.div className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ rotateX: isActive ? rotateX : 0, rotateY: isActive ? rotateY : 0, transformStyle: "preserve-3d" }}>
                    <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[url('/noise.png')] bg-repeat"></div>
                    {isActive && <div className={`absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_${item.accent}40_0%,_transparent_60%)] blur-[100px] transform translate-z-[-100px]`}></div>}
                </motion.div>
                {/* Content */}
                <div className={`relative h-full w-full flex ${isActive ? 'flex-col justify-start p-6 md:p-12 md:flex-row' : 'flex-row items-center justify-between p-6 md:flex-col md:justify-center'}`}>
                  <AnimatePresence mode="wait">
                    {!isActive && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="flex flex-row md:flex-col items-center gap-4 md:gap-8 w-full justify-between md:justify-center">
                        <div className="p-3 rounded-full bg-white/10 text-white backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.3)]" style={{ color: item.accent }}><svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} /></svg></div>
                        <h3 className="text-lg font-bold text-white uppercase tracking-widest text-right md:text-center md:text-2xl md:font-black md:[writing-mode:vertical-rl] md:rotate-180 md:whitespace-nowrap drop-shadow-md leading-tight max-w-[200px] md:max-w-none">{item.title}</h3>
                        <div className="md:hidden text-white/50"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg></div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <AnimatePresence>
                    {isActive && (
                      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, y: 20 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex flex-col h-full justify-between relative z-10 max-w-3xl">
                        <div className="flex flex-col gap-4 md:block">
                           <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="inline-block p-4 md:p-5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.4)]" style={{ color: item.accent }}><svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 md:h-16 md:w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} /></svg></motion.div>
                          <div>
                            <motion.h4 initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.4}} className="text-xs md:text-sm font-bold mb-2 uppercase tracking-widest mt-2 md:mt-0" style={{ color: item.accent }}>{item.short}</motion.h4>
                            <motion.h3 initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.5}} className="text-3xl md:text-6xl font-black text-white mb-4 md:mb-6 leading-tight drop-shadow-2xl">{item.title}</motion.h3>
                            <motion.p initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.6}} className="text-white/90 text-sm md:text-lg leading-relaxed font-medium backdrop-blur-sm p-4 rounded-xl bg-black/10 border border-white/5 max-w-2xl">{item.description}</motion.p>
                          </div>
                        </div>
                        <motion.div initial={{y:30, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.8}} className="mt-6 md:mt-8 pb-4 md:pb-0"><Link href="/services" className="group relative inline-flex items-center gap-3 px-6 py-3 md:px-8 md:py-3 overflow-hidden font-bold rounded-full bg-white text-[#37023F] text-sm md:text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"><span className="relative z-10">Learn More</span><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5 transform transition-transform group-hover:translate-x-2 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg><div className="absolute inset-0 h-full w-0 bg-gradient-to-r from-[#FFC107] to-[#FF8F00] transition-all duration-300 group-hover:w-full opacity-20"></div></Link></motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                   <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${isActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* --- 2. HOW WE DO IT --- */}
      <section ref={howWeDoRef} className="w-full bg-white py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-20">
          <div className={`text-center mb-12 transition-all duration-1000 ${isHowWeDoVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"}`}>
            <h2 className="text-2xl md:text-3xl font-bold text-[#37023F] uppercase tracking-wide">How We Do It</h2>
            <div className={`w-20 md:w-24 h-1 bg-[#FFC107] mx-auto mt-4 transition-all duration-1000 delay-300 ${isHowWeDoVisible ? "w-24 opacity-100" : "w-0 opacity-0"}`}></div>
          </div>
          <div className="flex flex-col md:flex-row items-start justify-between gap-10">
            <div className="w-full md:w-1/2 relative">
              <div className="absolute left-8 top-6 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2"></div>
              <div className="absolute left-8 top-6 w-0.5 bg-[#FFC107] transform -translate-x-1/2 transition-all duration-[2000ms] ease-linear origin-top" style={{ height: isHowWeDoVisible ? "85%" : "0%" }}></div>
              <div className="space-y-8">
                <div className={`flex items-start transform transition-all duration-700 delay-300 ${isHowWeDoVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>
                  <div className="w-16 flex-shrink-0 flex justify-center z-10 bg-white py-2"><div className="w-12 h-12 rounded-full border-4 border-white shadow-lg bg-[#FFC107] text-[#333333] font-bold text-lg flex items-center justify-center">1</div></div>
                  <div className="flex-1 bg-white p-5 rounded-lg shadow-sm border-l-4 border-[#FFC107] hover:shadow-md transition-all"><h4 className="text-lg font-bold text-[#37023F]">Analysis</h4><p className="text-sm opacity-80 mt-1">We analyze your profile to match you with the best funding options available.</p></div>
                </div>
                 <div className={`flex items-start transform transition-all duration-700 delay-700 ${isHowWeDoVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>
                    <div className="w-16 flex-shrink-0 flex justify-center z-10 bg-white py-2"><div className="w-12 h-12 rounded-full border-4 border-white shadow-lg bg-[#FFC107] text-[#333333] font-bold text-lg flex items-center justify-center">2</div></div>
                  <div className="flex-1 bg-white p-5 rounded-lg shadow-sm border-l-4 border-[#FFC107] hover:shadow-md transition-all"><h4 className="text-lg font-bold text-[#37023F]">Verification</h4><p className="text-sm opacity-80 mt-1">Our secure system verifies your data to prevent fraud and ensure safety.</p></div>
                </div>
                 <div className={`flex items-start transform transition-all duration-700 delay-1000 ${isHowWeDoVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}>
                    <div className="w-16 flex-shrink-0 flex justify-center z-10 bg-white py-2"><div className="w-12 h-12 rounded-full border-4 border-white shadow-lg bg-[#FFC107] text-[#333333] font-bold text-lg flex items-center justify-center">3</div></div>
                  <div className="flex-1 bg-white p-5 rounded-lg shadow-sm border-l-4 border-[#FFC107] hover:shadow-md transition-all"><h4 className="text-lg font-bold text-[#37023F]">Disbursement</h4><p className="text-sm opacity-80 mt-1">Once approved funds are transferred instantly to your designated account.</p></div>
                </div>
              </div>
            </div>
            <div className={`w-full md:w-1/2 h-64 md:h-[400px] relative rounded-xl overflow-hidden shadow-2xl transition-all duration-1000 delay-200 ${isHowWeDoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"}`}>
              <div className={`absolute inset-0 bg-[#FFC107] z-20 transition-transform duration-1000 ease-in-out origin-right ${isHowWeDoVisible ? "scale-x-0" : "scale-x-100"}`}></div>
              <Image src="/slider-2.jpg" alt="Process" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. HOW TO CREATE AN ACCOUNT --- */}
      <section className="w-full bg-[#efecf5] py-20 md:py-28 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 md:px-20 relative z-10">
          
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-extrabold text-[#37023F] uppercase tracking-wider"
            >
              Start Your Journey
            </motion.h2>
            <div className="w-24 h-1.5 bg-[#FFC107] mx-auto mt-6 rounded-full"></div>
            <p className="text-gray-600 mt-4 text-lg">Four simple steps to secure your future.</p>
          </div>

          {/* ROADMAP GRID */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[12%] right-[12%] h-0.5 bg-gray-300 z-0"></div>

            {accountSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative group"
              >
                {/* Card Container - Purple bg, Light Border */}
                <div className="relative bg-[#2D033B] border border-[#37023F]/50 p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:border-[#FFC107] hover:shadow-[0_10px_40px_rgba(55,2,63,0.3)] z-10 h-full flex flex-col items-center text-center">
                  
                  {/* Icon Circle */}
                  <div className="w-20 h-20 rounded-full bg-[#1A001F] border-2 border-[#FFC107] flex items-center justify-center text-[#FFC107] mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300 relative z-10">
                    {step.icon}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FFC107] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
             {/* Updated Button to include :active state for mobile responsiveness */}
             <Link href="/register" className="inline-block bg-[#FFC107] text-[#37023F] font-bold py-4 px-12 rounded-full text-lg hover:bg-[#37023F] hover:text-white active:bg-[#37023F] active:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,193,7,0.4)] hover:shadow-xl hover:-translate-y-1 active:shadow-xl active:-translate-y-1">
               Create Account Now
             </Link>
          </div>

        </div>
      </section>

      {/* --- PARTNERS & FUNDS --- */}
      <section className="py-12 md:py-16 bg-white overflow-hidden border-t border-gray-100">
        <div className="max-w-7xl mx-auto text-center mb-10 px-4"><h2 className="text-2xl md:text-3xl font-bold text-[#37023F] uppercase tracking-wide">Our Trusted Partners</h2><div className="w-20 md:w-24 h-1 bg-[#FFC107] mx-auto mt-4"></div></div>
        <div className="relative w-full overflow-hidden group">
           <div className="flex animate-scroll whitespace-nowrap w-max hover:[animation-play-state:paused] active:[animation-play-state:paused] items-center">
            {[...partners, ...partners].map((partner, index) => (
              <div key={index} className="relative flex-shrink-0 mx-6 md:mx-8 group/card">
                <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-2xl shadow-[0_2px_15px_rgba(0,0,0,0.05)] border border-gray-100 flex items-center justify-center p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-[#FFC107]/30 active:shadow-xl active:-translate-y-2 active:border-[#FFC107]/30">
                  <div className="relative w-full h-full"><Image src={partner.logo} alt={partner.name} fill className="object-contain" /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 px-4 md:px-20 bg-white text-[#333333] text-center border-t border-gray-100">
         <div className="max-w-4xl mx-auto relative z-10">
          <div className="mb-12"><h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#37023F] tracking-tight">Current Funds Availability</h2><p className="text-base md:text-lg opacity-80 max-w-2xl mx-auto leading-relaxed">We maintain transparency in our funding pool.</p></div>
          <div className="bg-[#37023F] text-white p-10 md:p-14 rounded-[2.5rem] shadow-[0_20px_50px_rgba(55,2,63,0.3)] border border-[#37023F] inline-block w-full md:w-auto relative">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-gray-300 mb-4 font-bold opacity-80">Total Available Pool</div>
              <div className="relative text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter flex justify-center items-center gap-2 tabular-nums">
                <span className="opacity-0 select-none">$5,250,000</span>
                <div className="absolute inset-0 flex justify-center items-center gap-2"><span>$</span><RollingNumber value={5250000} /></div>
              </div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm py-2 px-4 rounded-full text-sm font-medium text-[#FFC107] border border-white/10 relative z-10">Live Status: Updated Today</div>
            </div>
             <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('/scanlines.png')] bg-repeat z-0 mix-blend-overlay"></div>
          </div>
          <div className="mt-16">
            <p className="text-lg opacity-80 mb-6 font-medium">Interested in securing a portion of this fund?</p>
            <Link href="/contact" className="inline-block bg-[#FFC107] text-[#333333] font-bold py-4 px-12 rounded-full text-lg hover:bg-[#37023F] hover:text-white active:bg-[#37023F] active:text-white transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 active:shadow-2xl active:-translate-y-1">Apply For Funding</Link>
          </div>
        </div>
      </section>

    </main>
  );
}