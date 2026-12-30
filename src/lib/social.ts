/* =====================================================================
 * Official Bavishi Fertility Institute social profiles.
 * ---------------------------------------------------------------------
 * One list, three consumers:
 *   1. the site footer (every page),
 *   2. the contact page,
 *   3. Organization.sameAs in the JSON-LD graph (src/lib/seo.ts).
 *
 * Keeping them together matters for search: Google uses sameAs to tie a
 * brand's profiles to the organisation entity, and a profile that is
 * visible on the page but missing from sameAs (or the other way round)
 * weakens that link. Supplied by the clinic, 30 Dec 2026.
 *
 * NOTE: the three URLs that were previously hard-coded in SITE.sameAs
 * included instagram.com/bavishifertility/. The clinic's own list gives
 * instagram.com/Bavishi_ivf/ instead, so that is what is used here.
 * ===================================================================== */

export type SocialPlatform =
  | "youtube"
  | "instagram"
  | "facebook"
  | "linkedin"
  | "x"
  | "pinterest";

export type SocialProfile = {
  platform: SocialPlatform;
  /** Accessible name — read aloud by screen readers, shown as the tooltip. */
  label: string;
  url: string;
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    platform: "youtube",
    label: "Bavishi Fertility Institute on YouTube",
    url: "https://www.youtube.com/@BavishiFertilityInstitute",
  },
  {
    platform: "instagram",
    label: "Bavishi Fertility Institute on Instagram",
    url: "https://www.instagram.com/Bavishi_ivf/",
  },
  {
    platform: "facebook",
    label: "Bavishi Fertility Institute on Facebook",
    url: "https://www.facebook.com/Bavishifertilityinstitute/",
  },
  {
    platform: "linkedin",
    label: "Bavishi Fertility Institute on LinkedIn",
    url: "https://in.linkedin.com/company/bavishi-fertility-institute",
  },
  {
    platform: "x",
    label: "Bavishi Fertility Institute on X",
    url: "https://x.com/Bavishi_IVF",
  },
  {
    platform: "pinterest",
    label: "Bavishi Fertility Institute on Pinterest",
    url: "https://in.pinterest.com/bavishiivf/",
  },
];

/** Just the URLs, in the same order — for Organization.sameAs. */
export const SOCIAL_SAME_AS: string[] = SOCIAL_PROFILES.map((p) => p.url);
