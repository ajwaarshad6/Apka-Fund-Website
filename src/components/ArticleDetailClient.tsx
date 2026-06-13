"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  FaCalendarAlt, 
  FaUser, 
  FaArrowLeft, 
  FaFacebookF, 
  FaLinkedinIn, 
  FaShareAlt 
} from "react-icons/fa";
import { motion } from "framer-motion";

interface Article {
  id: number;
  title: string;
  category: string;
  date: string;
  image: string;
  content: string;
  imgAltText: string;
}

export default function ArticleDetailClient({ article }: { article: Article }) {
  
  // --- SHARE FUNCTIONALITY ---
  const handleShare = (platform: 'facebook' | 'linkedin' | 'native') => {
    if (typeof window === 'undefined') return;

    const currentUrl = window.location.href;
    const shareText = `Check out this article: ${article.title}`;

    if (platform === 'native' && navigator.share) {
      // Use native share (great for mobile)
      navigator.share({
        title: article.title,
        text: shareText,
        url: currentUrl,
      }).catch((error) => console.log('Error sharing', error));
      return;
    }

    let shareUrl = "";
    if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    } else if (platform === 'linkedin') {
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`;
    }

    // Open popup
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  // Helper to render markdown-like content
  const renderContent = (content: string) => {
    return content.split('\n').map((paragraph, idx) => {
      const p = paragraph.trim();
      if (!p) return <br key={idx} />;
      
      const parts = p.split(/(\*\*.*?\*\*)/g);
      
      return (
        <p key={idx} className="mb-4 text-gray-700 leading-relaxed text-lg">
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} className="text-[#37023F] font-bold">{part.slice(2, -2)}</strong>;
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <main className="min-h-screen bg-white pb-24">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#37023F] pt-32 pb-12 px-6 overflow-hidden">
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC107]/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto relative z-10 text-center">
          {/* Back Button */}
          <Link 
            href="/news-and-articles" 
            className="inline-flex items-center gap-2 text-white/70 hover:text-[#FFC107] transition-colors mb-8 bg-white/10 px-4 py-2 rounded-full text-sm backdrop-blur-sm"
          >
            <FaArrowLeft size={12} /> Back to News
          </Link>

          {/* Category Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-6"
          >
            <span className="bg-[#FFC107] text-[#37023F] px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-lg">
              {article.category}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight"
          >
            {article.title}
          </motion.h1>

          {/* Meta Data */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-6 text-white/80 text-sm md:text-base"
          >
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-[#FFC107]" />
              {article.date}
            </div>
            <div className="w-1.5 h-1.5 bg-[#FFC107] rounded-full hidden md:block"></div>
            <div className="flex items-center gap-2">
              <FaUser className="text-[#FFC107]" />
              By Editorial Team
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CONTENT CARD */}
      <div className="max-w-4xl mx-auto px-6 relative z-20 mt-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
        >
          {/* Featured Image */}
          <div className="relative w-full h-64 md:h-96">
            <Image 
              src={article.image} 
              alt={article.imgAltText}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Body Content */}
          <div className="p-8 md:p-12">
            <div className="prose prose-lg max-w-none text-gray-600">
              {renderContent(article.content)}
            </div>

            {/* Share Section */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
              
              {/* CLICKABLE SHARE TEXT - UPDATED FOR MOBILE */}
              <button 
                onClick={() => handleShare('native')}
                // Added 'active:text-[#FFC107]' and 'active:scale-95' for mobile tap feedback
                className="text-[#37023F] font-bold flex items-center gap-2 hover:text-[#FFC107] active:text-[#FFC107] active:scale-95 transition-all duration-200"
              >
                <FaShareAlt className="text-[#FFC107]" /> Share this article:
              </button>
              
              <div className="flex gap-4">
                {/* Facebook Share Button */}
                <button 
                  onClick={() => handleShare('facebook')}
                  className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-[#1877F2] hover:text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Share on Facebook"
                >
                  <FaFacebookF size={16} />
                </button>

                {/* LinkedIn Share Button */}
                <button 
                  onClick={() => handleShare('linkedin')}
                  className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-[#0A66C2] hover:text-white flex items-center justify-center transition-all duration-300"
                  aria-label="Share on LinkedIn"
                >
                  <FaLinkedinIn size={16} />
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>

    </main>
  );
}