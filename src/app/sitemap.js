import { products } from "@/data/site";
import { SITE_URL } from "@/lib/seo";

// Built into out/sitemap.xml on every export, so it always lists the pages that exist.
export const dynamic = "force-static";

export default function sitemap() {
  const pages = [
    { path: "/", priority: 1.0 },
    { path: "/about/", priority: 0.8 },
    { path: "/products/", priority: 0.8 },
    { path: "/catalogue/", priority: 0.8 },
    { path: "/certifications/", priority: 0.8 },
    { path: "/contact/", priority: 0.8 },
    { path: "/copper-wire-for-house-wiring/", priority: 0.8 },
    { path: "/privacy/", priority: 0.3 },
    ...products.map((p) => ({ path: `/products/${p.slug}/`, priority: 0.7 })),
  ];
  return pages.map(({ path, priority }) => ({
    url: SITE_URL + path,
    changeFrequency: "daily",
    priority,
  }));
}
