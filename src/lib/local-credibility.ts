/* =====================================================================
 * Local credibility content — the awards and press each location page
 * shows (the Ahmedabad hub and its three centres, Surat, and the Mumbai
 * hub with its five centres).
 * ---------------------------------------------------------------------
 * Both lists are selections from catalogues that already exist in this
 * repo. Nothing here is new content: /awards and /press remain the full
 * record, and these are the subsets that are actually about Gujarat, so a
 * reader on a Gujarat page sees recognition earned in their own state
 * rather than a national list they can't place.
 *
 * Selection is a filter over the real data rather than a hand-copied
 * list, so when a Gujarat award is added to src/lib/awards.ts it appears
 * here too and cannot fall out of sync.
 * ===================================================================== */

import { PRESS_AWARDS, ACADEMIC_AWARDS, type AwardEntry } from "@/lib/awards";
import { PRESS_CLIPPINGS, type PressClipping } from "@/lib/press";
import type { AwardItem } from "@/lib/homepage";

/* Gujarat, Ahmedabad, or the West zone that Gujarat sits in. "West" is
 * included because the ET Healthworld and Dynergic wins are awarded by
 * region, and West India is the region Gujarat belongs to — the card text
 * says so plainly, so nothing is implied that the award doesn't. */
/* Which catalogue entries belong on a given region's pages. "West" sits in
 * both because the ET Healthworld and Dynergic wins are awarded by region
 * and West India covers Gujarat and Maharashtra alike - the card text says
 * so plainly, so nothing is implied that the award does not say itself. */
const REGION_AWARDS: Record<string, RegExp> = {
  Gujarat: /gujarat|ahmedabad|west/i,
  Maharashtra: /mumbai|maharashtra|west/i,
};

/* The wording each region's awards section uses. Maharashtra says "Mumbai"
 * because every centre in that region is in Mumbai, and because the one
 * award won specifically for this region names Mumbai, not the state. */
export const REGION_AWARD_LABEL: Record<string, string> = {
  Gujarat: "Gujarat",
  Maharashtra: "Mumbai",
};

const GUJARAT = REGION_AWARDS.Gujarat;

/* One catalogue entry carries the institute name in `title` and the actual
 * award in `desc`, which reads backwards on a card. Corrected here rather
 * than in awards.ts, because the /awards page lays that entry out
 * differently and reads correctly as it stands. */
const RELABELLED: Record<string, { title: string; desc: string }> = {
  "/assets/awards/most-trusted-fertility-chain-gujarat.png": {
    title: "Most Trusted Fertility Chain Hospital in Gujarat",
    desc: "Bavishi Fertility Institute",
  },
};

const toItem = (a: AwardEntry): AwardItem => {
  const fix = a.img ? RELABELLED[a.img] : undefined;
  return { img: a.img!, title: fix?.title ?? a.title, desc: fix?.desc ?? a.desc };
};

/** Gujarat and Ahmedabad awards, in catalogue order. `img` is required by
 *  the award card, so entries without a photo — the catalogue has a few —
 *  are left to the /awards page. */
export const GUJARAT_AWARDS: AwardItem[] = [...PRESS_AWARDS, ...ACADEMIC_AWARDS]
  .filter((a) => Boolean(a.img) && GUJARAT.test(`${a.title} ${a.desc}`))
  .map(toItem);

/** The awards to show on a region's location pages. Same filter-over-real-
 *  data approach as GUJARAT_AWARDS: add an award to src/lib/awards.ts whose
 *  text names the region and it appears here, with no second list to
 *  maintain. An unknown region gets nothing rather than a national list it
 *  cannot place. */
export function awardsForRegion(region: string | undefined): AwardItem[] {
  const re = region ? REGION_AWARDS[region] : undefined;
  if (!re) return [];
  return [...PRESS_AWARDS, ...ACADEMIC_AWARDS]
    .filter((a) => Boolean(a.img) && re.test(`${a.title} ${a.desc}`))
    .map(toItem);
}

/** Press coverage for a city.
 *
 *  A city with its own printed edition shows only that edition — Ahmedabad
 *  has four Times of India clippings. A city with none shows the Gujarat
 *  record instead, labelled as such: the remaining clippings are Gujarati
 *  papers from the Vadodara edition, and presenting them as local coverage
 *  for a city they were not printed in would be untrue.
 *
 *  Returns the label the section should use, so the heading always matches
 *  what the cards actually are. */
export function pressForCity(cityName: string, region?: string): {
  items: PressClipping[];
  label: string | null;
  publications: string;
} {
  const local = PRESS_CLIPPINGS.filter(
    (c) => c.edition?.toLowerCase() === cityName.toLowerCase(),
  );
  const items = local.length > 0 ? local : PRESS_CLIPPINGS;
  /* null means "do not name a place in the heading". A city with no edition
   * of its own still shows the coverage - the client asked for it on the
   * Mumbai pages on 31 Dec 2026 - but calling four Ahmedabad Times of India
   * cuttings "the Mumbai press" would be a plain untruth, so the heading
   * drops the place name instead and the cards speak for themselves. */
  const label: string | null =
    local.length > 0 ? cityName : region === "Gujarat" ? "Gujarat" : null;
  const names = Array.from(new Set(items.map((c) => c.publication)));
  const publications =
    names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return { items, label, publications };
}
