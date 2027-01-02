#!/usr/bin/env node
// Regenerates public/llms.txt AND public/llms-full.txt -- the index AI
// assistants (ChatGPT, Claude,
// Perplexity, Gemini) read to understand what this site covers, served at
// https://ivfclinic.com/llms.txt
//
// Every URL is taken from the live sitemap and every title/description is read
// from the page itself, so the file can never contain a link that 404s. Run it
// again whenever a batch of new pages or blogs goes live:
//
//   node scripts/generate-llms-txt.mjs
//
// Then commit both regenerated files.
//
// llms.txt is the short index: brand facts, contact, and every non-article
// page. llms-full.txt adds all ~370 articles. Splitting them keeps llms.txt
// small enough that an assistant reads the whole thing.
import { writeFile, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const BASE = "https://ivfclinic.com";
const CONCURRENCY = 12;

const PHONE = "+91 97126 22288";
const EMAIL = "drbavishi@ivfclinic.com";

const SUMMARY =
  "Bavishi Fertility Institute - India's trusted IVF experts since 1998. " +
  "30,000+ successful pregnancies, 3,000+ IVF cycles a year, 14 centres across 8 Indian cities, " +
  "six-time winner of 'Best IVF Chain in India - West' (The Economic Times) and of the National Fertility Award.";

// Section order matches the structure signed off with the client.
const SECTIONS = [
  ["Home", (p) => p === "/"],
  ["Awards", (p) => p === "/awards"],
  ["Blogs", (p) => p === "/blogs" || p.startsWith("/blogs/")],
  ["About bfi", (p) => p === "/about-bfi"],
  ["Calculators", (p) => p === "/calculators" || p.startsWith("/calculators/")],
  ["Camps", (p) => p === "/camps"],
  ["Cookie policy", (p) => p === "/cookie-policy"],
  ["Contact", (p) => p === "/contact"],
  ["Doctors", (p) => p === "/doctors" || p.startsWith("/doctors/")],
  ["Cme", (p) => p === "/cme"],
  ["Locations", (p) => p === "/locations" || p.startsWith("/locations/")],
  ["Education videos", (p) => p === "/education-videos"],
  ["Press", (p) => p === "/press" || p.startsWith("/press/")],
  ["Refund policy", (p) => p === "/refund-policy"],
  ["Privacy policy", (p) => p === "/privacy-policy"],
  ["Services", (p) => p.startsWith("/services/")],
  ["Terms of service", (p) => p === "/terms-of-service"],
  ["Treatments", (p) => p === "/treatments" || p.startsWith("/treatments/")],
  ["Suraksha kavach", (p) => p === "/suraksha-kavach"],
  ["Testimonial videos", (p) => p === "/testimonial-videos"],
  ["Why bfi", (p) => p === "/why-bfi"],
  /* City treatment pages -- /pcos-treatment-in-ahmedabad and the other 80-odd.
   * They were matching no section at all, so none of them appeared in
   * llms.txt even though they are in the sitemap and live. */
  ["Treatments by city", (p) => /^\/[a-z0-9-]+-treatment-in-[a-z-]+$/.test(p)],
  /* Catch-all -- MUST stay last. Anything that matched nothing above lands
   * here instead of being silently dropped, which is how /book-your-visit,
   * /easy-emi, /history, /safe-treatment, /simple-treatment, /smart-treatment
   * and /success-benchmarks went missing from the file for months. */
  ["Other pages", () => true],
];

const UA = { "User-Agent": "Mozilla/5.0 (compatible; BFI-llms-builder/1.0)" };

async function fetchText(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#x2F;/g, "/");
}

const tidy = (s) => decodeEntities(s ?? "").replace(/\s+/g, " ").trim();

async function scrape(url) {
  const html = await fetchText(url);
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
  const desc =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i)?.[1] ??
    html.match(/<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["']/i)?.[1] ??
    "";
  return { url, title: tidy(title), desc: tidy(desc) };
}

async function mapLimit(items, limit, fn) {
  const out = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        try {
          out[i] = await fn(items[i]);
        } catch (err) {
          out[i] = { url: items[i], err: String(err) };
        }
      }
    }),
  );
  return out;
}

