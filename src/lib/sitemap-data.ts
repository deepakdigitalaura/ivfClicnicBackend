import type { MetadataRoute } from "next";
import { SITE } from "@/lib/seo";
import { TREATMENTS_REGISTRY } from "@/lib/treatments";
import { DOCTORS } from "@/lib/doctors";
import { CITIES, CENTRES, cityHref, centreHref } from "@/lib/locations";
import { SERVICE_CONTENT } from "@/lib/womens-health";
import { pressHref } from "@/lib/press";
import { getPressClippings } from "@/lib/press-sanity";
import { CALCULATOR_SLUGS } from "@/lib/calculators";
import { allCityTreatmentSlugs } from "@/lib/city-treatment";
import { getSitemapConfig, getSanityPublishedBlogSlugs } from "@/sanity/lib/fetch";
import { STATIC_ROUTES } from "@/lib/static-routes.generated";

/* Paths that have NO page.tsx of their own — they are served by a dynamic
 * route (the policy pages all come from /[slug]) so the generator cannot see
 * them. Every page that DOES have a file on disk is picked up automatically
 * by STATIC_ROUTES (scripts/gen-static-routes.mjs) — do not add those here. */
const STATIC_PATHS = [
  "/privacy-policy", "/refund-policy", "/terms-of-service", "/cookie-policy",
  /* The HTML sitemap. Served by /[slug] like the policy pages, so the route
   * generator cannot see it. It returns 200, self-canonicals and was picking
   * up Search Console impressions while absent from sitemap.xml. */
  "/sitemap",
];

export async function getSitemapEntries(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;
  const paths = new Set<string>([...STATIC_ROUTES, ...STATIC_PATHS]);

  for (const ref of Object.values(TREATMENTS_REGISTRY)) {
    if (ref.href.startsWith("/") && !ref.href.includes("#")) paths.add(ref.href);
  }
  for (const slug of Object.keys(SERVICE_CONTENT)) paths.add(`/services/${slug}`);
  /* City treatment pages — /icsi-treatment-in-mumbai and the rest. Without
   * this they are live but absent from the sitemap, so Google has no list
   * of them and nothing on the site links to them yet. */
  for (const slug of allCityTreatmentSlugs()) paths.add(`/${slug}`);
  for (const d of DOCTORS) paths.add(`/doctors/${d.slug}`);
  try {
    const pressClippings = await getPressClippings();
    for (const c of pressClippings) paths.add(pressHref(c.slug));
  } catch {
    // Sanity unreachable — sitemap just omits press articles for this run.
  }
  for (const slug of CALCULATOR_SLUGS) paths.add(`/calculators/${slug}`);
  for (const c of CITIES) {
    if (c.built) {
      const href = cityHref(c.slug);
      if (href) paths.add(href);
    }
  }
  for (const c of CENTRES) {
    if (c.built) paths.add(centreHref(c));
  }
  try {
    const blogSlugs = await getSanityPublishedBlogSlugs();
    for (const b of blogSlugs) {
      if (b.slug) paths.add(`/blogs/${b.slug}`);
    }
  } catch { /* best-effort — sitemap still returns everything else */ }

  const sitemapCfg = await getSitemapConfig();
  const excluded = new Set(sitemapCfg?.excludePaths ?? []);
  const additionalUrls = sitemapCfg?.additionalUrls ?? [];

  for (const item of additionalUrls) {
    if (item.url) paths.add(item.url);
  }

  const lastModified = new Date();
  const additionalMap = new Map(additionalUrls.map((u) => [u.url, u]));

  return [...paths]
    .filter((p) => !excluded.has(p))
    .sort()
    .map((p) => {
      const extra = additionalMap.get(p);
      return {
        url: `${base}${p === "/" ? "" : p}`,
        lastModified,
        ...(extra?.priority ? { priority: extra.priority } : {}),
        ...(extra?.changefreq ? { changeFrequency: extra.changefreq as MetadataRoute.Sitemap[number]["changeFrequency"] } : {}),
      };
    });
}

export function sitemapEntriesToXml(entries: MetadataRoute.Sitemap): string {
  const urls = entries
    .map((e) => {
      const lines = [`    <loc>${e.url}</loc>`];
      if (e.lastModified) {
        const iso = e.lastModified instanceof Date ? e.lastModified.toISOString() : e.lastModified;
        lines.push(`    <lastmod>${iso}</lastmod>`);
      }
      if (e.changeFrequency) lines.push(`    <changefreq>${e.changeFrequency}</changefreq>`);
      if (e.priority !== undefined) lines.push(`    <priority>${e.priority}</priority>`);
      return `  <url>\n${lines.join("\n")}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}
