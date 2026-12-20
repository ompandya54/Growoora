import { SITE_URL } from "@/lib/seo";

// Served at /robots.txt. Everything is open to search engines, and AI search
// crawlers are named explicitly so Google AI / Gemini, ChatGPT, Perplexity,
// Claude and Copilot can read and cite the site.
const AI_CRAWLERS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Applebot",
  "Applebot-Extended",
];

// The admin inbox is private (it is also noindex and password protected).
const PRIVATE = ["/admin"];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: PRIVATE })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
