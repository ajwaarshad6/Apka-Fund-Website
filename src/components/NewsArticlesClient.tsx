"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  FaSearch, FaCalendarAlt, FaTag, FaArrowRight, FaRegNewspaper,
  FaPaperPlane, FaSpinner, FaCheck, FaExclamationCircle, FaUserFriends 
} from "react-icons/fa";

// --- DUMMY DATA ---
const articles = [
  {
    id: 1,
    title: "PSX Breaks All-Time High Records",
    category: "Market News",
    date: "Dec 14, 2025",
    image: "/slider-1.jpg", 
    excerpt: "The Pakistan Stock Exchange (PSX) witnessed a historic bullish trend today, crossing the 80,000 point barrier for the first time.",
    slug: "psx-breaks-all-time-high",
    seoTitle: "PSX Breaks All-Time High Records | Pakistan Stock Market News",
    metaDescription: "Read about the historic bullish trend in the Pakistan Stock Exchange as the KSE-100 index crosses 80,000 points.",
    seoKeywords: ["psx record high", "kse-100 index", "pakistan stock market news"],
    imgAltText: "Graph showing PSX KSE-100 index reaching record highs"
  },
  {
    id: 2,
    title: "Top 5 Sectors to Watch in 2026",
    category: "Investment Tips",
    date: "Dec 10, 2025",
    image: "/slider-2.jpg",
    excerpt: "From Technology to Renewable Energy, our analysts break down the sectors poised for massive growth in the coming fiscal year.",
    slug: "top-5-sectors-2026",
    seoTitle: "Top 5 Investment Sectors in Pakistan for 2026",
    metaDescription: "Discover the best sectors for investment in Pakistan for 2026. Expert analysis on Tech, Energy, and more.",
    seoKeywords: ["investment tips pakistan", "best sectors 2026", "stock market predictions"],
    imgAltText: "Charts highlighting top performing sectors like technology and energy"
  },
  {
    id: 3,
    title: "Apka Fund Launches New Mobile App",
    category: "Company Updates",
    date: "Dec 05, 2025",
    image: "/slider-3.jpg",
    excerpt: "We are thrilled to announce the launch of our new, user-friendly mobile trading app, available now on iOS and Android.",
    slug: "apka-fund-new-mobile-app",
    seoTitle: "Apka Fund Launches New Trading App | Mobile Stock Trading",
    metaDescription: "Apka Fund launches its state-of-the-art mobile trading app. Trade stocks on the go with our secure platform.",
    seoKeywords: ["apka fund app", "mobile trading pakistan", "stock trading app launch"],
    imgAltText: "Smartphone displaying the new Apka Fund trading application interface"
  },
  {
    id: 4,
    title: "Understanding the New Tax Laws",
    category: "Regulatory",
    date: "Nov 28, 2025",
    image: "/slider-1.jpg",
    excerpt: "A comprehensive guide to how the latest FBR tax amendments affect capital gains tax for stock market investors.",
    slug: "understanding-new-tax-laws",
    seoTitle: "Capital Gains Tax on Shares in Pakistan 2025 Guide",
    metaDescription: "Learn how the new FBR tax laws impact your stock market profits. A complete guide to Capital Gains Tax (CGT).",
    seoKeywords: ["cgt pakistan", "stock market tax", "fbr tax laws 2025"],
    imgAltText: "Calculator and tax documents illustrating new FBR tax laws"
  },
  {
    id: 5,
    title: "Why Gold Prices are Fluctuating",
    category: "Market News",
    date: "Nov 20, 2025",
    image: "/slider-2.jpg",
    excerpt: "Global geopolitical tensions are causing volatility in the gold market. Here is what local investors need to know.",
    slug: "gold-price-fluctuation-analysis",
    seoTitle: "Gold Price Analysis Pakistan | Market Trends",
    metaDescription: "Why are gold prices fluctuating? Expert analysis on global trends and their impact on the local gold market.",
    seoKeywords: ["gold price pakistan", "commodity market", "investment news"],
    imgAltText: "Gold bars and coins with a fluctuating trend line in background"
  },
  {
    id: 6,
    title: "Beginner's Guide to Mutual Funds",
    category: "Investment Tips",
    date: "Nov 15, 2025",
    image: "/slider-3.jpg",
    excerpt: "New to investing? Learn the basics of mutual funds and how they offer a safer entry point into the financial markets.",
    slug: "beginners-guide-mutual-funds",
    seoTitle: "How to Invest in Mutual Funds Pakistan | Beginner Guide",
    metaDescription: "A step-by-step guide to investing in mutual funds in Pakistan. Low risk investment options for beginners.",
    seoKeywords: ["mutual funds pakistan", "beginner investment", "safe investment options"],
    imgAltText: "Plant growing from coins representing mutual fund growth"
  }
];