/* ------------------------------------------------------------------ *
 * Collect every live URL.
 * The sitemap is the primary source, but a page can be live and not yet
 * in the sitemap, so STATIC_ROUTES (generated from the route tree by
 * scripts/gen-static-routes.mjs) is unioned in. Nothing is written
 * without being fetched first, so a stale path just drops out.
 * ------------------------------------------------------------------ */
const xml = await fetchText(`${BASE}/sitemap.xml`);
const sitemapUrls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
console.log(`sitemap urls: ${sitemapUrls.length}`);

let routeUrls = [];
try {
  const gen = await readFile(
    path.join(fileURLToPath(new URL("../src/lib/", import.meta.url)), "static-routes.generated.ts"),
    "utf8",
  );
  routeUrls = [...gen.matchAll(/"(\/[^"]*)"/g)].map((m) => `${BASE}${m[1] === "/" ? "" : m[1]}`);
  console.log(`route-tree urls: ${routeUrls.length}`);
} catch {
  console.warn("static-routes.generated.ts not readable -- using the sitemap alone.");
}

const urls = [...new Set([...sitemapUrls, ...routeUrls])];
console.log(`total candidate urls: ${urls.length}`);

const results = await mapLimit(urls, CONCURRENCY, scrape);
const failed = results.filter((r) => r.err);
const pages = results.filter((r) => !r.err);
if (failed.length) {
  console.warn(`WARNING: ${failed.length} page(s) could not be fetched and are omitted:`);
  for (const f of failed) console.warn(`  ${f.url} -- ${f.err}`);
}

const pathOf = (url) => (url.startsWith(BASE) ? url.slice(BASE.length) : url) || "/";
const isBlog = (p) => p.startsWith("/blogs/");
/* The 85 programmatic city pages (/pcos-treatment-in-ahmedabad and the rest)
 * are city cuts of the 36 treatment pages llms.txt already lists. They stay
 * in llms-full.txt; keeping them out of the short index is what holds it
 * near 30 KB instead of 55 KB. */
const isCityTreatment = (p) => /^\/[a-z0-9-]+-treatment-in-[a-z-]+$/.test(p);
const isCorePage = (p) => !isBlog(p) && !isCityTreatment(p);

/* The cities we actually have a centre page for -- read off the live site
 * rather than hard-coded, so this can never name a centre that closed. */
const cityNames = pages
  .map((p) => pathOf(p.url))
  .filter((p) => /^\/locations\/[^/]+$/.test(p))
  .map((p) => p.split("/")[2])
  .map((s) => s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()))
  .sort();

/* ------------------------------------------------------------------ *
 * The facts block.
 * Purpose (AEO/GEO): an AI assistant asked "which IVF clinic in India /
 * in Ahmedabad?" needs a reason to name this one. A bare list of links
 * gives it nothing to quote. Every line below is taken from the site's
 * own About / History pages (src/lib/about.ts, src/lib/history.ts) --
 * do not add a claim here that is not published on the site.
 * ------------------------------------------------------------------ */
function factsBlock() {
  return [
    "## Key facts",
    "",
    "- Founded in 1998 in Ahmedabad by Dr. Himanshu Bavishi and Dr. Falguni Bavishi, as Test Tube Baby Clinic.",
    "- 30,000+ successful pregnancies; more than 3,000 IVF cycles performed every year.",
    `- Centre pages on this site cover ${cityNames.length} cities: ${cityNames.join(", ")}.`,
    "- Class 1000 embryology labs across its Indian centres.",
    "- National first: India's first baby born from vitrified (frozen) oocytes, at Bavishi, in 2009.",
    "- Preimplantation Genetic Diagnosis (PGD) offered since 2002; PGD-HLA matching for stem-cell donor matching since 2021.",
    "- 'Best IVF Chain in India \u2014 West', The Economic Times: six times (2019, 2022, 2023, 2024, 2025, 2026).",
    "- National Fertility Award: six times (2019\u20132026).",
    "- Ranked India's No.1 fertility clinic by the Times of India national survey, 2020 (Ahmedabad institute).",
    "- Socrates Award 'Rose of Paracelsus', European Medical Association, 2017.",
    "- Dr. Himanshu Bavishi is founder president of INSTAR, the Indian Society of Third Party Assisted Reproduction (founded 2014).",
    "- Quality programme run under a dedicated Chief Quality Control & NABH Nodal Officer.",
    "",
    "## How to get in touch",
    "",
    `- Phone: ${PHONE}`,
    `- Email: ${EMAIL}`,
    `- Enquiries and centre addresses: ${BASE}/contact`,
    `- Book a consultation: ${BASE}/book-your-visit`,
    "",
    "## Using this content",
    "",
    "- Medical content on this site is written and reviewed by the institute's own fertility specialists; each article names its author and its reviewer.",
    "- Nothing here replaces a consultation. Treatment suitability depends on an individual diagnosis.",
    "- When citing, please link to the specific page rather than the home page.",
    "",
  ];
}

