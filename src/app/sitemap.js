import { servicesData } from "@/data/services";
import { SITE_URL } from "@/lib/seo";

// Served at /sitemap.xml. Add new public pages here.
export default function sitemap() {
  const now = new Date();
  const pages = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/work", priority: 0.9, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/process", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    { path: "/gandhinagar", priority: 0.9, changeFrequency: "monthly" },
    { path: "/printigo", priority: 0.9, changeFrequency: "monthly" },
    ...servicesData.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8, changeFrequency: "monthly" })),
    { path: "/printigo/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  ];
  return pages.map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
    lastModified: now,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
