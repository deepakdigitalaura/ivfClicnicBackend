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
import { Footer, VideoHub, SuccessStories } from "@/components/home-page";
import { testimonialsForCity } from "@/lib/video-testimonials";
import { SectionHead, Faq } from "@/components/ivf-page";
import { FloatingCTA, MobileBottomBar, ScrollToTop } from "@/components/conversion";
import { ClosingCtaRow } from "@/components/closing-cta";
import { LocalAwards, LocalPress } from "@/components/location-credibility";
import { GoogleReviews } from "@/components/location-sections";
import { ReadingCarousel } from "@/components/reading-carousel";
import { CalculatorCrossLinks } from "@/components/calculator-cross-links";
import { readingForTreatmentCity } from "@/lib/location-reading";
import { Rich } from "@/components/rich-copy";
import { getReviews } from "@/lib/reviews";
import type { CityTreatmentView, CitySectionKey } from "@/lib/city-ivf";
import {
  CentresMapCards, CentresRows, CentresFeature,
  DoctorsGrid, DoctorsRows, DoctorsTiles,
  WhyCards, WhySplitList, WhyBand,
  WhyBfiCards, WhyBfiRows, WhyBfiPanel,
  CityVideoStories,
  ProcessCards, ProcessTimeline, ProcessStepper,
  CostTable, CostCards, CostPanel,
  AreasChips, AreasGrouped, AreasBand,
  EligibilityChecklist, EligibilitySplit, EligibilityRail,
  SiblingsCards, SiblingsList, SiblingsStrip,
  CitySkin,
  CitySection,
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
        <MapPin className="h-4 w-4" /> Our {v.centres.length === 1 ? "centre" : "centres"} in {v.cityName}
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
              <MapPin className="h-4 w-4" /> Our {v.centres.length === 1 ? "centre" : "centres"} in {v.cityName}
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

/* ---------------------------------------------------------------------
 * Six further heroes, added 23 Dec 2026. Three variants rotated across
 * 78 pages still read as one template however different the words are,
 * which was the client's objection. These six share no shell with the
 * original three: no rounded card, no centred stack, no side panel.
 * One hero is assigned per TOPIC, so a reader moving between treatments
 * sees a different page, while the three cities within a topic differ by
 * section variant and section order as before.
 * ------------------------------------------------------------------ */

/** Editorial: no card and no gradient. A rule, a very large serif H1 and
 *  a two-column lead, like the opening of a printed feature. */
function HeroEditorial({ v }: { v: CityTreatmentView }) {
  return (
    <section className="border-b border-border bg-[color:var(--color-ivory)]">
      <div className="container-px mx-auto max-w-[1400px] py-12 md:py-20">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-[color:var(--rose)]/30" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--rose)]">
              {v.hero.eyebrow}
            </span>
            <span className="h-px flex-1 bg-[color:var(--rose)]/30" />
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mx-auto mt-8 max-w-5xl text-balance text-center font-display text-4xl leading-[1.02] text-[color:var(--plum)] md:text-6xl lg:text-7xl">
            {v.hero.h1} <em className="italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-3xl text-center text-xl leading-relaxed text-muted-foreground md:columns-2 md:gap-10 md:text-left md:text-lg">
            {v.hero.lead}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-[color:var(--plum)]">
            {v.hero.badges.map((b, i) => (
              <li key={b} className="flex items-center gap-6">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-[color:var(--rose)]/50" />}
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="flex justify-center"><HeroCta v={v} /></div>
        </Reveal>
      </div>
    </section>
  );
}

/** Answer-first: the H1 sits under a bordered box that answers the page's
 *  question in one line, the way a reader scanning a result wants it. */
function HeroAnswer({ v }: { v: CityTreatmentView }) {
  return (
    <section className="bg-white">
      <div className="container-px mx-auto max-w-[1000px] py-12 md:py-16">
        <Reveal>
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--rose)]">
            {v.hero.eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-4 text-balance text-3xl font-medium leading-[1.08] text-[color:var(--plum)] md:text-5xl">
            {v.hero.h1} <em className="font-display italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-7 rounded-xl border-l-4 border-[color:var(--rose)] bg-[color:var(--color-ivory)] px-6 py-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[color:var(--rose)]">
              The short answer
            </p>
            <p className="mt-2 text-lg leading-relaxed text-[color:var(--plum)]">{v.hero.lead}</p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <dl className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {v.hero.badges.map((b) => (
              <div key={b} className="flex items-start gap-2.5 border-t border-border pt-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--rose)]" />
                <dt className="text-sm text-muted-foreground">{b}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.2}><HeroCta v={v} /></Reveal>
      </div>
    </section>
  );
}

/** Ledger: a numbered index of what the page covers runs down the left,
 *  the headline sits on the right. Looks like a document, not a banner. */
function HeroLedger({ v }: { v: CityTreatmentView }) {
  const index = v.layout.order
    .filter((k) => k === "intro" || k === "eligibility" || k === "process" || k === "centres" || k === "faqs")
    .map((k) =>
      k === "intro" ? v.introHeading
      : k === "eligibility" ? v.eligibility.heading
      : k === "process" ? v.process.heading
      : k === "centres" ? v.centresHeading
      : v.faqHeading,
    );
  return (
    <section className="border-b border-border bg-white">
      <div className="container-px mx-auto grid max-w-[1400px] gap-10 py-12 md:grid-cols-[1fr_320px] md:gap-16 md:py-18 lg:grid-cols-[1fr_380px]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--rose)]">
              <MapPin className="h-3.5 w-3.5" /> {v.hero.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-balance text-4xl font-medium leading-[1.04] text-[color:var(--plum)] md:text-5xl lg:text-[3.4rem]">
              {v.hero.h1} <em className="font-display italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{v.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.15}><Badges v={v} /></Reveal>
          <Reveal delay={0.2}><HeroCta v={v} /></Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              On this page
            </p>
            <ol className="mt-4 space-y-4">
              {index.map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="font-display text-sm text-[color:var(--rose)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-snug text-[color:var(--plum)]">{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Band: full-bleed rose, white type, CTA row inline. The loudest of the
 *  nine, used where the page is a straightforward commercial one. */
function HeroBand({ v }: { v: CityTreatmentView }) {
  return (
    <section className="relative overflow-hidden bg-[color:var(--rose)] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{ background: "radial-gradient(circle at 15% 15%, rgba(255,255,255,0.35), transparent 45%)" }}
      />
      <div className="container-px relative mx-auto max-w-[1400px] py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-sm bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em]">
                {v.hero.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 text-balance text-4xl font-medium leading-[1.03] md:text-5xl lg:text-6xl">
                {v.hero.h1} <em className="font-display italic text-white/85">{v.hero.h1Em}</em>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{v.hero.lead}</p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <ul className="space-y-3 border-t border-white/25 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {v.hero.badges.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-white/90">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap gap-3">
            <Magnetic
              as="a"
              href="/book-your-visit#book"
              className="btn-luxury inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[color:var(--rose)] shadow-soft"
            >
              Pay &amp; Book Appointment <ArrowRight className="h-4 w-4" />
            </Magnetic>
            <Magnetic
              as="a"
              href="#centres"
              className="btn-luxury inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3.5 text-sm font-semibold text-white"
            >
              <MapPin className="h-4 w-4" /> Our {v.centres.length === 1 ? "centre" : "centres"} in {v.cityName}
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Mosaic: the headline sits over an asymmetric grid of badge tiles in
 *  alternating tints. No panel, no band - a block composition. */
function HeroMosaic({ v }: { v: CityTreatmentView }) {
  const tints = [
    "bg-[color:var(--rose)]/10 text-[color:var(--plum)]",
    "bg-[color:var(--plum)] text-white",
    "bg-white text-[color:var(--plum)] border border-border",
    "bg-[color:var(--color-ivory)] text-[color:var(--plum)]",
  ];
  return (
    <section className="bg-white">
      <div className="container-px mx-auto max-w-[1400px] py-12 md:py-16">
        <Reveal>
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--rose)]">
            {v.hero.eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-medium leading-[1.04] text-[color:var(--plum)] md:text-5xl lg:text-6xl">
            {v.hero.h1} <em className="font-display italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
          </h1>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-5">
          <Reveal delay={0.1} className="md:col-span-3">
            <div className="h-full rounded-2xl bg-[color:var(--color-ivory)] p-7 md:p-9">
              <p className="text-lg leading-relaxed text-muted-foreground">{v.hero.lead}</p>
              <HeroCta v={v} />
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 md:col-span-2">
            {v.hero.badges.slice(0, 4).map((b, i) => (
              <Reveal key={b} delay={0.12 + i * 0.04} className="h-full">
                <div className={`flex h-full min-h-[92px] flex-col justify-center gap-2 rounded-2xl p-5 text-sm font-medium leading-snug ${tints[i % tints.length]}`}>
                  <span aria-hidden="true" className="block h-1 w-6 rounded-full bg-current opacity-40" />
                  {b}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Rule: a thin, quiet, text-only hero on ivory with a left rule. Used
 *  where the page's job is guidance rather than selling a procedure. */
function HeroRule({ v }: { v: CityTreatmentView }) {
  return (
    <section className="bg-[color:var(--color-ivory)]">
      <div className="container-px mx-auto max-w-[900px] py-14 md:py-20">
        <Reveal>
          <div className="border-l-2 border-[color:var(--rose)] pl-6 md:pl-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--rose)]">
              {v.hero.eyebrow}
            </span>
            <h1 className="mt-4 text-balance font-display text-4xl leading-[1.06] text-[color:var(--plum)] md:text-5xl">
              {v.hero.h1} <em className="italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
            </h1>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-8 text-xl leading-relaxed text-muted-foreground">{v.hero.lead}</p>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {v.hero.badges.map((b) => (
              <div key={b} className="bg-white px-5 py-4 text-sm text-[color:var(--plum)]">{b}</div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.2}><HeroCta v={v} /></Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------
 * Three further heroes, added 23 Dec 2026, for one reason: the three
 * original heroes (gradient, centred, split) each run on ~17-18 of the
 * 51 older city pages. Any new page reusing one of them reads as the
 * same page a reader has already seen. These three run ONLY on the 27
 * pages added in Dec 2026, so none of those shares a hero with a live
 * page. Same data, same single H1, same heading levels - arrangement
 * and styling are all that change.
 * ------------------------------------------------------------------ */

/** Frame: the whole hero sits inside one thin rose rule. Eyebrow in the
 *  top-left corner of the frame, headline across it, lead in a narrower
 *  right-hand measure, badges along the bottom edge as a divided row. */
function HeroFrame({ v }: { v: CityTreatmentView }) {
  return (
    <section className="bg-white">
      <div className="container-px mx-auto max-w-[1400px] py-10 md:py-14">
        <div className="rounded-[1.75rem] border border-[color:var(--rose)]/30 p-7 md:p-12">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--rose)]">
              <MapPin className="h-3.5 w-3.5" /> {v.hero.eyebrow}
            </span>
          </Reveal>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-14">
            <Reveal delay={0.05}>
              <h1 className="text-balance font-display text-4xl leading-[1.04] text-[color:var(--plum)] md:text-5xl lg:text-[3.6rem]">
                {v.hero.h1} <em className="italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="border-t border-border pt-5 text-lg leading-relaxed text-muted-foreground lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {v.hero.lead}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <ul className="mt-10 grid border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {v.hero.badges.slice(0, 4).map((b, i) => (
                <li
                  key={b}
                  className={`py-2 text-sm leading-snug text-[color:var(--plum)] lg:px-5 lg:py-0 ${i > 0 ? "lg:border-l lg:border-border" : "lg:pl-0"}`}
                >
                  <span className="mb-1.5 block font-display text-xs text-[color:var(--rose)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}><HeroCta v={v} /></Reveal>
        </div>
      </div>
    </section>
  );
}

/** Overlap: a deep plum block, with a white card lifted up over its lower
 *  edge. The headline sits on the plum, the lead and badges on the card,
 *  so the two halves interlock instead of sitting side by side. */
function HeroOverlap({ v }: { v: CityTreatmentView }) {
  return (
    <section className="bg-[color:var(--color-ivory)]">
      <div className="bg-[color:var(--plum)] pb-24 pt-12 text-white md:pb-32 md:pt-16">
        <div className="container-px mx-auto max-w-[1400px]">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70">
              <MapPin className="h-3.5 w-3.5" /> {v.hero.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-6 max-w-4xl text-balance font-display text-4xl leading-[1.04] md:text-5xl lg:text-6xl">
              {v.hero.h1} <em className="italic text-[color:var(--rose-soft)]">{v.hero.h1Em}</em>
            </h1>
          </Reveal>
        </div>
      </div>
      <div className="container-px mx-auto -mt-16 max-w-[1400px] pb-10 md:-mt-20 md:pb-14">
        <Reveal delay={0.1}>
          <div className="rounded-[1.75rem] bg-white p-7 shadow-soft md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <div>
                <p className="text-lg leading-relaxed text-muted-foreground">{v.hero.lead}</p>
                <HeroCta v={v} />
              </div>
              <ul className="grid gap-px self-start overflow-hidden rounded-xl bg-border">
                {v.hero.badges.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 bg-white px-5 py-3.5 text-sm text-[color:var(--plum)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--rose)]" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Marquee: strictly horizontal. Headline runs full width at the top, a
 *  divided strip of badges runs under it edge to edge, then the lead and
 *  the CTA sit on one baseline. No card, no panel, no colour block. */
function HeroMarquee({ v }: { v: CityTreatmentView }) {
  return (
    <section className="border-b border-border bg-white">
      <div className="container-px mx-auto max-w-[1400px] py-12 md:py-16">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[color:var(--rose)]">
            <MapPin className="h-3.5 w-3.5" /> {v.hero.eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 text-balance font-display text-4xl leading-[1.02] text-[color:var(--plum)] md:text-6xl lg:text-[4.2rem]">
            {v.hero.h1} <em className="italic text-[color:var(--rose)]">{v.hero.h1Em}</em>
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-10 flex flex-col border-y border-border sm:flex-row sm:items-stretch">
            {v.hero.badges.slice(0, 4).map((b, i) => (
              <li
                key={b}
                className={`flex-1 py-4 text-sm leading-snug text-[color:var(--plum)] sm:px-6 ${i === 0 ? "sm:pl-0" : "border-t border-border sm:border-l sm:border-t-0"}`}
              >
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16">
          <Reveal delay={0.15}>
            <p className="text-xl leading-relaxed text-muted-foreground">{v.hero.lead}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="lg:[&>div]:mt-0"><HeroCta v={v} /></div>
          </Reveal>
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

  /* Stable per-page number derived from the slug, so each page picks a
   * different trio of patient videos and keeps the same trio on every
   * build. Plain character sum - no randomness, no hydration mismatch. */
  const storyIndex = Array.from(v.slug).reduce((a, c) => a + c.charCodeAt(0), 0) % 10;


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
            <p className="text-lg leading-relaxed text-muted-foreground"><Rich text={p} /></p>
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
            <Faq key={f.q} q={f.q} a={<Rich text={f.a} />} />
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

  /* Patient video testimonials. Uses the project's own verified pool in
   * lib/video-testimonials.ts - the same one the city location pages use -
   * rather than a second list of our own. That file's rule stands: a video
   * appears on a city page only where the patient names that city (or the
   * shared Gujarat pool applies), and an empty pool hides the section.
   * Mumbai currently has no mapped videos, so Mumbai pages show none.
   * Rotated by slug so different pages open on a different story. */
  const cityStories = testimonialsForCity(v.citySlug)
    .filter((t) => !!t.youTubeId)
    .map((t) => ({ id: t.youTubeId as string, name: t.name, quote: t.quote, tag: t.tag }));
  const rotatedStories = cityStories.length
    ? [
        ...cityStories.slice(storyIndex % cityStories.length),
        ...cityStories.slice(0, storyIndex % cityStories.length),
      ]
    : [];
  const Videos = <CityVideoStories v={v} stories={rotatedStories} />;

  const sections: Record<CitySectionKey, React.ReactNode> = {
    intro: Intro,
    why: L.why === "band" ? <WhyBand v={v} /> : L.why === "splitList" ? <WhySplitList v={v} /> : <WhyCards v={v} />,
    whyBfi:
      L.whyBfi === "rows" ? <WhyBfiRows v={v} />
      : L.whyBfi === "panel" ? <WhyBfiPanel v={v} />
      : <WhyBfiCards v={v} />,
    areas: L.areas === "grouped" ? <AreasGrouped v={v} /> : L.areas === "band" ? <AreasBand v={v} /> : <AreasChips v={v} />,
    centres:
      L.centres === "rows" ? <CentresRows v={v} />
      : L.centres === "feature" ? <CentresFeature v={v} />
      : <CentresMapCards v={v} />,
    doctors:
      L.doctors === "rows" ? <DoctorsRows v={v} />
      : L.doctors === "tiles" ? <DoctorsTiles v={v} />
      : <DoctorsGrid v={v} />,
    eligibility: L.eligibility === "split" ? <EligibilitySplit v={v} /> : L.eligibility === "rail" ? <EligibilityRail v={v} /> : <EligibilityChecklist v={v} />,
    process:
      L.process === "timeline" ? <ProcessTimeline v={v} />
      : L.process === "stepper" ? <ProcessStepper v={v} />
      : <ProcessCards v={v} />,
    cost: Cost,
    siblings: L.siblings === "list" ? <SiblingsList v={v} /> : L.siblings === "strip" ? <SiblingsStrip v={v} /> : <SiblingsCards v={v} />,
    videos: Videos,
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

      {L.hero === "centred" ? <HeroCentred v={v} />
        : L.hero === "split" ? <HeroSplit v={v} />
        : L.hero === "editorial" ? <HeroEditorial v={v} />
        : L.hero === "answer" ? <HeroAnswer v={v} />
        : L.hero === "ledger" ? <HeroLedger v={v} />
        : L.hero === "band" ? <HeroBand v={v} />
        : L.hero === "mosaic" ? <HeroMosaic v={v} />
        : L.hero === "rule" ? <HeroRule v={v} />
        : L.hero === "frame" ? <HeroFrame v={v} />
        : L.hero === "overlap" ? <HeroOverlap v={v} />
        : L.hero === "marquee" ? <HeroMarquee v={v} />
        : <HeroGradient v={v} />}

      <CitySkin n={L.skin}>
        {L.order.map((key, i) => (
          <CitySection key={key} i={i}>{sections[key]}</CitySection>
        ))}
      </CitySkin>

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
