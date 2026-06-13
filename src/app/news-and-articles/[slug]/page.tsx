// src/app/news-and-articles/[slug]/page.tsx

import ArticleDetailClient from "@/components/ArticleDetailClient";
import { Metadata } from "next";
import { notFound } from "next/navigation";

// --- DATA SOURCE ---
// defined at the top level so it can be used by both functions below
const articlesData = [
  {
    id: 1,
    title: "PSX Breaks All-Time High Records",
    category: "Market News",
    date: "Dec 14, 2025",
    image: "/slider-1.jpg",
    slug: "psx-breaks-all-time-high",
    seoTitle: "PSX Breaks All-Time High Records | Pakistan Stock Market News",
    metaDescription: "Read about the historic bullish trend in the Pakistan Stock Exchange as the KSE-100 index crosses 80,000 points.",
    imgAltText: "Graph showing PSX KSE-100 index reaching record highs",
    content: `
      The Pakistan Stock Exchange (PSX) witnessed a historic bullish trend today, crossing the 80,000 point barrier for the first time in its history. This momentous occasion marks a significant milestone for the country's economic landscape.

      Market analysts attribute this surge to increased foreign investment and positive economic indicators released by the State Bank earlier this week. The KSE-100 index opened strong and maintained momentum throughout the trading session.

      "This is a clear signal of investor confidence returning to the market," said a senior analyst. Sectors such as Cement, Fertilizer, and Technology led the rally, contributing over 60% of the day's gains.

      Looking ahead, experts suggest that if political stability continues, we may see the index testing even higher resistance levels in the coming quarter. However, traders are advised to exercise caution and diversify their portfolios.
    `
  },
  {
    id: 2,
    title: "Top 5 Sectors to Watch in 2026",
    category: "Investment Tips",
    date: "Dec 10, 2025",
    image: "/slider-2.jpg",
    slug: "top-5-sectors-2026",
    seoTitle: "Top 5 Investment Sectors in Pakistan for 2026",
    metaDescription: "Discover the best sectors for investment in Pakistan for 2026. Expert analysis on Tech, Energy, and more.",
    imgAltText: "Charts highlighting top performing sectors like technology and energy",
    content: `
      As we approach 2026, the investment landscape in Pakistan is shifting. Our analysts have identified five key sectors poised for massive growth.

      1. **Technology & IT Exports:** With the government's new freelance-friendly policies and a booming startup ecosystem, IT exports are expected to double.
      
      2. **Renewable Energy:** The solar energy sector is seeing unprecedented demand due to rising tariff rates. Companies manufacturing panels and inverters are "strong buys."

      3. **Agriculture:** Modern farming techniques and corporate farming initiatives are revitalizing this sector.
      
      4. **Banking:** High interest rates have bolstered banking profits, making them a safe haven for dividend seekers.
      
      5. **Textiles:** Despite challenges, the textile sector remains the backbone of exports and is showing signs of recovery with new European contracts.
    `
  },
  {
    id: 3,
    title: "Apka Fund Launches New Mobile App",
    category: "Company Updates",
    date: "Dec 05, 2025",
    image: "/slider-3.jpg",
    slug: "apka-fund-new-mobile-app",
    seoTitle: "Apka Fund Launches New Trading App | Mobile Stock Trading",
    metaDescription: "Apka Fund launches its state-of-the-art mobile trading app. Trade stocks on the go with our secure platform.",
    imgAltText: "Smartphone displaying the new Apka Fund trading application interface",
    content: `
      We are thrilled to announce the launch of the "Apka Fund Pro" mobile app, designed to bring the stock market to your fingertips. 
      
      After months of beta testing and user feedback, our new app features biometric login, real-time data streaming, and 1-click trade execution. We understand that in the fast-paced world of trading, every second counts.

      **Key Features:**
      - Instant Deposit & Withdrawal
      - Live PSX Heatmaps
      - Personalized Portfolio Analytics
      - 24/7 Chat Support

      Download it today from the App Store or Google Play Store and start your journey towards financial freedom.
    `
  },
  {
    id: 4,
    title: "Understanding the New Tax Laws",
    category: "Regulatory",
    date: "Nov 28, 2025",
    image: "/slider-1.jpg",
    slug: "understanding-new-tax-laws",
    seoTitle: "Capital Gains Tax on Shares in Pakistan 2025 Guide",
    metaDescription: "Learn how the new FBR tax laws impact your stock market profits. A complete guide to Capital Gains Tax (CGT).",
    imgAltText: "Calculator and tax documents illustrating new FBR tax laws",
    content: `
      The Federal Board of Revenue (FBR) has recently updated the Capital Gains Tax (CGT) slabs for the fiscal year. It is crucial for investors to understand these changes to calculate their net profits accurately.

      **The Changes:**
      Previously, holding shares for more than 2 years significantly reduced your tax liability. The new amendment has adjusted these timelines. Short-term gains (holdings less than 6 months) are now taxed at a higher flat rate.

      **Impact on Traders:**
      Day traders will need to account for this higher tax in their profit margins. However, long-term investors are largely unaffected, encouraging a "buy and hold" strategy which promotes market stability.

      We recommend consulting with your tax advisor to file your returns correctly this year.
    `
  },
  {
    id: 5,
    title: "Why Gold Prices are Fluctuating",
    category: "Market News",
    date: "Nov 20, 2025",
    image: "/slider-2.jpg",
    slug: "gold-price-fluctuation-analysis",
    seoTitle: "Gold Price Analysis Pakistan | Market Trends",
    metaDescription: "Why are gold prices fluctuating? Expert analysis on global trends and their impact on the local gold market.",
    imgAltText: "Gold bars and coins with a fluctuating trend line in background",
    content: `
      Global geopolitical tensions and shifts in the US Dollar index have caused significant volatility in the local gold market. 
      
      Gold has always been considered a hedge against inflation in Pakistan. Recently, the price per tola touched a new peak before correcting downwards. 

      **Global Factors:**
      - Federal Reserve Interest Rate decisions.
      - Central Banks accumulating gold reserves.
      
      **Local Factors:**
      - Currency devaluation.
      - Wedding season demand.

      Our analysts predict that gold will remain volatile in the short term but maintains its bullish trend for the long-term horizon.
    `
  },
  {
    id: 6,
    title: "Beginner's Guide to Mutual Funds",
    category: "Investment Tips",
    date: "Nov 15, 2025",
    image: "/slider-3.jpg",
    slug: "beginners-guide-mutual-funds",
    seoTitle: "How to Invest in Mutual Funds Pakistan | Beginner Guide",
    metaDescription: "A step-by-step guide to investing in mutual funds in Pakistan. Low risk investment options for beginners.",
    imgAltText: "Plant growing from coins representing mutual fund growth",
    content: `
      If the volatility of the stock market scares you, Mutual Funds offer a safer, professionally managed entry point into the world of investing.

      **What is a Mutual Fund?**
      It is a pool of money collected from many investors to invest in securities like stocks, bonds, and money market instruments. Professional fund managers handle the investments for you.

      **Types of Funds:**
      1. **Equity Funds:** Invest primarily in stocks (Higher Risk, Higher Reward).
      2. **Money Market Funds:** Invest in safe government securities (Lower Risk, Stable Return).
      3. **Islamic Funds:** Invest only in Shariah-compliant businesses.

      Apka Fund offers a variety of mutual funds tailored to your risk appetite. Contact us today to start your SIP (Systematic Investment Plan).
    `
  }
];

// --- TYPE DEFINITION ---
type Props = {
  params: Promise<{ slug: string }>
}

// --- 1. GENERATE METADATA FOR SEO ---
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Await the params here (Next.js 15 Requirement)
  const { slug } = await params;
  
  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    openGraph: {
      title: article.seoTitle,
      description: article.metaDescription,
      images: [article.image],
    },
  };
}

// --- 2. THE PAGE COMPONENT ---
export default async function ArticleDetailPage({ params }: Props) {
  // Await the params here (Next.js 15 Requirement)
  const { slug } = await params;

  // Find the article matching the slug from the URL
  const article = articlesData.find((a) => a.slug === slug);

  // If no article found, show 404
  if (!article) {
    notFound();
  }

  // Pass data to Client Component
  return <ArticleDetailClient article={article} />;
}