// src/app/news-and-articles/page.tsx

import NewsArticlesClient from "@/components/NewsArticlesClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "News & Articles | Stock Market Insights | Apka Fund",
  description: "Stay updated with the latest Pakistan Stock Exchange (PSX) news, expert investment articles, and Apka Fund company updates.",
  keywords: ["psx news", "investment articles", "stock market trends", "apka fund updates", "financial news pakistan", "business insights"],
  openGraph: {
    title: "News & Articles | Stock Market Insights | Apka Fund",
    description: "Your source for the latest financial news and expert investment analysis in Pakistan.",
    url: "https://apkafund.com/news-and-articles",
    siteName: "Apka Fund",
    images: [
      {
        url: "/slider-1.jpg",
        width: 1200,
        height: 630,
        alt: "Apka Fund News & Insights Hub",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  // Custom metadata fields for internal use
  other: {
    "focus-key-phrase": "Stock Market News Pakistan",
    "seo-key-phrase": "Investment Insights",
    "slug": "news-and-articles",
  }
};

export default function NewsPage() {
  return <NewsArticlesClient />;
}