import { z } from "zod";

// Parsed once, at import time, so a missing or malformed env var crashes the
// process at boot instead of surfacing later as a null Supabase client or a
// `!`-asserted undefined deep in a request handler.
const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SENTRY_DSN: z.string().url().optional(),
  // Aqlyn Folio report server; the browser loads its viewer.js from here.
  NEXT_PUBLIC_FOLIO_REPORTS_URL: z.string().url().optional(),
  // Shown on the privacy and terms pages as the way to reach the operator.
  NEXT_PUBLIC_CONTACT_EMAIL: z.string().email().optional(),
}).refine(
  (env) => process.env.NODE_ENV !== "production" || env.NEXT_PUBLIC_SITE_URL !== undefined,
  { path: ["NEXT_PUBLIC_SITE_URL"], message: "required in production" },
).refine(
  (env) => process.env.NODE_ENV !== "production" || env.NEXT_PUBLIC_CONTACT_EMAIL !== undefined,
  { path: ["NEXT_PUBLIC_CONTACT_EMAIL"], message: "required in production" },
);

function loadConfig() {
  // Each key must be referenced literally: Next.js inlines `process.env.NEXT_PUBLIC_*`
  // into the browser bundle only by exact match, and `process.env` itself is empty there.
  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN || undefined,
    NEXT_PUBLIC_FOLIO_REPORTS_URL: process.env.NEXT_PUBLIC_FOLIO_REPORTS_URL || undefined,
    NEXT_PUBLIC_CONTACT_EMAIL: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
  });
  if (!parsed.success) {
    throw new Error(`Invalid environment configuration:\n${parsed.error.issues.map((issue) => `- ${issue.path.join(".")}: ${issue.message}`).join("\n")}`);
  }

  const env = parsed.data;
  return Object.freeze({
    supabaseUrl: env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseAnonKey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    siteUrl: env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    sentryDsn: env.NEXT_PUBLIC_SENTRY_DSN,
    // No trailing slash, so callers can append "/api/...".
    folioReportsUrl: env.NEXT_PUBLIC_FOLIO_REPORTS_URL?.replace(/\/+$/, ""),
    // Dev-only fallback; production refuses to boot without a real address.
    contactEmail: env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@example.com",
    isProduction: process.env.NODE_ENV === "production",
  });
}

export const config = loadConfig();
