import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://apkafund.com";

  // 1. Define your static routes
  // These are the pages that always exist and don't change often.
  const staticRoutes = [
    "", // Homepage
    "/about",
    "/associated-companies",
    "/board-of-directors",
    "/contact",
    "/team",
    "/faq",
    "/privacy-policy",
    "/terms-of-service",
    "/cookie-policy",
    "/regulatory-information",
    "/registered-agents",
    "/news-and-articles",
    // Services Main Hub
    "/services",
    // Individual Services
    "/services/advisory",
    "/services/compliance",
    "/services/corporate-finance",
    "/services/customer-support",
    "/services/digital-account-opening",
    "/services/equity-trading",
    "/services/online-trading",
    "/services/research",
    "/services/roshan-digital-account",
    "/services/sahulat-account",
  ];

  // 2. Define your dynamic article slugs
  // Ideally, you would fetch this from a database or a shared data file.
  // I have added the slugs from your News Page code here.
  const articleSlugs = [
    "psx-breaks-all-time-high",
    "top-5-sectors-2026",
    "apka-fund-new-mobile-app",
    "understanding-new-tax-laws",
    "gold-price-fluctuation-analysis",
    "beginners-guide-mutual-funds",
  ];

  // 3. Generate sitemap entries for static routes
  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8, // Homepage has highest priority
  }));

  // 4. Generate sitemap entries for dynamic articles
  const articleEntries: MetadataRoute.Sitemap = articleSlugs.map((slug) => ({
    url: `${baseUrl}/news-and-articles/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly", // Articles might be updated
    priority: 0.7,
  }));

  // 5. Combine and return
  return [...staticEntries, ...articleEntries];
}