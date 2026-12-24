/* =====================================================================
 * City × treatment pages — e.g. /ivf-treatment-in-ahmedabad
 * ---------------------------------------------------------------------
 * These are NEW pages. Nothing here changes an existing /treatments/*
 * page: each city page is built by taking the national treatment object,
 * copying it, and replacing only the parts that should speak about one
 * city — the headline, the tagline, the opening paragraphs, the FAQs and
 * the metadata. Everything else (process, timeline, risks, technology,
 * video, success, cost, related) is inherited, so the page renders through
 * the same TreatmentPage template and looks identical to the national one.
 * ===================================================================== */

import { TREATMENTS, type Treatment } from "@/lib/treatments";
/* A small, self-contained city table. locations.ts is deliberately NOT imported
 * here: it pulls in the review feed, which is server-only, and this module is
 * reached from the client TreatmentPage component. */
type CityInfo = { slug: string; name: string; centres: string[]; labCentre?: string; since?: string; reviewsKey: string };

const CITY_INFO: CityInfo[] = [
  { slug: "ahmedabad", name: "Ahmedabad", centres: ["Paldi", "Sindhu Bhavan Road", "Nikol"], labCentre: "Paldi", since: "1998", reviewsKey: "paldi" },
  { slug: "mumbai", name: "Mumbai", centres: ["Ghatkopar", "Thane", "Vile Parle", "Borivali", "Vashi"], labCentre: "Ghatkopar", reviewsKey: "ghatkopar" },
  { slug: "surat", name: "Surat", centres: ["Lal Darwaja"], labCentre: "Lal Darwaja", reviewsKey: "lal-darwaja" },
];

/** The treatments that get city pages, in the order the client listed them. */
export const CITY_TREATMENT_SLUGS = [
  "ivf",
  "ivf-failure",
  "pgt",
  "iui",
  "icsi",
  "picsi",
  "imsi",
  "macs",
  "spindle-view-icsi",
  "blastocyst-transfer",
  "laser-hatching",
  /* Male infertility */
  "oligospermia",
  "asthenospermia",
  "azoospermia",
  "surgical-sperm-retrieval",
  "erectile-dysfunction",
  "varicocele",
  /* Female factor and fertility preservation (Dec 2026) */
  "pcos",
  "endometriosis",
  "low-amh",
  "egg-freezing",
  "fibroid",
  "ovarian-rejuvenation",
  "prp",
  "cryopreservation",
  "conceive-naturally",
] as const;

/** The cities that get them. */
export const CITY_TREATMENT_CITIES = ["ahmedabad", "mumbai", "surat"] as const;

/* Per-treatment SEO. `term` is the
 * phrase the page is written to win, taken from Search Console rather than
 * guessed; `h` is the short name used in the title.
 *
 * Note on IVF: the biggest Ahmedabad phrases are "ivf centre in ahmedabad"
 * (2,317) and "best ivf centre in ahmedabad" (3,634). Those belong to
 * /locations/ahmedabad and to the comparison blog respectively — this page
 * deliberately targets "ivf treatment in ahmedabad" (1,331) and the cost
 * phrases, so the three pages do not compete with each other. */
