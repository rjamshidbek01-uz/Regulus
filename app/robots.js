import { SITE_URL } from "../lib/site";

// Public pages may be indexed; signed-in areas and the API are of no use in search results.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/learn", "/practice", "/review", "/dictionary", "/leaderboard", "/profile", "/tutor", "/courses", "/alphabet", "/reset"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
