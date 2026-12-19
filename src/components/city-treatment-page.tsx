"use client";

/* =====================================================================
 * CityTreatmentPage — the shell for /<treatment>-treatment-in-<city>.
 * ---------------------------------------------------------------------
 * Not one fixed layout. The brief for the 51 city pages is that each one
 * LOOKS different, not only reads differently, so this component renders
 * whatever `view.layout` asks for: a hero variant, a variant per section,
 * and the page's own section ORDER. The variants live in city-sections.tsx.
 *
 * What never varies is the structure a crawler sees: one H1 in the hero,
 * a keyword-bearing H2 per section, H3s per item — in whatever order the
 * page chose. Changing a page's look cannot change its semantics.
 *
 * Takes one plain serialisable object. No icons, functions or CMS
 * documents cross the server/client boundary — the route builds the view
 * and hands it over whole.
 * ===================================================================== */

import { MapPin, CheckCircle2, ArrowRight, FlaskConical, Building2, CalendarDays } from "lucide-react";
import { Reveal, Magnetic } from "@/components/motion";
import { SiteHeader } from "@/components/site-header";
import { Footer, VideoHub } from "@/components/home-page";
import { SectionHead, Faq } from "@/components/ivf-page";
import { FloatingCTA, MobileBottomBar, ScrollToTop } from "@/components/conversion";
import { ClosingCtaRow } from "@/components/closing-cta";
import { LocalAwards, LocalPress } from "@/components/location-credibility";
import { GoogleReviews } from "@/components/location-sections";
import { ReadingCarousel } from "@/components/reading-carousel";
import { CalculatorCrossLinks } from "@/components/calculator-cross-links";
import { readingForTreatmentCity } from "@/lib/location-reading";
import { getReviews } from "@/lib/reviews";
import type { CityTreatmentView, CitySectionKey } from "@/lib/city-ivf";
import {
  CentresMapCards, CentresRows, CentresFeature,
  DoctorsGrid, DoctorsRows, DoctorsTiles,
  WhyCards, WhySplitList, WhyBand,
  ProcessCards, ProcessTimeline, ProcessStepper,
  CostTable, CostCards, CostPanel,
  AreasChips, AreasGrouped,
  EligibilityChecklist, EligibilitySplit,
  SiblingsCards, SiblingsList,
} from "@/components/city-sections";

/* LocalAwards hardcodes "Recognised as a leading IVF centre in Gujarat"
 * and a subtitle reading "earned across Gujarat, including <city>", which
 * on Mumbai is simply untrue. Rather than edit a component the live
 * /locations pages depend on, those two blocks appear only on the Gujarat
 * cities here. The hardcoded framing is logged as its own task. */
const GUJARAT_CITIES = new Set(["ahmedabad", "surat", "vadodara", "bhuj", "bhavnagar", "anand"]);

/* ===================== heroes ====================================== */

function HeroCta({ v }: { v: CityTreatmentView }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <Magnetic
        as="a"
        href="/book-your-visit#book"
        className="btn-luxury inline-flex items-center gap-2 rounded-full bg-[color:var(--rose)] px-6 py-3.5 text-sm font-semibold text-white shadow-soft"
      >
        Pay &amp; Book Appointment <ArrowRight className="h-4 w-4" />
      </Magnetic>
      <Magnetic
        as="a"
        href="#centres"
        className="btn-luxury inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-semibold text-[color:var(--plum)]"
      >
        <MapPin className="h-4 w-4" /> Our centres in {v.cityName}
      </Magnetic>
    </div>
  );
}

function Badges({ v, centred = false }: { v: CityTreatmentView; centred?: boolean }) {
  return (
    <ul className={`mt-7 flex flex-wrap gap-2 ${centred ? "justify-center" : ""}`}>
      {v.hero.badges.map((b) => (
        <li
          key={b}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white/80 px-3 py-1.5 text-xs font-medium text-[color:var(--plum)]"
        >
          <CheckCircle2 className="h-3.5 w-3.5 text-[color:var(--rose)]" /> {b}
        </li>
      ))}
    </ul>
  );
}

function HeroGradient({ v }: { v: CityTreatmentView }) {
  return (
    <section className="container-px mx-auto max-w-[1400px] pb-6 pt-6 md:pb-10 md:pt-10">
      <div className="gradient-warm noise relative overflow-hidden rounded-[2rem] px-6 py-10 md:px-12 md:py-16">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--rose)]/25 bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--rose)]">
              <MapPin className="h-3.5 w-3.5" /> {v.hero.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-balance text-4xl font-medium leading-[1.05] text-[color:var(--plum)] md:text-5xl lg:text-6xl">
              {v.hero.h1} <em className="font-display italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{v.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.15}><Badges v={v} /></Reveal>
          <Reveal delay={0.2}><HeroCta v={v} /></Reveal>
        </div>
      </div>
    </section>
  );
}