const SEO: Record<string, { term: (c: string) => string; h: string }> = {
  "ivf": { term: (c) => `IVF treatment in ${c}`, h: "IVF Treatment" },
  "ivf-failure": { term: (c) => `failed IVF treatment in ${c}`, h: "Failed IVF Treatment" },
  "pgt": { term: (c) => `PGT genetic testing in ${c}`, h: "PGT (Genetic Testing)" },
  "iui": { term: (c) => `IUI treatment in ${c}`, h: "IUI Treatment" },
  "icsi": { term: (c) => `ICSI treatment in ${c}`, h: "ICSI Treatment" },
  "picsi": { term: (c) => `PICSI treatment in ${c}`, h: "PICSI Treatment" },
  "imsi": { term: (c) => `IMSI treatment in ${c}`, h: "IMSI Treatment" },
  "macs": { term: (c) => `MACS sperm sorting in ${c}`, h: "MACS Sperm Sorting" },
  "spindle-view-icsi": { term: (c) => `spindle view ICSI in ${c}`, h: "Spindle View ICSI" },
  "blastocyst-transfer": { term: (c) => `blastocyst transfer in ${c}`, h: "Blastocyst Transfer" },
  "laser-hatching": { term: (c) => `laser hatching in ${c}`, h: "Laser Hatching" },
  "oligospermia": { term: (c) => `low sperm count treatment in ${c}`, h: "Low Sperm Count Treatment" },
  "asthenospermia": { term: (c) => `low sperm motility treatment in ${c}`, h: "Low Sperm Motility Treatment" },
  "azoospermia": { term: (c) => `zero sperm count treatment in ${c}`, h: "Zero Sperm Count Treatment" },
  "surgical-sperm-retrieval": { term: (c) => `PESA, TESA and TESE in ${c}`, h: "PESA, TESA & TESE" },
  "erectile-dysfunction": { term: (c) => `erectile dysfunction treatment in ${c}`, h: "Erectile Dysfunction Treatment" },
  "varicocele": { term: (c) => `varicocele treatment in ${c}`, h: "Varicocele Treatment" },
  "pcos": { term: (c) => `PCOS treatment in ${c}`, h: "PCOS Treatment" },
  "endometriosis": { term: (c) => `endometriosis treatment in ${c}`, h: "Endometriosis Treatment" },
  "low-amh": { term: (c) => `low AMH treatment in ${c}`, h: "Low AMH Treatment" },
  "egg-freezing": { term: (c) => `egg freezing in ${c}`, h: "Egg Freezing" },
  "fibroid": { term: (c) => `fibroid treatment in ${c}`, h: "Fibroid Treatment" },
  "ovarian-rejuvenation": { term: (c) => `ovarian rejuvenation in ${c}`, h: "Ovarian Rejuvenation" },
  "prp": { term: (c) => `PRP treatment in ${c}`, h: "PRP Treatment" },
  "cryopreservation": { term: (c) => `cryopreservation in ${c}`, h: "Cryopreservation" },
  "conceive-naturally": { term: (c) => `natural conception care in ${c}`, h: "Natural Conception Care" },
};

/** `ivf` + `ahmedabad` → `ivf-treatment-in-ahmedabad`. A few use a shorter or
 *  more searched base — "low-sperm-count" rather than "oligospermia". */
export function cityTreatmentSlug(treatment: string, city: string): string {
  return `${treatment}-treatment-in-${city}`;
}

/** Every slug this feature owns — 11 treatments × 3 cities. */
export function allCityTreatmentSlugs(): string[] {
  const out: string[] = [];
  for (const t of CITY_TREATMENT_SLUGS) {
    for (const c of CITY_TREATMENT_CITIES) out.push(cityTreatmentSlug(t, c));
  }
  return out;
}

export function isCityTreatmentSlug(slug: string): boolean {
  return allCityTreatmentSlugs().includes(slug);
}

/** Split `icsi-treatment-in-mumbai` back into its two halves. */
function parse(slug: string): { treatment: string; city: string } | undefined {
  for (const t of CITY_TREATMENT_SLUGS) {
    for (const c of CITY_TREATMENT_CITIES) {
      if (cityTreatmentSlug(t, c) === slug) return { treatment: t, city: c };
    }
  }
  return undefined;
}

