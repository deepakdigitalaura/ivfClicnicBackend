/* =====================================================================
 * City × treatment content — written per city, not generated from one
 * template with the city name swapped in.
 * ---------------------------------------------------------------------
 * The first version of these pages cloned the national treatment page and
 * changed four things: the hero, one intro paragraph, three FAQs and the
 * CTA subtitle. Measured against each other, Ahmedabad and Mumbai shared
 * 93.2% of their words, Ahmedabad and Surat 94.5%. That is close enough
 * to Google's doorway-page description to be a real risk, and it gave a
 * reader in Surat nothing a reader in Mumbai didn't already have.
 *
 * This module takes the opposite approach. Every section is written for
 * one city, from facts that are actually different between them:
 *
 *   - how many centres there are, and where
 *   - which of them holds the laboratory, and its ART licence number
 *   - which doctors actually consult there (CITY_DOCTORS, not all 28)
 *   - the areas each centre serves (Centre.nearby)
 *   - how long the institute has been in that city
 *   - what people in that city actually search for (Nov 2026 keyword
 *     report: data/November 2026/city-keyword-report-02-dec-2026)
 *
 * Keyword targets per city are recorded beside the copy so the next
 * person can see what each page is aiming at rather than guessing.
 *
 * Server-side module: it reads locations.ts (which pulls reviews/treatments)
 * and returns a plain, serialisable view. Nothing here is passed to the
 * client except that plain object — no icons, no functions.
 * ===================================================================== */

import { CENTRES, centresForCity, doctorSlugsForCity, centreUrl, centreMapUrl } from "@/lib/locations";
import { DOCTORS, doctorUrl } from "@/lib/doctors";

export type CitySectionKey =
  | "intro"
  | "why"
  | "areas"
  | "centres"
  | "doctors"
  | "eligibility"
  | "process"
  | "cost"
  | "siblings"
  | "whyBfi"
  | "videos"
  | "proof"
  | "blogs"
  | "calculators"
  | "faqs";