/** Centred, full-bleed dark hero with a stat strip under it. */
function HeroCentred({ v }: { v: CityTreatmentView }) {
  const stats = [
    { icon: Building2, label: `${v.centres.length} ${v.centres.length === 1 ? "centre" : "centres"}`, note: v.cityName },
    { icon: FlaskConical, label: "Class 1000 lab", note: "Embryology" },
    { icon: CalendarDays, label: "Since 1998", note: "Institute practice" },
  ];
  return (
    <section className="gradient-dark noise relative overflow-hidden text-white">
      <div className="container-px mx-auto max-w-[1100px] py-14 text-center md:py-20">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-white/85">
            <MapPin className="h-3.5 w-3.5" /> {v.hero.eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 text-balance text-4xl font-medium leading-[1.05] md:text-5xl lg:text-6xl">
            {v.hero.h1} <em className="font-display italic text-[color:var(--rose-soft)]">{v.hero.h1Em}</em>
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{v.hero.lead}</p>
        </Reveal>
        <Reveal delay={0.18}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Magnetic
              as="a"
              href="/book-your-visit#book"
              className="btn-luxury inline-flex items-center gap-2 rounded-full bg-[color:var(--rose)] px-6 py-3.5 text-sm font-semibold text-white shadow-soft"
            >
              Pay &amp; Book Appointment <ArrowRight className="h-4 w-4" />
            </Magnetic>
            <Magnetic
              as="a"
              href="#centres"
              className="btn-luxury inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white"
            >
              <MapPin className="h-4 w-4" /> Our centres in {v.cityName}
            </Magnetic>
          </div>
        </Reveal>
      </div>
      <div className="border-t border-white/15">
        <div className="container-px mx-auto grid max-w-[1100px] divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center justify-center gap-3 py-5">
              <s.icon className="h-5 w-5 text-[color:var(--rose-soft)]" />
              <span className="text-sm font-semibold">{s.label}</span>
              <span className="text-xs text-white/55">{s.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Split hero: copy on the left, an at-a-glance facts panel on the right. */
function HeroSplit({ v }: { v: CityTreatmentView }) {
  const c = v.centres[0];
  return (
    <section className="container-px mx-auto max-w-[1400px] pb-6 pt-8 md:pb-12 md:pt-12">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--rose)]/25 bg-white px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-[color:var(--rose)]">
              <MapPin className="h-3.5 w-3.5" /> {v.hero.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-balance font-display text-4xl leading-[1.08] text-[color:var(--plum)] md:text-5xl">
              {v.hero.h1} <em className="italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{v.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.15}><Badges v={v} /></Reveal>
          <Reveal delay={0.2}><HeroCta v={v} /></Reveal>
        </div>
        <Reveal delay={0.12}>
          <div className="gradient-warm noise rounded-[2rem] p-7 md:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--rose)]">At a glance</p>
            <dl className="mt-5 divide-y divide-[color:var(--plum)]/10">
              {c && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">Centre</dt>
                  <dd className="text-right text-sm font-semibold text-[color:var(--plum)]">
                    {c.fullName}
                    <a
                      href={c.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-xs font-medium text-[color:var(--rose)] underline-offset-2 hover:underline"
                    >
                      Get directions
                    </a>
                  </dd>
                </div>
              )}
              {v.cost?.bands[0] && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">{v.treatmentName} cost</dt>
                  <dd className="text-right text-sm font-semibold text-[color:var(--plum)]">
                    From {v.cost.bands[0].price}
                    <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                      one cycle, medicines included
                    </span>
                  </dd>
                </div>
              )}
              {v.doctors.length > 0 && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">Doctors</dt>
                  <dd className="flex flex-col items-end gap-1 text-right">
                    {v.doctors.slice(0, 3).map((d) => (
                      <a
                        key={d.slug}
                        href={d.href}
                        className="text-sm font-semibold text-[color:var(--plum)] underline-offset-2 hover:text-[color:var(--rose)] hover:underline"
                      >
                        {d.name}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
              {c?.artRegNo && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">ART registration</dt>
                  <dd className="text-right text-sm font-semibold text-[color:var(--plum)]">{c.artRegNo}</dd>
                </div>
              )}
              {c && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">Open</dt>
                  <dd className="text-right text-sm font-semibold text-[color:var(--plum)]">{c.hours}</dd>
                </div>
              )}
              {c?.phoneLabel && (
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">Phone</dt>
                  <dd className="text-right text-sm font-semibold text-[color:var(--plum)]">
                    <a
                      href={`tel:${c.phoneLabel.replace(/[^+\d]/g, "")}`}
                      className="underline-offset-2 hover:text-[color:var(--rose)] hover:underline"
                    >
                      {c.phoneLabel}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ===================== page ======================================== */

export function CityTreatmentPage({ view }: { view: CityTreatmentView }) {
  const v = view;
  const L = v.layout;

  const Intro = (
    <section className="container-px mx-auto max-w-[1400px] py-8 md:py-12">
      <div className="mx-auto max-w-3xl space-y-5">
        <Reveal>
          <h2 className="font-display text-2xl leading-snug text-[color:var(--plum)] md:text-3xl">
            {v.introHeading}
          </h2>
        </Reveal>
        {v.intro.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <p className="text-lg leading-relaxed text-muted-foreground">{p}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );

  const Proof = (
    <>
      {GUJARAT_CITIES.has(v.citySlug) && (
        <>
          <LocalAwards city={v.cityName} />
          <LocalPress city={v.cityName} />
        </>
      )}
      <GoogleReviews data={getReviews(v.reviewsKey)} reviewsKey={v.reviewsKey} />
      <VideoHub />
    </>
  );

  const Faqs = (
    <section className="bg-white py-12 md:py-16">
      <div className="container-px mx-auto max-w-[1400px]">
        <SectionHead center eyebrow="Questions" title={v.faqHeading} />
        <div className="mx-auto mt-10 grid max-w-3xl gap-3">
          {v.faqs.map((f) => (
            <Faq key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );

  const Cost = v.cost
    ? L.cost === "panel" ? <CostPanel v={v} />
      : L.cost === "cards" ? <CostCards v={v} />
      : <CostTable v={v} />
    : null;

  /* Blog + CME. A city with no posts of its own falls back to the Gujarat
   * CME and conference write-ups, so every page carries the section. */
  const reading = readingForTreatmentCity(v.citySlug);
  const Blogs = reading.length > 0 && (
    <ReadingCarousel
      items={reading}
      eyebrow="Blog & CME"
      title={<>{v.cityName} <em className="font-display italic text-[color:var(--rose)]">Articles, Blogs &amp; CME</em></>}
      subtitle={`Fertility guidance for patients in ${v.cityName}, plus the CME programmes and conferences our doctors run across Gujarat.`}
      tone="white"
    />
  );

  const sections: Record<CitySectionKey, React.ReactNode> = {
    intro: Intro,
    why: L.why === "band" ? <WhyBand v={v} /> : L.why === "splitList" ? <WhySplitList v={v} /> : <WhyCards v={v} />,
    areas: L.areas === "grouped" ? <AreasGrouped v={v} /> : <AreasChips v={v} />,
    centres:
      L.centres === "rows" ? <CentresRows v={v} />
      : L.centres === "feature" ? <CentresFeature v={v} />
      : <CentresMapCards v={v} />,
    doctors:
      L.doctors === "rows" ? <DoctorsRows v={v} />
      : L.doctors === "tiles" ? <DoctorsTiles v={v} />
      : <DoctorsGrid v={v} />,
    eligibility: L.eligibility === "split" ? <EligibilitySplit v={v} /> : <EligibilityChecklist v={v} />,
    process:
      L.process === "timeline" ? <ProcessTimeline v={v} />
      : L.process === "stepper" ? <ProcessStepper v={v} />
      : <ProcessCards v={v} />,
    cost: Cost,
    siblings: L.siblings === "list" ? <SiblingsList v={v} /> : <SiblingsCards v={v} />,
    proof: Proof,
    blogs: Blogs,
    calculators: <CalculatorCrossLinks />,
    faqs: Faqs,
  };

  return (
    <div className="min-h-screen bg-[color:var(--color-ivory)]">
      <SiteHeader />

      <nav aria-label="Breadcrumb" className="container-px mx-auto max-w-[1400px] pt-4">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <li><a href="/" className="hover:text-[color:var(--rose)]">Home</a></li>
          <li aria-hidden="true">/</li>
          <li><a href={`/locations/${v.citySlug}`} className="hover:text-[color:var(--rose)]">{v.cityName}</a></li>
          <li aria-hidden="true">/</li>
          <li className="text-[color:var(--plum)]">{v.treatmentName} treatment</li>
        </ol>
      </nav>

      {L.hero === "centred" ? <HeroCentred v={v} /> : L.hero === "split" ? <HeroSplit v={v} /> : <HeroGradient v={v} />}

      {L.order.map((key) => (
        <div key={key}>{sections[key]}</div>
      ))}

      <section className="container-px mx-auto max-w-[1400px] py-8 md:py-14">
        <div className="gradient-dark noise relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center text-white md:px-16 md:py-20">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-medium leading-[1.1] md:text-4xl lg:text-5xl">
              {v.cta.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75">{v.cta.subtitle}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ClosingCtaRow />
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
      <ScrollToTop />
      <MobileBottomBar />
    </div>
  );
}
