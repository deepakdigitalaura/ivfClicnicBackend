import { treatmentCardData } from "@/lib/treatments";
import type { LucideIcon } from "lucide-react";

/* ---------- City treatment pages (the 78 /<treatment>-treatment-in-<city> pages) ----------
 *
 * These pages are the city-specific version of a treatment: /ivf-treatment-in-ahmedabad
 * answers "ivf treatment in ahmedabad", while /treatments/ivf stays city-neutral and is
 * shared by every centre. Until now nothing on the location pages linked to them, so they
 * were reachable only from the sitemap and from each other. This table lets a location page
 * (city hub or centre) list the set that belongs to its city, as real internal links.
 *
 * `prefix` builds the URL, `label` is the card title (the city name is appended by the
 * section), and `card` is the slug in TREATMENT_CARD_META that supplies the icon and the
 * one-line description - so these cards read exactly like every other treatment card on
 * the site instead of inventing a second vocabulary. Three prefixes differ from their
 * treatment slug (fibroid/fibroids, low-amh/ovarian-reserve, prp/prp-infertility), which
 * is why the mapping is explicit rather than derived. */
type Entry = { prefix: string; label: string; card: string };

/** Order follows the clinical journey, not the alphabet: core cycles first, then the
 *  lab add-ons, then male factor, then the conditions, then preservation. */
const ENTRIES: Entry[] = [
  { prefix: "ivf", label: "IVF", card: "ivf" },
  { prefix: "icsi", label: "ICSI", card: "icsi" },
  { prefix: "iui", label: "IUI", card: "iui" },
  { prefix: "ivf-failure", label: "Failed IVF Review", card: "ivf-failure" },
  { prefix: "conceive-naturally", label: "Natural Conception Care", card: "conceive-naturally" },

  { prefix: "blastocyst-transfer", label: "Blastocyst Transfer", card: "blastocyst-transfer" },
  { prefix: "laser-hatching", label: "Laser Hatching", card: "laser-hatching" },
  { prefix: "pgt", label: "PGT", card: "pgt" },
  { prefix: "picsi", label: "PICSI", card: "picsi" },
  { prefix: "imsi", label: "IMSI", card: "imsi" },
  { prefix: "macs", label: "MACS Sperm Selection", card: "macs" },
  { prefix: "spindle-view-icsi", label: "Spindle View ICSI", card: "spindle-view-icsi" },

  { prefix: "azoospermia", label: "Azoospermia Treatment", card: "azoospermia" },
  { prefix: "oligospermia", label: "Low Sperm Count Treatment", card: "oligospermia" },
  { prefix: "asthenospermia", label: "Low Sperm Motility Treatment", card: "asthenospermia" },
  { prefix: "surgical-sperm-retrieval", label: "Surgical Sperm Retrieval", card: "surgical-sperm-retrieval" },
  { prefix: "varicocele", label: "Varicocele Treatment", card: "varicocele" },
  { prefix: "erectile-dysfunction", label: "Erectile Dysfunction Treatment", card: "erectile-dysfunction" },

  { prefix: "pcos", label: "PCOS Treatment", card: "pcos" },
  { prefix: "endometriosis", label: "Endometriosis Treatment", card: "endometriosis" },
  { prefix: "fibroid", label: "Fibroid Treatment", card: "fibroids" },
  { prefix: "low-amh", label: "Low AMH Treatment", card: "ovarian-reserve" },
  { prefix: "ovarian-rejuvenation", label: "Ovarian Rejuvenation", card: "ovarian-rejuvenation" },
  { prefix: "prp", label: "PRP Treatment", card: "prp-infertility" },

  { prefix: "egg-freezing", label: "Egg Freezing", card: "egg-freezing" },
  { prefix: "cryopreservation", label: "Cryopreservation", card: "cryopreservation" },
];

/** Cities that actually have the pages built. Everything else gets nothing, so a new
 *  city can never render a grid of 404s. Keep in step with BUILDERS in city-ivf.ts. */
const CITY_NAMES: Record<string, string> = {
  ahmedabad: "Ahmedabad",
  mumbai: "Mumbai",
  surat: "Surat",
};

export type CityTreatmentLink = {
  slug: string;
  href: string;
  /** "IVF in Ahmedabad" - the phrase people search, used as the card heading. */
  title: string;
  desc: string;
  icon: LucideIcon;
};

export const cityHasTreatmentPages = (citySlug: string) => citySlug in CITY_NAMES;

export const cityTreatmentPageName = (citySlug: string) => CITY_NAMES[citySlug];

/** Every city treatment page for a city, card-ready. Empty for a city with none. */
export function cityTreatmentLinks(citySlug: string): CityTreatmentLink[] {
  const cityName = CITY_NAMES[citySlug];
  if (!cityName) return [];
  return ENTRIES.map((e) => {
    const card = treatmentCardData(e.card);
    const slug = `${e.prefix}-treatment-in-${citySlug}`;
    return {
      slug,
      href: `/${slug}`,
      title: `${e.label} in ${cityName}`,
      desc: card.desc,
      icon: card.icon,
    };
  });
}
