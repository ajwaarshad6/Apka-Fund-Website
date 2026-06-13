import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://apkafund.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/", // Allow access to everything by default
      disallow: [
        "/login",            // prevent indexing secure portal
        "/register",         // prevent indexing sign-up flow
        "/forgot-password",  // prevent indexing recovery pages
        "/dashboard",        // prevent indexing user internal dashboard
        "/api",              // prevent indexing backend API routes
        "/_next",            // prevent indexing next.js build files
        "/admin",            // block admin areas
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}