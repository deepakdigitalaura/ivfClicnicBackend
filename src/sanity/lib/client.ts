import { createClient, type SanityClient } from "next-sanity";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const apiVersion = "2024-01-01";

function makeClient(extra?: Record<string, unknown>): SanityClient | null {
  if (!projectId) return null;
  return createClient({ projectId, dataset, apiVersion, useCdn: true, ...extra });
}

export const client = makeClient() as SanityClient;

/* The same project, read through api.sanity.io instead of apicdn.sanity.io.
 * The CDN host and the API host have SEPARATE request quotas, so this is the
 * way back in when the CDN quota runs out. It is slower and uncached at the
 * edge, so it is only used as a fallback, never as the default. */
export const directClient = makeClient({ useCdn: false }) as SanityClient;

/* True for the 402 the CDN returns once the plan's CDN request quota is
 * spent: {"error":"plan_limit_reached","message":"API CDN Requests quota
 * limit reached..."}. On 31 Dec 2026 this single error took every piece of
 * Sanity content off the live site - 333 blog posts 404'd, /blogs and /press
 * rendered empty, sitemap.xml fell from 521 URLs to 180 and all 627 redirect
 * rules stopped firing - because each caller simply swallowed it and
 * returned nothing. */
export function isCdnQuotaError(err: unknown): boolean {
  const e = err as { statusCode?: number; response?: { statusCode?: number }; message?: string };
  if (e?.statusCode === 402 || e?.response?.statusCode === 402) return true;
  const m = typeof e?.message === "string" ? e.message : "";
  return m.includes("plan_limit_reached") || m.includes("quota limit reached");
}
export const previewClient = makeClient({
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
}) as SanityClient;
