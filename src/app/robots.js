import { SITE_URL } from "@/lib/seo";

// Built into out/robots.txt on every export.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