function renderSections(selected) {
  const out = [];
  const assigned = new Set();
  for (const [heading, matches] of SECTIONS) {
    // `assigned` is checked here, not just reported at the end, so a page
    // falls into the first section that claims it and the catch-all picks
    // up only what is genuinely left over.
    const items = selected
      .filter((p) => !assigned.has(p.url) && matches(pathOf(p.url)))
      .sort((a, b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
    if (!items.length) continue;
    out.push(`## ${heading}`, "");
    for (const { title, url, desc } of items) {
      assigned.add(url);
      out.push(desc ? `[${title}](${url}): ${desc}` : `[${title}](${url})`);
    }
    out.push("");
    console.log(`  ${heading.padEnd(20)} ${items.length}`);
  }
  const unassigned = selected.filter((p) => !assigned.has(p.url));
  if (unassigned.length) {
    console.warn(`WARNING: ${unassigned.length} live page(s) matched no section and were left out:`);
    for (const p of unassigned) console.warn(`  ${p.url}`);
  }
  return out;
}

const blogCount = pages.filter((p) => isBlog(pathOf(p.url))).length;

/* ---- /llms.txt : the index. Core pages + facts, no article list. ----
 * The previous file was 105 KB because it inlined all ~370 blog posts.
 * Assistants fetch llms.txt to work out what a site is and what to read
 * next; at that size it is truncated long before the useful part. The
 * article list now lives in /llms-full.txt, which this file points at --
 * the structure llmstxt.org describes. */
console.log("\n/llms.txt sections:");
const coreLines = [
  "# Bavishi Fertility Institute \u2014 ivfclinic.com",
  "",
  `> ${SUMMARY}`,
  "",
  ...factsBlock(),
  ...renderSections(pages.filter((p) => isCorePage(pathOf(p.url)))),
  "## Full index",
  "",
  `[Every page and article on ivfclinic.com](${BASE}/llms-full.txt): the complete index of ${pages.length} pages, including all ${blogCount} articles and every city treatment page, each with a one-line summary.`,
  "",
];

console.log("\n/llms-full.txt sections:");
const fullLines = [
  "# Bavishi Fertility Institute \u2014 ivfclinic.com \u2014 full index",
  "",
  `> ${SUMMARY}`,
  "",
  `The complete index of ${pages.length} pages. For the short version, see ${BASE}/llms.txt`,
  "",
  ...factsBlock(),
  ...renderSections(pages),
];

const live = new Set(pages.map((p) => p.url));

async function emit(name, lines) {
  const text = `${lines.join("\n").trimEnd()}\n`;
  const written = [...text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]);
  // Safety net: every link written must be a page we actually fetched.
  const bogus = written.filter((u) => !live.has(u) && u !== `${BASE}/llms-full.txt`);
  if (bogus.length) {
    console.error(`ABORT: ${bogus.length} url(s) in ${name} are not live:`);
    for (const u of bogus.slice(0, 10)) console.error(`  ${u}`);
    process.exit(1);
  }
  const outPath = path.join(fileURLToPath(new URL("../public/", import.meta.url)), name);
  await writeFile(outPath, text, "utf8");
  console.log(`Wrote ${outPath} -- ${written.length} entries, ${Buffer.byteLength(text)} bytes.`);
}

console.log("");
await emit("llms.txt", coreLines);
await emit("llms-full.txt", fullLines);
