import type { MetadataRoute } from "next";
import { config } from "@/lib/config";
import { LEGAL_LAST_UPDATED, LEGAL_ROUTES } from "@/lib/legal";

const siteUrl = config.siteUrl;

// Everything under (app)/* and /onboarding requires a signed-in session and is
// marked noindex — only the public sign-in and legal pages are listed for crawlers.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/login`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...[LEGAL_ROUTES.privacy, LEGAL_ROUTES.terms].map((path) => ({
      url: `${siteUrl}${path}`,
      lastModified: new Date(LEGAL_LAST_UPDATED),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
