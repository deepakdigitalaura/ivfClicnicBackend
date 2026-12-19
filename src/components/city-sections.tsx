"use client";

/* =====================================================================
 * City page section variants.
 * ---------------------------------------------------------------------
 * The first build used one template for all 51 city x treatment pages:
 * same section order, same visual treatment, only the words changed.
 * The brief is the opposite - every page is to look different, not only
 * read differently - so each section here has two or three genuinely
 * different layouts, and each page picks a combination plus its own
 * section order (see CityTreatmentView["layout"]).
 *
 * Every variant renders the SAME data and the SAME heading levels, so
 * changing a page's look never changes what a crawler sees: one H1,
 * keyword-bearing H2s per section, H3s per item. Only the arrangement
 * and the styling differ.
 * ===================================================================== */

import Image from "next/image";
import {
  MapPin, Phone, Clock, ShieldCheck, FlaskConical, CheckCircle2,
  ArrowRight, Stethoscope, ChevronRight, ExternalLink, Navigation, Quote,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { SectionHead } from "@/components/ivf-page";
import type { CityTreatmentView } from "@/lib/city-ivf";

type V = CityTreatmentView;

/* ===================== shared bits ================================= */

function Shell({
  id,
  tone = "plain",
  children,
}: {
  id?: string;
  tone?: "plain" | "white" | "rose" | "ivory" | "dark";
  children: React.ReactNode;
}) {
  const bg = {
    plain: "",
    white: "bg-white",
    rose: "bg-[color:var(--color-rose-soft)]/25",
    ivory: "bg-[color:var(--color-ivory)]",
    dark: "bg-[color:var(--plum)] text-white",
  }[tone];
  return (
    <section id={id} className={`${bg} scroll-mt-24 py-12 md:py-16`}>
      <div className="container-px mx-auto max-w-[1400px]">{children}</div>
    </section>
  );
}

/* A map sitting on top of a centre card, exactly as the live location
 * pages render it: keyless Google embed, click anywhere to open Maps. */
function CentreMapHeader({ c }: { c: V["centres"][number] }) {
  return (
    <a
      href={c.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${c.fullName} on Google Maps`}
      className="group/map relative block h-[200px] w-full overflow-hidden border-b border-border/60"
    >
      <iframe
        title={`${c.fullName} — map`}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`}
        className="pointer-events-none h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11.5px] font-semibold text-[color:var(--plum)] shadow-soft">
        <MapPin className="h-3.5 w-3.5 text-[color:var(--rose)]" /> Maps
      </span>
      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--rose)] px-3 py-1.5 text-[11.5px] font-semibold text-white shadow-lift">
        <Navigation className="h-3.5 w-3.5" /> Open in Maps
      </span>
    </a>
  );
}

function CentreFacts({ c, compact = false }: { c: V["centres"][number]; compact?: boolean }) {
  return (
    <>
      <p className="mt-3 flex gap-2 text-sm leading-relaxed text-muted-foreground">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--rose)]" /> {c.address}
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
        <Phone className="h-4 w-4 shrink-0 text-[color:var(--rose)]" />
        <a href={`tel:+${c.phoneLabel.replace(/\D/g, "")}`} className="hover:text-[color:var(--rose)]">
          {c.phoneLabel}
        </a>
      </p>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="h-4 w-4 shrink-0 text-[color:var(--rose)]" /> {c.hours}
      </p>
      {c.artRegNo && (
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-[color:var(--color-ivory)] px-3 py-2 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--rose)]" />
          <span>
            ART Reg. <span className="font-medium text-[color:var(--plum)]">{c.artRegNo}</span>
            {c.artRegHolder ? <> · held under {c.artRegHolder}</> : null}
          </span>
        </p>
      )}
      {!compact && (
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          <span className="font-medium text-[color:var(--plum)]">Serves:</span>{" "}
          {c.areas.slice(0, 8).join(", ")}
          {c.areas.length > 8 ? " and nearby areas" : ""}
        </p>
      )}
    </>
  );
}

function LabBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[color:var(--rose)]/10 px-2.5 py-1 text-[11px] font-semibold text-[color:var(--rose)]">
      <FlaskConical className="h-3 w-3" /> Laboratory
    </span>
  );
}

/* ===================== CENTRES ===================================== */

/** A: three-up cards, each with its own map on top. */
export function CentresMapCards({ v }: { v: V }) {
  return (
    <Shell id="centres" tone="rose">
      <SectionHead eyebrow="Where to find us" title={v.centresHeading} />
      <Stagger className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {v.centres.map((c) => (
          <StaggerItem key={c.href}>
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
              <CentreMapHeader c={c} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-[color:var(--plum)]">
                    <a href={c.href} className="hover:text-[color:var(--rose)]">
                      {v.treatmentName} Centre in {c.name}
                    </a>
                  </h3>
                  {c.isLab && <LabBadge />}
                </div>
                <CentreFacts c={c} />
                <a
                  href={c.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--rose)] transition-all hover:gap-2.5"
                >
                  Centre details <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/** B: full-width alternating rows — map on one side, facts on the other. */
export function CentresRows({ v }: { v: V }) {
  return (
    <Shell id="centres" tone="white">
      <SectionHead center eyebrow="Where to find us" title={v.centresHeading} />
      <div className="mt-12 space-y-10">
        {v.centres.map((c, i) => (
          <Reveal key={c.href} delay={0.05 * i}>
            <div
              className={`grid items-stretch gap-0 overflow-hidden rounded-3xl border border-border/70 bg-[color:var(--color-card)] shadow-soft lg:grid-cols-2 ${
                i % 2 ? "lg:[&>a]:order-2" : ""
              }`}
            >
              <CentreMapHeader c={c} />
              <div className="flex flex-col justify-center p-7 md:p-9">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--rose)]">
                    Centre {String(i + 1).padStart(2, "0")}
                  </span>
                  {c.isLab && <LabBadge />}
                </div>
                <h3 className="mt-2 font-display text-2xl text-[color:var(--plum)]">
                  <a href={c.href} className="hover:text-[color:var(--rose)]">
                    {v.treatmentName} Centre in {c.name}
                  </a>
                </h3>
                <CentreFacts c={c} />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Shell>
  );
}

/** C: one feature panel — for cities with a single centre. */
export function CentresFeature({ v }: { v: V }) {
  return (
    <Shell id="centres" tone="ivory">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--rose)]">
          Where to find us
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
          {v.centresHeading}
        </h2>
      </Reveal>

      {/* Every centre carries its own map, not just the first one. The
       *  feature variant stays visually distinct from mapCards by using a
       *  taller map and a two-up grid rather than a three-up one. */}
      <Stagger className="mt-9 grid gap-6 lg:grid-cols-2">
        {v.centres.map((c) => (
          <StaggerItem key={c.href}>
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-border/70 bg-white shadow-soft">
              <a
                href={c.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${c.fullName} on Google Maps`}
                className="relative block h-[260px] w-full"
              >
                <iframe
                  title={`${c.fullName} — map`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`}
                  className="pointer-events-none h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <span className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--rose)] px-4 py-2 text-xs font-semibold text-white shadow-lift">
                  <ExternalLink className="h-3.5 w-3.5" /> Open in Maps
                </span>
              </a>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl text-[color:var(--plum)]">
                    <a href={c.href} className="hover:text-[color:var(--rose)]">
                      {v.treatmentName} Centre in {c.name}
                    </a>
                  </h3>
                  {c.isLab && <LabBadge />}
                </div>
                <CentreFacts c={c} />
                <a
                  href={c.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--rose)] transition-all hover:gap-2.5"
                >
                  Centre details <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

export function DoctorsGrid({ v }: { v: V }) {
  return (
    <Shell tone="white">
      <SectionHead eyebrow="Your team" title={v.doctorsHeading} subtitle={v.doctorsBlurb} />
      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {v.doctors.map((d) => (
          <StaggerItem key={d.slug}>
            <a
              href={d.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-[color:var(--color-card)] shadow-soft transition hover:shadow-lift"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[color:var(--color-rose-soft)]/30">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-[color:var(--plum)] group-hover:text-[color:var(--rose)]">
                  {d.name}
                </h3>
                <h4 className="mt-1 text-[11.5px] font-semibold uppercase tracking-wide text-[color:var(--rose)]">
                  {d.localityLabel}
                </h4>
                <p className="mt-1.5 text-xs text-muted-foreground">{d.credentials}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.specialty}</p>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[color:var(--rose)]">
                  <Stethoscope className="h-3.5 w-3.5" /> {d.experienceLabel}
                </p>
              </div>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/** B: wide rows, photo left, detail right — reads like a directory. */
export function DoctorsRows({ v }: { v: V }) {
  return (
    <Shell tone="ivory">
      <SectionHead eyebrow="Your team" title={v.doctorsHeading} subtitle={v.doctorsBlurb} />
      <div className="mx-auto mt-10 max-w-4xl divide-y divide-border rounded-3xl border border-border bg-white shadow-soft">
        {v.doctors.map((d) => (
          <Reveal key={d.slug}>
            <a href={d.href} className="group flex items-center gap-5 p-5 transition hover:bg-[color:var(--color-rose-soft)]/20 md:gap-7 md:p-7">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-[color:var(--color-rose-soft)]/30 md:h-32 md:w-28">
                <Image src={d.image} alt={d.name} fill sizes="120px" className="object-cover object-top" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-semibold text-[color:var(--plum)] group-hover:text-[color:var(--rose)]">
                  {d.name}
                </h3>
                <h4 className="mt-0.5 text-[11.5px] font-semibold uppercase tracking-wide text-[color:var(--rose)]">
                  {d.localityLabel}
                </h4>
                <p className="mt-1 text-xs text-muted-foreground">{d.credentials}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.specialty}</p>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 text-xs font-semibold text-[color:var(--rose)] md:inline-flex">
                <Stethoscope className="h-3.5 w-3.5" /> {d.experienceLabel}
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Shell>
  );
}

/** C: overlay tiles — photo fills the card, text sits on a scrim. */
export function DoctorsTiles({ v }: { v: V }) {
  return (
    <Shell tone="plain">
      <SectionHead center eyebrow="Your team" title={v.doctorsHeading} subtitle={v.doctorsBlurb} />
      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {v.doctors.map((d) => (
          <StaggerItem key={d.slug}>
            <a href={d.href} className="group relative block aspect-[3/4] overflow-hidden rounded-3xl shadow-soft">
              <Image
                src={d.image}
                alt={d.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-5 text-white">
                <h3 className="text-lg font-semibold">{d.name}</h3>
                <h4 className="mt-0.5 text-[11.5px] font-semibold uppercase tracking-wide text-white/80">
                  {d.localityLabel}
                </h4>
                <p className="mt-1 text-xs text-white/75">{d.credentials}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold">
                  {d.experienceLabel} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </span>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/* ===================== WHY ========================================= */

export function WhyCards({ v }: { v: V }) {
  return (
    <Shell tone="white">
      <SectionHead center eyebrow={`${v.treatmentName} in ${v.cityName}`} title={v.why.heading} />
      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {v.why.cards.map((c) => (
          <StaggerItem key={c.title}>
            <div className="h-full rounded-2xl border border-border bg-[color:var(--color-card)] p-6 shadow-soft">
              <h3 className="text-base font-semibold text-[color:var(--plum)]">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/** Heading across the top, numbered items in two columns.
 *  This was a two-column split with the heading alone on the left. With
 *  four tall cards beside it the left half scrolled empty for most of the
 *  section - reported 18 Dec 2026 - and the single column of cards made
 *  the section twice as tall as it needed to be. */
export function WhySplitList({ v }: { v: V }) {
  return (
    <Shell tone="ivory">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--rose)]">
          {v.treatmentName} in {v.cityName}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
          {v.why.heading}
        </h2>
      </Reveal>
      <Stagger className="mt-9 grid gap-4 md:grid-cols-2">
        {v.why.cards.map((c, i) => (
          <StaggerItem key={c.title}>
            <div className="flex h-full gap-4 rounded-2xl border border-border bg-white p-6 shadow-soft">
              <span className="font-display text-3xl leading-none text-[color:var(--rose)]/35">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base font-semibold text-[color:var(--plum)]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/** Dark band — highest contrast of the three. */
export function WhyBand({ v }: { v: V }) {
  return (
    <Shell tone="dark">
      <Reveal>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--rose-soft)]">
          {v.treatmentName} in {v.cityName}
        </p>
        <h2 className="mx-auto mt-3 max-w-3xl text-center font-display text-3xl leading-tight md:text-4xl">
          {v.why.heading}
        </h2>
      </Reveal>
      <Stagger className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
        {v.why.cards.map((c) => (
          <StaggerItem key={c.title}>
            <div className="h-full bg-[color:var(--plum)] p-6">
              <h3 className="text-base font-semibold text-white">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{c.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/* ===================== PROCESS ===================================== */

export function ProcessCards({ v }: { v: V }) {
  return (
    <Shell tone="rose">
      <SectionHead eyebrow="Step by step" title={v.process.heading} subtitle={v.process.blurb} />
      <Stagger className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {v.process.steps.map((s, i) => (
          <StaggerItem key={s.title}>
            <div className="h-full rounded-2xl border border-border bg-white p-6 shadow-soft">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--rose)]/10 text-sm font-semibold text-[color:var(--rose)]">
                {i + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[color:var(--plum)]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/** Vertical timeline with a connecting rule. */
export function ProcessTimeline({ v }: { v: V }) {
  return (
    <Shell tone="white">
      <SectionHead center eyebrow="Step by step" title={v.process.heading} subtitle={v.process.blurb} />
      <div className="relative mx-auto mt-12 max-w-3xl pl-10">
        <span className="absolute left-[15px] top-2 bottom-2 w-px bg-border" aria-hidden />
        <div className="space-y-8">
          {v.process.steps.map((s, i) => (
            <Reveal key={s.title} delay={0.04 * i}>
              <div className="relative">
                <span className="absolute -left-10 top-0 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-xs font-semibold text-[color:var(--rose)] shadow-soft">
                  {i + 1}
                </span>
                <h3 className="text-base font-semibold text-[color:var(--plum)]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Shell>
  );
}

/** Horizontal stepper — wide, numbered columns with a rule across the top. */
export function ProcessStepper({ v }: { v: V }) {
  return (
    <Shell tone="ivory">
      <SectionHead eyebrow="Step by step" title={v.process.heading} subtitle={v.process.blurb} />
      <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {v.process.steps.map((s, i) => (
          <StaggerItem key={s.title}>
            <div className="border-t-2 border-[color:var(--rose)]/30 pt-5">
              <span className="font-display text-4xl leading-none text-[color:var(--rose)]/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-sm font-semibold text-[color:var(--plum)]">{s.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/* ===================== COST ======================================== */

/* The "priced separately" list of ICSI / PICSI / PGT / TESA / freezing
 * prices was removed on 18 Dec 2026: a treatment page carries its own
 * treatment's price and nothing else, so the IVF pages quote IVF and the
 * IUI pages quote IUI. The figures still live in the cost sheet.
 * ------------------------------------------------------------------ */

/** A: a plain price table. */
/** Tailwind cannot take a computed column count, so the grid class is
 *  chosen from the number of price rows: a treatment with one published
 *  figure (IUI) must not render as one card stranded in a three-up grid. */
function bandCols(n: number) {
  return n >= 3 ? "sm:grid-cols-3" : n === 2 ? "sm:grid-cols-2" : "sm:grid-cols-1";
}

export function CostTable({ v }: { v: V }) {
  if (!v.cost) return null;
  return (
    <Shell id="cost" tone="white">
      <SectionHead eyebrow="Cost" title={v.cost.heading} subtitle={v.cost.blurb} />
      <Reveal delay={0.1}>
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-border bg-[color:var(--color-card)] shadow-soft">
          <table className="w-full text-left">
            <caption className="sr-only">
              {v.treatmentName} cost in {v.cityName} by age band
            </caption>
            <thead>
              <tr className="bg-[color:var(--color-rose-soft)]/40">
                <th scope="col" className="px-6 py-3 text-sm font-semibold text-[color:var(--plum)]">Age</th>
                <th scope="col" className="px-6 py-3 text-right text-sm font-semibold text-[color:var(--plum)]">
                  Expected total, medicines included
                </th>
              </tr>
            </thead>
            <tbody>
              {v.cost.bands.map((b) => (
                <tr key={b.label} className="border-t border-border">
                  <th scope="row" className="px-6 py-3.5 text-sm font-medium text-[color:var(--plum)]">{b.label}</th>
                  <td className="px-6 py-3.5 text-right text-base font-semibold text-[color:var(--rose)]">{b.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-border px-6 py-4 text-xs leading-relaxed text-muted-foreground">
            {v.cost.bandsNote}
          </p>
        </div>
      </Reveal>
    </Shell>
  );
}

/** B: three price cards side by side. */
export function CostCards({ v }: { v: V }) {
  if (!v.cost) return null;
  return (
    <Shell id="cost" tone="rose">
      <SectionHead center eyebrow="Cost" title={v.cost.heading} subtitle={v.cost.blurb} />
      <Stagger className={`mt-10 grid gap-5 ${bandCols(v.cost.bands.length)}`}>
        {v.cost.bands.map((b) => (
          <StaggerItem key={b.label}>
            <div className="h-full rounded-3xl border border-border bg-white p-7 text-center shadow-soft">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{b.label}</h3>
              <p className="mt-4 font-display text-4xl text-[color:var(--rose)]">{b.price}</p>
              <p className="mt-3 text-xs text-muted-foreground">one cycle, medicines included</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal delay={0.12}>
        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
          {v.cost.bandsNote}
        </p>
      </Reveal>
    </Shell>
  );
}

/** C: heading on top, then the dark price card sitting in the same grid
 *  as the factor cards, so no column is left standing empty. */
export function CostPanel({ v }: { v: V }) {
  if (!v.cost) return null;
  return (
    <Shell id="cost" tone="plain">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--rose)]">Cost</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
          {v.cost.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{v.cost.blurb}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-8 overflow-hidden rounded-3xl bg-[color:var(--plum)] text-white shadow-lift">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/15 px-7 py-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[color:var(--rose-soft)]">
              One cycle, medicines included
            </h3>
            <p className="text-xs text-white/55">Same price at every Bavishi centre</p>
          </div>
          <div className={`grid divide-y divide-white/15 sm:divide-x sm:divide-y-0 ${bandCols(v.cost.bands.length)}`}>
            {v.cost.bands.map((b) => (
              <div key={b.label} className="px-7 py-7">
                <p className="text-xs uppercase tracking-wide text-white/55">{b.label}</p>
                <p className="mt-2 font-display text-3xl leading-none md:text-4xl">{b.price}</p>
              </div>
            ))}
          </div>
          <p className="border-t border-white/15 px-7 py-5 text-xs leading-relaxed text-white/60">
            {v.cost.bandsNote}
          </p>
        </div>
      </Reveal>
    </Shell>
  );
}

/* The cost "what changes the number" cards and the closing estimate
 * paragraph were removed on 18 Dec 2026 at the client's instruction: the
 * cost section carries the price and the note printed with it, nothing
 * more. The explanation still lives in the cost sheet.
 * ------------------------------------------------------------------ */

/* ===================== AREAS ======================================= */

export function AreasChips({ v }: { v: V }) {
  return (
    <Shell tone="plain">
      <SectionHead eyebrow="Local" title={v.areasServed.heading} subtitle={v.areasServed.blurb} />
      <Reveal delay={0.1}>
        <div className="mt-8 rounded-3xl border border-border bg-white p-6 shadow-soft md:p-8">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[color:var(--plum)]">
            <MapPin className="h-4 w-4 text-[color:var(--rose)]" />
            Areas our {v.cityName} {v.centres.length === 1 ? "centre serves" : "centres serve"}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {v.areasServed.areas.map((a) => (
              <li
                key={a}
                className="rounded-full border border-border bg-[color:var(--color-ivory)] px-3.5 py-1.5 text-[13px] text-[color:var(--plum)]"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Shell>
  );
}

/** Areas grouped under the centre that serves them.
 *  Mumbai has 40+ localities. As one three-column bullet list that ran
 *  most of a screen tall with an empty heading column beside it. Grouped
 *  by centre it is a third of the height, and it answers the question the
 *  reader actually has - which branch is mine - instead of just listing
 *  place names. */
export function AreasGrouped({ v }: { v: V }) {
  return (
    <Shell tone="ivory">
      <SectionHead eyebrow="Local" title={v.areasServed.heading} subtitle={v.areasServed.blurb} />
      <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {v.centres.map((c) => (
          <StaggerItem key={c.href}>
            <div className="h-full rounded-2xl border border-border bg-white p-5 shadow-soft">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[color:var(--plum)]">
                <MapPin className="h-4 w-4 shrink-0 text-[color:var(--rose)]" />
                Near our {c.name} centre
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                {c.areas.join(" · ")}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/* ===================== ELIGIBILITY ================================= */

export function EligibilityChecklist({ v }: { v: V }) {
  return (
    <Shell tone="ivory">
      <div className="mx-auto max-w-3xl">
        <SectionHead center eyebrow="Is it for you?" title={v.eligibility.heading} subtitle={v.eligibility.intro} />
        <Stagger className="mt-9 space-y-3">
          {v.eligibility.items.map((i) => (
            <StaggerItem key={i}>
              <div className="flex gap-3 rounded-2xl border border-border bg-white px-5 py-4 shadow-soft">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--rose)]" />
                <p className="text-sm leading-relaxed text-muted-foreground">{i}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Shell>
  );
}

/** Heading across the top, items in two columns.
 *  Was heading-left / list-right, which left the left half of the screen
 *  blank for the whole section (reported 18 Dec 2026). */
export function EligibilitySplit({ v }: { v: V }) {
  return (
    <Shell tone="white">
      <Reveal>
        <Quote className="h-7 w-7 text-[color:var(--rose)]/40" />
        <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
          {v.eligibility.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{v.eligibility.intro}</p>
      </Reveal>
      <Stagger className="mt-8 grid gap-3 md:grid-cols-2">
        {v.eligibility.items.map((i) => (
          <StaggerItem key={i}>
            <div className="flex h-full gap-3 rounded-2xl border border-border bg-[color:var(--color-card)] px-5 py-4 shadow-soft">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--rose)]" />
              <p className="text-sm leading-relaxed text-muted-foreground">{i}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/* ===================== SIBLINGS ==================================== */

export function SiblingsCards({ v }: { v: V }) {
  return (
    <Shell tone="plain">
      <SectionHead eyebrow="More options" title={v.siblings.heading} subtitle={v.siblings.blurb} />
      <Stagger className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {v.siblings.items.map((s) => (
          <StaggerItem key={s.href}>
            <a
              href={s.href}
              className="group flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-soft transition hover:shadow-lift"
            >
              <h3 className="text-base font-semibold text-[color:var(--plum)] group-hover:text-[color:var(--rose)]">
                {s.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.note}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-[color:var(--rose)]">
                Read more <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/** A compact linked list — lighter than the card grid. Heading sits on
 *  top rather than in a left column, which used to scroll empty. */
export function SiblingsList({ v }: { v: V }) {
  return (
    <Shell tone="rose">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--rose)]">More options</p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight text-[color:var(--plum)]">
          {v.siblings.heading}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{v.siblings.blurb}</p>
      </Reveal>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {v.siblings.items.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-white px-5 py-4 shadow-soft transition hover:shadow-lift"
            >
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-[color:var(--plum)] group-hover:text-[color:var(--rose)]">
                  {s.label}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{s.note}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[color:var(--rose)]" />
            </a>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