const categories = ["All", "Market News", "Investment Tips", "Company Updates", "Regulatory"];

// --- ANIMATION VARIANTS ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 0.4 } 
  }
};

export default function NewsArticlesClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  
  // --- SUBSCRIPTION STATE ---
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [subscriberCount, setSubscriberCount] = useState("12,450"); 

  useEffect(() => {
    const randomCount = Math.floor(Math.random() * (15000 - 12000 + 1) + 12000);
    setSubscriberCount(randomCount.toLocaleString());
  }, []);

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === "All" || article.category === activeCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- HANDLE SUBSCRIBE ---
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
      setSubscriberCount(prev => (parseInt(prev.replace(/,/g, '')) + 1).toLocaleString());
      setTimeout(() => setStatus("idle"), 3000);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-gray-50 font-sans pb-20">
      
      {/* --- HERO SECTION --- */}
      <section className="relative bg-[#37023F] py-24 px-6 overflow-hidden min-h-[40vh] flex items-center">
        <div className="absolute inset-0 z-0">
           <Image 
             src="/slider-1.jpg" 
             alt="News and Articles" 
             fill 
             className="object-cover opacity-30" 
             priority
           />
           <div className="absolute inset-0 bg-[#37023F]/80 mix-blend-multiply"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center relative z-10 pt-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block mb-4 p-2 px-4 rounded-full border border-[#FFC107]/30 bg-[#FFC107]/10 backdrop-blur-sm"
          >
             <span className="text-[#FFC107] font-bold text-xs uppercase tracking-[0.2em]">Insights & Updates</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-lg"
          >
            News & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFC107] to-yellow-200">Articles</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed drop-shadow-md"
          >
            Stay ahead of the curve with the latest market trends, expert analysis, and company announcements.
          </motion.p>
        </div>
      </section>

      {/* --- FILTER & SEARCH BAR --- */}
      <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4">
           
           <div className="w-full md:w-auto flex flex-wrap justify-center md:justify-start gap-2">
             {categories.map((cat) => (
               <button
                 key={cat}
                 onClick={() => setActiveCategory(cat)}
                 className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${
                   activeCategory === cat 
                     ? "bg-[#37023F] text-white shadow-md" 
                     : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                 }`}
               >
                 {cat}
               </button>
             ))}
           </div>

           <div className="w-full md:w-80 relative">
             <input 
               type="text" 
               placeholder="Search articles..."
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               className="w-full pl-10 pr-4 py-3 rounded-full border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FFC107] text-gray-700 text-sm shadow-sm"
             />
             <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
           </div>
        </div>
      </section>

      {/* --- ARTICLES GRID --- */}
      <section className="max-w-7xl mx-auto px-6 mt-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => (
                <motion.div
                  layout
                  key={article.id}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 group flex flex-col h-full"
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image 
                      src={article.image} 
                      alt={article.imgAltText || article.title}
                      fill 
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-[#FFC107] text-[#37023F] text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
                      <FaTag size={10} /> {article.category}
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-gray-400 text-xs mb-3 font-medium">
                      <FaCalendarAlt /> {article.date}
                    </div>
                    
                    <h3 className="text-xl font-bold text-[#37023F] mb-3 leading-tight group-hover:text-[#FFC107] transition-colors">
                      {article.title}
                    </h3>
                    
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                    <div className="mt-auto">
                        <Link href={`/news-and-articles/${article.slug}`} className="block w-full" style={{ WebkitTapHighlightColor: "transparent" }}>
                          <motion.div 
                            initial={{ backgroundColor: "#ffffff", color: "#37023F" }}
                            whileHover={{ backgroundColor: "#37023F", color: "#ffffff" }}
                            whileTap={{ scale: 0.96, backgroundColor: "#37023F", color: "#ffffff" }}
                            transition={{ duration: 0.1 }}
                            className="w-full py-3 rounded-xl border-2 border-[#37023F] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer select-none"
                          >
                            Read More <FaArrowRight size={12} />
                          </motion.div>
                        </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                 <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                   <FaRegNewspaper size={30} />
                 </div>
                 <h3 className="text-2xl font-bold text-gray-400">No articles found</h3>
                 <p className="text-gray-400 mt-2">Try adjusting your search criteria.</p>
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        {filteredArticles.length > 0 && (
          <div className="text-center mt-16">
            <button className="text-gray-500 font-bold text-sm border-b-2 border-gray-300 hover:border-[#FFC107] hover:text-[#37023F] transition-all pb-1">
              Load More Articles
            </button>
          </div>
        )}
      </section>

      {/* --- NEWSLETTER CTA --- */}
      <section className="max-w-4xl mx-auto px-6 mt-24">
        <div className="bg-[#37023F] rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-2xl">
           <div className="relative z-10">
             <h2 className="text-3xl font-bold text-white mb-4">Never Miss an Update</h2>
             <p className="text-white/70 mb-8 max-w-lg mx-auto">
               Subscribe to our newsletter and get the latest market insights delivered directly to your inbox.
             </p>
             
             <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col md:flex-row gap-4 relative">
               <div className="flex-grow relative">
                 <input 
                   type="email" 
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   disabled={status === "loading" || status === "success"}
                   placeholder="Enter your email address" 
                   className={`w-full px-6 py-4 rounded-full bg-white/10 border text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#FFC107] backdrop-blur-sm transition-colors
                     ${status === "error" ? "border-red-500 ring-1 ring-red-500" : "border-white/20"}
                     ${status === "success" ? "border-green-500 ring-1 ring-green-500 text-green-300" : ""}
                   `}
                 />
                 
                 {/* --- FIXED MESSAGE CONTAINER --- */}
                 {/* - Mobile: mt-3 text-center (Sits below input, pushes button down)
                     - Desktop: absolute -bottom-6 (Floats below input, no push) 
                 */}
                 <div className="mt-3 text-center md:absolute md:left-6 md:-bottom-6 md:mt-0 md:text-left text-xs font-bold h-4">
                   <AnimatePresence mode="wait">
                     {status === "success" && (
                       <motion.span 
                         initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                         className="text-green-400 flex items-center justify-center md:justify-start gap-1"
                       >
                         <FaCheck size={10} /> Subscribed successfully!
                       </motion.span>
                     )}
                     {status === "error" && (
                       <motion.span 
                         initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                         className="text-red-400 flex items-center justify-center md:justify-start gap-1"
                       >
                         <FaExclamationCircle size={10} /> Please enter a valid email.
                       </motion.span>
                     )}
                   </AnimatePresence>
                 </div>
               </div>

               <button 
                 type="submit"
                 disabled={status === "loading" || status === "success"}
                 className={`font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center gap-2 min-w-[140px]
                   ${status === "success" 
                      ? "bg-green-500 text-white cursor-default" 
                      : "bg-[#FFC107] text-[#37023F] hover:bg-white"}
                 `}
               >
                 {status === "loading" ? (
                   <FaSpinner className="animate-spin" />
                 ) : status === "success" ? (
                   <><FaCheck /> Joined</>
                 ) : (
                   "Subscribe"
                 )}
               </button>
             </form>

             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 1 }}
               className="mt-8 flex items-center justify-center gap-2 text-white/50 text-sm"
             >
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-white/10 border border-[#37023F] flex items-center justify-center text-[8px] text-white">
                       <FaUserFriends />
                    </div>
                  ))}
                </div>
                <p>
                  Join <span className="font-bold text-[#FFC107]">{subscriberCount}</span> other people.
                </p>
             </motion.div>

           </div>
           
           <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#FFC107] rounded-full blur-[100px] opacity-20"></div>
           <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20"></div>
        </div>
      </section>

    </main>
  );
}