/** Build the city variant of a treatment. Returns undefined for an unknown slug. */
export function cityTreatment(slug: string): { treatment: Treatment; cityName: string; citySlug: string; reviewsKey: string } | undefined {
  const parsed = parse(slug);
  if (!parsed) return undefined;

  const base = TREATMENTS.find((t) => t.slug === parsed.treatment);
  const city = CITY_INFO.find((c) => c.slug === parsed.city);
  if (!base || !city) return undefined;

  const centres = city.centres;
  const n = centres.length;
  const centreWord = n === 1 ? "centre" : "centres";
  const withLab = city.labCentre;
  const short = base.shortName;
  const seo = SEO[parsed.treatment];

  /* Only the city-specific parts are replaced. */
  return {
    citySlug: city.slug,
    cityName: city.name,
    reviewsKey: city.reviewsKey,
    treatment: {
      ...base,
      slug,
      href: `/${slug}`,
      breadcrumbName: `${short} in ${city.name}`,
      meta: {
        ...base.meta,
        /* Title: the searched phrase first, then the two words that decide the
         * click — cost and success. Kept under 60 characters so Google shows
         * all of it rather than cutting it at the brand name. */
        /* Title: the searched phrase first, then what the page actually
         * delivers. The suffix shortens on the longer treatment names so the
         * whole title stays inside the ~60 characters Google displays. */
        title: (() => {
          const head = `${seo.h} in ${city.name}`;
          const full = `${head} — Process, Doctors & Centres`;
          return full.length <= 62 ? full : `${head} — Process & Centres`;
        })(),
        description:
          `${seo.h} in ${city.name} at Bavishi Fertility Institute — ${n} ${centreWord}` +
          (withLab ? `, embryology lab on site` : "") +
          `, senior specialists and a written, itemised quote. Book a consultation.`,
        ogTitle: `${seo.h} in ${city.name} — Bavishi Fertility Institute`,
        ogDescription:
          `What ${short} involves, who it suits and what it costs in ${city.name}. ` +
          `${n} ${centreWord} across the city, since 1998.`,
      },
      hero: {
        ...base.hero,
        eyebrow: `${short} in ${city.name}`,
        h1: `${seo.h} in`,
        h1Em: city.name,
        tagline:
          `What ${short} involves, who it is right for, and where to have it in ${city.name} — ` +
          `${n} Bavishi ${centreWord}` +
          (withLab ? `, with the embryology laboratory on site at ${withLab}.` : "."),
        badges: [
          `${n} ${centreWord} in ${city.name}`,
          ...base.hero.badges.filter((b) => !/centre|center/i.test(b)).slice(0, 3),
        ],
      },
      whatIs: {
        ...base.whatIs,
        heading: { ...base.whatIs.heading, em: `${base.whatIs.heading.em} in ${city.name}` },
        paragraphs: [
          `Bavishi Fertility Institute runs ${n} ${centreWord} in ${city.name}` +
            (withLab
              ? `, with the Class 1000 embryology laboratory on site at ${withLab} — so eggs and embryos are never moved between buildings.`
              : ".") +
            ` ${short} has been performed here since ${city.since ?? "the centre opened"}.`,
          ...base.whatIs.paragraphs,
        ],
      },
      whoNeedsIt: {
        ...base.whoNeedsIt,
        heading: { ...base.whoNeedsIt.heading, em: `${base.whoNeedsIt.heading.em}` },
      },
      process: {
        ...base.process,
        heading: {
          ...base.process.heading,
          em: `${base.process.heading.em}, ${city.name}`,
        },
      },
      faqs: [
        {
          q: `How much does ${short} cost in ${city.name}?`,
          a:
            `Your quote is given in writing after your tests, because the largest variable — the drug dose — ` +
            `depends on your own results. Ask any centre in ${city.name} for an itemised estimate so you are ` +
            `comparing the same things.`,
        },
        {
          q: `Where is ${short} carried out in ${city.name}?`,
          a:
            `At our ${centres.join(", ")} ${centreWord}` +
            (withLab
              ? `. The embryology laboratory is at ${withLab}, which is where the laboratory steps take place.`
              : "."),
        },
        {
          q: `How many visits does ${short} need in ${city.name}?`,
          a:
            `Most of the cycle is short visits for scans and blood tests, with one day-care procedure. ` +
            `The exact number is confirmed at your first consultation once your plan is set.`,
        },
        ...base.faqs,
      ],
      cta: {
        ...base.cta,
        heading: base.cta.heading,
        headingEm: `${base.cta.headingEm}`,
        subtitle: `${n} Bavishi ${centreWord} in ${city.name}. Phone and WhatsApp support 24×7.`,
      },
    },
  };
}
