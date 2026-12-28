const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "NexusAI",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  title: "NexusAI — AI-Powered Customer Support That Scales With You",
  description:
    "NexusAI answers repetitive customer questions from your own help content and hands complex conversations to your team. A concept project built with Next.js.",
  shortDescription:
    "AI customer support that answers from your own help content. A concept project built with Next.js.",
  locale: "en_US",
  language: "en",
  themeColor: { light: "#ffffff", dark: "#0a0a0a" },
  brandColor: "#7c3aed",
  lastUpdated: "2026-12-28", // Only update when the content actually changes.
  sameAs: [] as string[], // Add your real profile URLs here.
} as const;

export const absoluteUrl = (path = "/") =>
  new URL(path, siteConfig.url).toString();