export type CityTreatmentView = {
  slug: string;
  citySlug: string;
  cityName: string;
  treatmentName: string;
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    h1: string;
    h1Em: string;
    lead: string;
    badges: string[];
  };
  /** H2 above the intro prose. Carries the "<treatment> treatment in <city>"
   *  phrase so the keyword sits in a heading, not only in body copy. */
  introHeading: string;
  intro: string[];
  areasServed: { heading: string; blurb: string; areas: string[] };
  why: { heading: string; cards: { title: string; body: string }[] };
  /** "Why Choose Bavishi" - reasons to choose the CLINIC (experience,
   *  laboratory, centres, doctors, honesty), not the clinical method. The
   *  `why` block above stays the treatment explanation; this is separate so
   *  neither has to do the other's job. Optional: only the newer pages set it. */
  whyBfi?: {
    heading: string;
    blurb?: string;
    /** Scannable pillars, not paragraphs: an icon, a short title and three
     *  one-line points. Each point is written as "Label - short text"; the
     *  part before the dash is rendered bold. */
    cards: { icon: "award" | "lab" | "map" | "shield"; title: string; points: string[] }[];
  };
  centres: {
    name: string;
    fullName: string;
    href: string;
    address: string;
    phoneLabel: string;
    hours: string;
    areas: string[];
    artRegNo?: string;
    artRegHolder?: string;
    isLab: boolean;
    /** For the map that sits on top of each centre card - the same keyless
     *  Google embed the live location pages use. */
    mapQuery: string;
    mapsUrl: string;
  }[];
  doctors: {
    slug: string;
    name: string;
    href: string;
    image: string;
    credentials: string;
    specialty: string;
    experienceLabel: string;
    /** Locality-anchored heading, e.g. "IVF Specialist in Paldi". Nova
     *  carries this on every doctor card and it is the one local query
     *  pattern our pages were not competing for at all. */
    localityLabel: string;
  }[];
  /** H2 for the centres section. Held here rather than built in the
   *  template so each city can name the clinic / centre / hospital synonym
   *  that its own keyword set actually uses. */
  centresHeading: string;
  doctorsHeading: string;
  doctorsBlurb: string;
  eligibility: { heading: string; intro: string; items: string[] };
  process: { heading: string; blurb: string; steps: { title: string; body: string }[] };
  /* Cost. "ivf cost in ahmedabad" is 4,400/mo - the single biggest term in
   * the city - and the page carried no heading for it at all. No figures are
   * published here: a price quoted before any testing is misleading, and
   * clinic-approved numbers are not available yet. The section explains what
   * moves the price and promises an itemised estimate instead. */
  /** Optional: a page carries a price only where the clinic's cost sheet
   *  actually publishes one for THAT treatment. The sheet (17 Dec 2026)
   *  covers IVF, ICSI, PICSI, IMSI/spindle view, blastocyst culture, laser
   *  hatching, PGT-A/PGT-M, PESA-TESA-TESE, micro-TESE and freezing. IUI,
   *  MACS, varicocele, erectile dysfunction, the male-factor pages and the
   *  failed-IVF review have no published figure yet, so those pages omit
   *  the cost section rather than carry a guessed number. */
  cost?: {
    heading: string;
    blurb: string;
    /** Published cycle price by age band, from the clinic's own cost sheet
     *  (received 17 Dec 2026). Identical at every centre, so the figures do
     *  not vary by city - only the copy around them does. */
    bands: { label: string; price: string }[];
    bandsNote: string;
  };
  siblings: { heading: string; blurb: string; items: { label: string; href: string; note: string }[] };
  faqHeading: string;
  faqs: { q: string; a: string }[];
  cta: { heading: string; subtitle: string };

  /** How this page is laid out. Every page picks its own combination of
   *  section variants AND its own section order, so no two of the 51 look
   *  alike. The data and the heading levels are identical whichever
   *  variant runs - only the arrangement and the styling change. */
  layout: {
    hero:
      | "gradient" | "centred" | "split"
      | "editorial" | "answer" | "ledger" | "band" | "mosaic" | "rule"
      /* Dec 2026 additions, used only by the 27 pages added that month so
       * that none of them shares a hero with the 51 older city pages. */
      | "frame" | "overlap" | "marquee";
    why: "cards" | "splitList" | "band";
    areas: "chips" | "grouped" | "band";
    centres: "mapCards" | "rows" | "feature";
    doctors: "grid" | "rows" | "tiles";
    eligibility: "checklist" | "split" | "rail";
    process: "cards" | "timeline" | "stepper";
    cost: "table" | "cards" | "panel";
    siblings: "cards" | "list" | "strip";
    /** Optional: only the pages that put "videos" in their order set this.
     *  The 51 earlier city pages leave it out and render no video section. */
    whyBfi?: "cards" | "rows" | "panel";
    videos?: "grid" | "carousel" | "tint";
    /** Visual skin, 1-27. Changes only the colour rhythm, the card corner
     *  radius, the section-head style and the section rhythm - never a
     *  heading, a link or a word. Two pages built from the same section
     *  variants therefore still do not look like each other. Omitted on the
     *  51 pre-December city pages, which render exactly as they always have. */
    skin?: number;
    order: CitySectionKey[];
  };

  reviewsKey: string;
  /** Recorded for the next person: what this page is written to rank for. */
  keywordTargets: { term: string; volume: number; note?: string }[];
};

/* ---------------------------------------------------------------------
 * City facts, read from the single source of truth so the copy below can
 * never drift from what the location pages say.
 * ------------------------------------------------------------------ */

type CityFacts = {
  name: string;
  labCentreSlug: string;
  since: number;
  reviewsKey: string;
};

export const CITY_FACTS: Record<string, CityFacts> = {
  ahmedabad: { name: "Ahmedabad", labCentreSlug: "paldi", since: 1998, reviewsKey: "paldi" },
  mumbai: { name: "Mumbai", labCentreSlug: "ghatkopar", since: 2015, reviewsKey: "ghatkopar" },
  surat: { name: "Surat", labCentreSlug: "lal-darwaja", since: 2019, reviewsKey: "lal-darwaja" },
};

