import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Sanity-managed redirects — fetched from CDN and cached briefly in-memory.
// Existing treatment/calculator redirects are baked into next.config.mjs.
//
// NOTE: this cache is a plain module-level variable, not Next's fetch-tag
// cache — saveRedirects()'s revalidateTag() call does NOT reach it. Keep
// CACHE_TTL short so admin-panel edits take effect quickly rather than
// relying on invalidation that doesn't exist for this cache.

type SanityRule = { source: string; destination: string; permanent: boolean };

let ruleCache: { at: number; rules: SanityRule[] } | null = null;
const CACHE_TTL = 300_000; // 5 minutes — matches SANITY_CACHE, keeps apicdn quota in check

async function loadSanityRules(): Promise<SanityRule[]> {
  if (ruleCache && Date.now() - ruleCache.at < CACHE_TTL) return ruleCache.rules;

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
  if (!projectId) return [];

  try {
    const query = encodeURIComponent(
      `*[_type == "redirectsConfig"][0]{rules[enabled == true]{source,destination,permanent}}`,
    );
    const path = `/v2024-01-01/data/query/${dataset}?query=${query}`;
    let res = await fetch(`https://${projectId}.apicdn.sanity.io${path}`);
    /* 402 = the plan's CDN request quota is spent. The API host has its own
     * separate quota, so retry there rather than dropping every redirect.
     * On 31 Dec 2026 this exact 402 silently disabled all 627 rules. */
    if (res.status === 402) {
      res = await fetch(`https://${projectId}.api.sanity.io${path}`);
    }
    if (!res.ok) return ruleCache?.rules ?? [];
    const data = (await res.json()) as { result?: { rules?: SanityRule[] } };
    const rules = data?.result?.rules ?? [];
    ruleCache = { at: Date.now(), rules };
    return rules;
  } catch {
    return ruleCache?.rules ?? [];
  }
}

const norm = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);

/* Puts a path into one comparable form before it is matched against a rule.
 * For an ASCII URL this is just norm(). For the 18 live rules whose source
 * is Gujarati or Hindi it is the whole ball game, because two things stop a
 * plain string compare from ever succeeding:
 *   - the browser sends the path percent-encoded, while the rule saved in
 *     Sanity holds raw Unicode, so "/gu/%E0%AA%AA..." never equalled
 *     "/gu/પીસીઓએસ";
 *   - the same Gujarati or Hindi text can be stored in two Unicode forms
 *     (NFC and NFD) that look identical on screen but compare unequal.
 * Both sides go through this, so either form of either side matches. Those
 * 18 rules had never once fired - they returned 404 from the day the
 * Next.js site replaced WordPress until this was fixed on 31 Dec 2026. */
function canon(p: string): string {
  let s = p;
  try {
    s = decodeURIComponent(s);
  } catch {
    /* a malformed %-escape: leave it as it came in rather than throwing */
  }
  try {
    s = s.normalize("NFC");
  } catch {
    /* normalize is universally available on this runtime; belt and braces */
  }
  return norm(s);
}

export async function middleware(request: NextRequest): Promise<NextResponse> {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto");
  // ponytail: proto === "http" force-redirect is disabled — on this
  // Cloudways Nginx->Varnish->Node chain, Varnish does not reliably forward
  // X-Forwarded-Proto: https through to Node, so every already-https request
  // was seen as "http" here and redirected to itself forever (outage
  // 2026-09-11). Re-enable only once Varnish's VCL is confirmed to forward
  // the header, or replace with a check that doesn't loop when the header
  // is simply wrong on this stack.
  if (host === "www.ivfclinic.com") {
    // Build the destination from scratch with a hardcoded public origin —
    // do NOT clone request.nextUrl and just swap the hostname. Behind the
    // Cloudways reverse proxy, request.nextUrl's protocol/port reflect what
    // the app itself was reached on internally (confirmed live: redirects
    // were pointing at "http://ivfclinic.com:3000", the container's internal
    // dev port, completely unreachable publicly) rather than the public
    // "https://ivfclinic.com" visitors actually use. Only the path and query
    // string come from the request; the origin is always the real one.
    // Same fix also covers plain-http requests (x-forwarded-proto: http) —
    // ivfclinic.com was serving full pages over http:// with no redirect
    // and no HSTS header.
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://ivfclinic.com");
    return NextResponse.redirect(url, 301);
  }

  const rawPathname = request.nextUrl.pathname;
  const pathname = norm(rawPathname);
  /* The decoded, NFC-normalised form of the same path - what rule sources
   * are compared against. Kept separate from `pathname`, which the
   * self-redirect guard below still uses for the destination check. */
  const canonPathname = canon(rawPathname);
  const rules = await loadSanityRules();

  for (const rule of rules) {
    if (!rule.source || !rule.destination) continue;
    if (canon(rule.source) !== canonPathname) continue;
    // A rule whose destination normalizes to the same path as its source
    // (e.g. "/x/" -> "/x") would just redirect a page to itself once
    // trailing slashes are normalized on both sides above — skip it rather
    // than issuing a pointless (and potentially looping) redirect.
    if (!/^https?:\/\//i.test(rule.destination) && canon(rule.destination) === canonPathname) continue;

    if (/^https?:\/\//i.test(rule.destination)) {
      return NextResponse.redirect(rule.destination, { status: rule.permanent ? 301 : 302 });
    }
    const url = request.nextUrl.clone();
    url.pathname = rule.destination;
    return NextResponse.redirect(url, { status: rule.permanent ? 301 : 302 });
  }

  // No redirect rule matched. We used to 308 a trailing-slash request (e.g.
  // "/some-real-page/") to its slash-less form here — but the hosting layer
  // in front of this app has its own trailing-slash handling that conflicts
  // with that redirect, turning it into a self-redirect loop
  // ("/x/" -> "/x/" -> "/x/" ...), which made the slash form of every page
  // unreachable. Since we don't control that layer, we no longer redirect
  // for this case: both "/some-real-page" and "/some-real-page/" now render
  // the same page directly (Next's router already resolves either form to
  // the same route). The page's own <link rel="canonical"> tag (already
  // present sitewide, pointing at the slash-less form) tells search engines
  // which URL is authoritative, so this doesn't reintroduce a duplicate-
  // content problem — it just stops depending on a redirect that was being
  // broken outside this app.
  const res = NextResponse.next();
  res.headers.set("x-pathname", pathname);
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico|assets|studio|api|admin|.*\\.).*)"],
};
