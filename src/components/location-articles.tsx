/* =====================================================================
 * Location Articles — the "Articles & Guides" grid for a centre page.
 * ---------------------------------------------------------------------
 * WHY THIS EXISTS
 *   The city hub (city-page.tsx) has always rendered location-tagged posts.
 *   The single-centre template did not: locations/[city]/page.tsx only built
 *   `cmsBlogs` on the multi-centre branch, so a post tagged to a
 *   single-centre city linked OUT to that city page and got nothing back.
 *   Bhavnagar, Bhuj, Anand, Vadodara and Varanasi all showed zero articles
 *   however many posts were tagged to them.
 *
 * WHY IT IS NOT SHARED WITH city-page.tsx
 *   It easily could be, and eventually should be. It is kept separate for
 *   now so that adding this section to the centre template cannot change a
 *   single pixel of the city hubs that are already live and already
 *   earning traffic. Merging the two is a later, separately verifiable job.
 *
 * NO PLACEHOLDERS, DELIBERATELY
 *   blogsForLocation() pads a short list with "coming soon" placeholder
 *   cards to fill a row of three. That suits a city hub that is expected to
 *   grow into them. Here the section renders ONLY real published posts and
 *   hides itself entirely when there are none — a centre page with one real
 *   article should show one card, not one card and two apologies.
 * ===================================================================== */
import { BookOpen, ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/ivf-page";
import { Stagger, StaggerItem } from "@/components/motion";
import type { BlogPost } from "@/lib/blogs";

export function LocationArticles({
  posts,
  areaLabel,
  subtitle,
}: {
  posts: BlogPost[];
  areaLabel: string;
  subtitle?: string;
}) {
  const published = posts.filter((p) => p.published);
  if (published.length === 0) return null;

  return (
    <section className="container-px mx-auto max-w-[1400px] py-8 md:py-14">
      <SectionHead
        center
        eyebrow="Blog"
        title={
          <>
            {areaLabel}{" "}
            <em className="font-display italic text-[color:var(--rose)]">Articles &amp; Guides</em>
          </>
        }
        subtitle={
          subtitle ??
          `Fertility guidance for patients in ${areaLabel}, plus the CME programmes our doctors run with local societies.`
        }
      />
      <Stagger className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {published.map((b) => (
          <StaggerItem key={b.slug}>
            <a
              href={b.href}
              className="group flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[color:var(--rose)]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[color:var(--rose)]">
                <BookOpen className="h-3 w-3" /> {b.category}
              </span>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-[color:var(--plum)] transition-colors group-hover:text-[color:var(--rose)]">
                {b.title}
              </h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                {b.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-[color:var(--rose)]">
                Read article
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