/** Every area the city's centres serve, in centre order, de-duplicated.
 *  This is the local-SEO surface: a reader in Vastral and a reader in
 *  Bopal should both find their own area named on the page. */
export function areasFor(citySlug: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const c of centresForCity(citySlug)) {
    for (const a of c.nearby) {
      const k = a.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        out.push(a);
      }
    }
  }
  return out;
}

export function centresFor(citySlug: string, labSlug: string): CityTreatmentView["centres"] {
  return centresForCity(citySlug).map((c) => ({
    name: c.name,
    fullName: c.fullName,
    href: centreUrl(c.citySlug, c.slug),
    address: c.address,
    phoneLabel: c.phoneLabel,
    hours: c.hours,
    areas: c.nearby,
    ...(c.artRegNo ? { artRegNo: c.artRegNo } : {}),
    ...(c.artRegHolder ? { artRegHolder: c.artRegHolder } : {}),
    isLab: c.slug === labSlug,
    mapQuery: c.mapQuery,
    mapsUrl: centreMapUrl(c),
  }));
}

/** Only the doctors who actually consult in this city — the whole point of
 *  the section. The previous build listed all 28 on every page, which told
 *  a reader in Surat nothing about who would see them in Surat. */
export function doctorsFor(citySlug: string, cityName: string, treatment: string): CityTreatmentView["doctors"] {
  const cityCentres = centresForCity(citySlug);

  /* Which of this city's centres actually list this doctor. Read from
   * Centre.doctors, the same source the centre pages use, so the label can
   * never claim a doctor sits somewhere they do not. A doctor on the city
   * team but at no single centre - a founder who reviews cases across all
   * of them - falls back to the city name rather than inventing a branch. */
  const localityFor = (slug: string) => {
    const at = cityCentres.filter((c) => c.doctors.includes(slug)).map((c) => c.name);
    if (at.length === 0) return `${treatment} Specialist in ${cityName}`;
    if (at.length <= 2) return `${treatment} Specialist in ${at.join(" & ")}`;
    return `${treatment} Specialist in ${at[0]} & ${at.length - 1} more`;
  };

  return doctorSlugsForCity(citySlug)
    .map((slug) => DOCTORS.find((d) => d.slug === slug))
    .filter((d): d is (typeof DOCTORS)[number] => Boolean(d))
    .map((d) => ({
      slug: d.slug,
      name: d.name,
      href: doctorUrl(d.slug),
      image: d.image,
      credentials: d.credentials,
      specialty: d.specialty,
      experienceLabel: d.experienceLabel,
      localityLabel: localityFor(d.slug),
    }));
}

/** Sibling city pages, so these pages stop being orphans and a reader who
 *  needs ICSI rather than IVF has somewhere to go in their own city. */
export function siblingsFor(citySlug: string, cityName: string, exclude: string): CityTreatmentView["siblings"]["items"] {
  const set: { slug: string; label: string; note: string }[] = [
    { slug: "icsi", label: `ICSI in ${cityName}`, note: "When sperm count, motility or a previous fertilisation failure means the egg needs direct injection." },
    { slug: "iui", label: `IUI in ${cityName}`, note: "A simpler, lower-cost first step for mild or unexplained infertility." },
    { slug: "pgt", label: `PGT in ${cityName}`, note: "Genetic testing of embryos before transfer, after recurrent loss or failed cycles." },
    { slug: "ivf-failure", label: `Failed IVF review in ${cityName}`, note: "A second opinion on why a previous cycle did not work." },
    { slug: "blastocyst-transfer", label: `Blastocyst transfer in ${cityName}`, note: "Growing embryos to day 5 before transfer, to choose the strongest." },
    { slug: "azoospermia", label: `Azoospermia treatment in ${cityName}`, note: "When no sperm is found in the semen sample." },
  ];
  return set
    .filter((s) => s.slug !== exclude)
    .map((s) => ({ label: s.label, href: `/${s.slug}-treatment-in-${citySlug}`, note: s.note }));
}

/* =====================================================================
 * IVF — written separately for each city.
 * ===================================================================== */

export { CENTRES };
