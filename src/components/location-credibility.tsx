"use client";

import { AwardsStage, PressStage } from "@/components/home-page";
import { SectionHead } from "@/components/ivf-page";
import { Reveal } from "@/components/motion";
import { awardsForRegion, REGION_AWARD_LABEL, pressForCity } from "@/lib/local-credibility";

/* Awards and press sections for the location pages - the Ahmedabad hub and
 * its centres, Surat, and (from 31 Dec 2026) the Mumbai hub and its five.
 *
 * Both reuse the carousels the homepage already ships, so the cards look
 * and behave exactly as they do there — no second implementation to keep
 * in step. What changes is the input: these are fed the Gujarat and
 * Ahmedabad subsets rather than the national list.
 *
 * Each section renders nothing when its list is empty, so a city with no
 * local recognition on file simply doesn't get the band. */

const MoreLink = ({ href, label }: { href: string; label: string }) => (
  <Reveal delay={0.25}>
    <div className="mt-8 text-center">
      <a
        href={href}
        className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-6 py-3 text-sm font-semibold text-[color:var(--plum)] shadow-soft transition-colors duration-300 hover:border-[color:var(--rose)]/40 hover:text-[color:var(--rose)]"
      >
        {label}
      </a>
    </div>
  </Reveal>
);

export function LocalAwards({ city, region }: { city: string; region?: string }) {
  const awards = awardsForRegion(region);
  const place = (region && REGION_AWARD_LABEL[region]) || region || city;
  if (awards.length === 0) return null;
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHead
          center
          eyebrow="Awards &amp; Recognition"
          title={
            <>
              Recognised as a leading{" "}
              <em className="font-display italic text-[color:var(--rose)]">
                IVF centre in {place}
              </em>
            </>
          }
          subtitle={
            place === city
              ? `Awards and recognitions earned in ${city}, and by Bavishi Fertility Institute across West India.`
              : `Awards and recognitions earned across ${place}, including ${city}.`
          }
        />
        <AwardsStage items={awards} />
        <MoreLink href="/awards" label="See all awards" />
      </div>
    </section>
  );
}

export function LocalPress({ city, region }: { city: string; region?: string }) {
  const { items, label, publications } = pressForCity(city, region);
  if (items.length === 0) return null;
  /* label is null for a city with no printed edition of its own. The
   * coverage is still shown, but the heading says "the press" rather than
   * naming a place the cuttings did not come from. */
  return (
    <section className="py-10 md:py-16">
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHead
          center
          eyebrow="News &amp; Media"
          title={
            <>
              Our work in the{" "}
              <em className="font-display italic text-[color:var(--rose)]">
                {label ? `${label} press` : "press"}
              </em>
            </>
          }
          subtitle={`Reported in ${publications}.`}
        />
        <PressStage items={items} />
        <MoreLink href="/press" label="Read all coverage" />
      </div>
    </section>
  );
}
