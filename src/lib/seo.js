// The one address the site lives at. Every canonical URL, the sitemap and robots.txt
// are built from it, and public/.htaccess sends every other host here.
export const SITE_URL = "https://www.atcprocables.com";

// Metadata for one page: its own title and description, a canonical URL, and Open Graph
// tags that match the page (not one shared set for the whole site).
// `path` must end with "/" because the site uses trailingSlash: true.
// `keywords` (optional): the page's target keyword(s), as a string or array.
export function pageMeta({ title, description, path, keywords }) {
  return {
    title,
    description,
    ...(keywords && { keywords }),
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      siteName: "ATC Cable Pro",
      locale: "en_IN",
      type: "website",
    },
  };
}
