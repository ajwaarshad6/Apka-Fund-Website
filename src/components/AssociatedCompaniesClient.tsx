"use client";

// 1. Import 'Variants' type here
import { motion, useInView, useMotionValue, useTransform, animate, Variants } from "framer-motion";
import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  FaBuilding, FaHandshake, FaChartLine, FaGlobe, 
  FaLandmark, FaShieldAlt, FaBriefcase, FaArrowRight 
} from "react-icons/fa";

// --- HELPER COMPONENT: Animated Counter ---
function StatCounter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  
  const numberMatch = value.match(/[\d,.]+/);
  if (!numberMatch) {
    return <span>{value}</span>; 
  }

  const numberString = numberMatch[0];
  const numericValue = parseFloat(numberString.replace(/,/g, ''));
  const prefix = value.split(numberString)[0];
  const suffix = value.split(numberString).slice(1).join("");

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (numberString.includes('.')) {
        return latest.toFixed(1);
    }
    return Math.round(latest).toLocaleString();
  });

  useEffect(() => {
    if (isInView) {
      animate(count, numericValue, { duration: 2.5, ease: "circOut" });
    }
  }, [isInView, numericValue, count]);

  return (
    <span ref={ref} className="inline-flex">
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

// --- DUMMY DATA ---
// UPDATED: Added 'profileUrl' to each partner
const partners = [
  {
    id: 1,
    name: "Pakistan Stock Exchange",
    type: "Strategic Partner",
    desc: "The core platform for all our equity trading activities.",
    icon: FaLandmark,
    color: "bg-green-100 text-green-600",
    profileUrl: "https://www.psx.com.pk" // Example URL
  },
  {
    id: 2,
    name: "SECP",
    type: "Regulatory Body",
    desc: "Ensuring full compliance and transparency in all operations.",
    icon: FaShieldAlt,
    color: "bg-blue-100 text-blue-600",
    profileUrl: "https://www.secp.gov.pk"
  },
  {
    id: 3,
    name: "CDC Pakistan",
    type: "Custodial Service",
    desc: "Secure depository services for safeguarding client assets.",
    icon: FaBriefcase,
    color: "bg-purple-100 text-purple-600",
    profileUrl: "https://www.cdcpakistan.com"
  },
  {
    id: 4,
    name: "Global FinTech Ltd",
    type: "Tech Provider",
    desc: "Powering our low-latency trading infrastructure.",
    icon: FaGlobe,
    color: "bg-indigo-100 text-indigo-600",
    profileUrl: "#"
  },
  {
    id: 5,
    name: "Alpha Analytics",
    type: "Research Partner",
    desc: "Providing deep-dive data analysis and market forecasts.",
    icon: FaChartLine,
    color: "bg-red-100 text-red-600",
    profileUrl: "#"
  },
  {
    id: 6,
    name: "Urban Developers",
    type: "Real Estate",
    desc: "Partnering for REITs and property investment portfolios.",
    icon: FaBuilding,
    color: "bg-orange-100 text-orange-600",
    profileUrl: "#"
  },
  {
    id: 7,
    name: "Trust Horizon",
    type: "Advisory",
    desc: "Collaborating on wealth management strategies.",
    icon: FaHandshake,
    color: "bg-teal-100 text-teal-600",
    profileUrl: "#"
  }
];

// 2. Explicitly type the variants using 'Variants'
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

// 3. Explicitly type the variants using 'Variants'
const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0, 
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function AssociatedCompaniesClient() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative bg-[#37023F] py-24 px-6 overflow-hidden min-h-[50vh] flex items-center">
        
        <div className="absolute inset-0 z-0">
           <Image 
             src="/slider-2.jpg" 
             alt="Associated Companies Background" 
             fill 
             className="object-cover opacity-40" 
             priority
           />
           <div className="absolute inset-0 bg-[#37023F]/70 mix-blend-multiply"></div>
        </div>

        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC107]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 z-0"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 z-0"></div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block mb-4 p-2 px-4 rounded-full border border-[#FFC107]/30 bg-[#FFC107]/10 backdrop-blur-sm"
          >
             <span className="text-[#FFC107] font-bold text-xs uppercase tracking-[0.2em]">Our Network</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-lg"
          >
            Associated <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC107] to-yellow-200">Companies</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed drop-shadow-md"
          >
            We believe in the power of collaboration. Our network of strategic partners and associated companies enables us to deliver world-class financial solutions.
          </motion.p>
        </div>
      </section>

      {/* --- COMPANIES GRID --- */}
      <section className="max-w-7xl mx-auto px-6 mt-20 relative z-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {partners.map((partner) => (
            <motion.div
              key={partner.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${partner.color} transition-transform group-hover:scale-110`}>
                   <partner.icon />
                </div>
                <div className="bg-gray-50 px-3 py-1 rounded-full border border-gray-200">
                   <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{partner.type}</span>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-[#37023F] mb-3 group-hover:text-[#FFC107] transition-colors">
                {partner.name}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {partner.desc}
              </p>
              
              <div className="w-full h-px bg-gray-100 mb-6"></div>
              
              {/* UPDATED: Changed button to Link for clickable functionality */}
              <Link 
                href={partner.profileUrl} 
                className="flex items-center gap-2 text-sm font-bold text-[#37023F] hover:text-[#FFC107] transition-colors"
              >
                  View Profile <FaArrowRight size={12} />
              </Link>
            </motion.div>
          ))}
          
          {/* "BECOME A PARTNER" CARD */}
          <motion.div
            variants={itemVariants}
            whileTap={{ scale: 0.95 }}
            className="bg-[#37023F] rounded-3xl p-8 shadow-xl flex flex-col justify-center items-center text-center relative overflow-hidden group border border-[#FFC107]/20"
          >
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            
            <div className="w-16 h-16 rounded-full bg-[#FFC107]/20 flex items-center justify-center text-[#FFC107] text-2xl mb-6 relative z-10 group-hover:scale-110 transition-transform">
               <FaHandshake />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2 relative z-10">Join Our Network</h3>
            <p className="text-white/60 text-sm mb-8 relative z-10">
              Interested in collaborating with Apka Fund? Let's build the future together.
            </p>
            
            <Link href="/contact" className="relative z-10">
              <button className="bg-[#FFC107] text-[#37023F] font-bold py-3 px-8 rounded-full hover:bg-white transition-all shadow-lg hover:shadow-xl">
                Contact Us
              </button>
            </Link>
          </motion.div>

        </motion.div>
      </section>

      {/* --- STATISTICS STRIP --- */}
      <section className="max-w-7xl mx-auto px-6 mt-20 mb-10">
        <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-gray-200 flex flex-col md:flex-row justify-around items-center gap-8 text-center">
           <div>
              <h4 className="text-4xl font-black text-[#37023F] flex justify-center">
                <StatCounter value="50+" />
              </h4>
              <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mt-1">Corporate Partners</p>
           </div>
           
           <div className="hidden md:block w-px h-16 bg-gray-200"></div>
           
           <div>
              <h4 className="text-4xl font-black text-[#37023F] flex justify-center">
                <StatCounter value="12" />
              </h4>
              <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mt-1">Global Alliances</p>
           </div>
           
           <div className="hidden md:block w-px h-16 bg-gray-200"></div>
           
           <div>
              <h4 className="text-4xl font-black text-[#37023F] flex justify-center">
                <StatCounter value="$5B+" />
              </h4>
              <p className="text-gray-500 text-sm font-medium uppercase tracking-wider mt-1">Joint Assets</p>
           </div>
        </div>
      </section>

    </main>
  );
}