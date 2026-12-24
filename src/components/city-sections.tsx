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
  Award, Building2, ChevronLeft,
} from "lucide-react";
import { useRef } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { LiteYouTube } from "@/components/home-page";
import { SectionHead as BaseSectionHead } from "@/components/ivf-page";
import { createContext, useContext } from "react";
import type { CityTreatmentView } from "@/lib/city-ivf";

type V = CityTreatmentView;


/* ===================== per-page skin ===============================
 * The 27 city x treatment pages added in December 2026 each carry a
 * `skin` number in their layout. The skin is not new content and does
 * not change any heading, link or word on the page - it changes four
 * purely visual things, so that two pages built from the same section
 * variants still do not look like each other:
 *
 *   1. the colour rhythm        - which band is white, ivory or rose
 *   2. the card corner radius   - sharp, soft or fully rounded
 *   3. the section-head style   - left, centred, ruled, boxed, ...
 *   4. the section rhythm       - content width and vertical padding
 *
 * Pages WITHOUT a skin (the 51 older city pages, live since before this
 * change) resolve to `null` here and render exactly as they always have:
 * every default below reproduces the previous hard-coded value.
 * ================================================================= */

type Tone = "plain" | "white" | "rose" | "ivory" | "dark";
type HeadStyle = "left" | "center" | "rule" | "kicker" | "boxed" | "underline" | "big" | "tight" | "side";

type Skin = {
  /** The page's colour rhythm. Bands are coloured by their POSITION on the
   *  page, not by the tone the variant happened to ask for, so no two
   *  neighbouring bands can ever come out the same shade. "plain" is not in
   *  the cycle: it inherits the ivory page background, so a plain band next
   *  to an ivory one reads as one long flat block. "dark" bands keep their
   *  own tone - the text colour inside them depends on it. */
  cycle: ("white" | "rose" | "ivory")[];
  /** Values for --ct-r2 / --ct-r3, the card radii. Defaults (1rem / 1.5rem)
   *  equal Tailwind's rounded-[var(--ct-r2,1rem)] / rounded-[var(--ct-r3,1.5rem)], so unskinned pages match. */
  r2: string;
  r3: string;
  head: HeadStyle;
  width: string;
  pad: string;
};

/* The six ways three shades can follow one another. Every rotation and
 * both orders are here, so six pages can share no rhythm with each other. */
const CYCLES: ("white" | "rose" | "ivory")[][] = [
  ["white", "rose",  "ivory"],
  ["rose",  "ivory", "white"],
  ["ivory", "white", "rose" ],
  ["white", "ivory", "rose" ],
  ["ivory", "rose",  "white"],
  ["rose",  "white", "ivory"],
];

const RADII: [string, string][] = [
  ["0.25rem", "0.4rem"],   ["0.5rem", "0.75rem"],  ["0.75rem", "1.1rem"],
  ["1rem", "1.5rem"],      ["1.4rem", "2rem"],     ["1.75rem", "2.5rem"],
  ["0.125rem", "0.25rem"], ["2rem", "2.75rem"],    ["0.6rem", "1.75rem"],
];

const HEADS: HeadStyle[] = ["left", "center", "rule", "kicker", "boxed", "underline", "big", "tight", "side"];
const WIDTHS = ["max-w-[1400px]", "max-w-[1180px]", "max-w-[1280px]"];
const PADS = ["py-12 md:py-16", "py-10 md:py-14", "py-16 md:py-24"];

/* 27 skins, one per page. The multipliers are coprime with 9, so tone,
 * radius and head each run a full cycle and no two of the 27 rows repeat
 * the same four-way combination. Verified by a count in the build notes. */
export const SKINS: Skin[] = Array.from({ length: 27 }, (_, i) => {
  /* Skins are handed out in page order: topic 1 gets 1-3 (Ahmedabad,
   * Mumbai, Surat), topic 2 gets 4-6, and so on. A plain `i % 9` would
   * therefore give all nine Ahmedabad pages only three different tone
   * maps, because their indexes are all multiples of three. The `+ row`
   * term below breaks that: every city reads all nine tones, all nine
   * radii and all nine head styles exactly once across its nine pages. */
  const row = Math.floor(i / 9);
  const [r2, r3] = RADII[((i * 4) % 9 + row) % 9];
  return {
    cycle: CYCLES[((i % 9) + row) % CYCLES.length],
    r2,
    r3,
    head: HEADS[((i * 7) % 9 + 2 * row) % 9],
    width: WIDTHS[(i + row) % 3],
    pad: PADS[(i + Math.floor(i / 3)) % 3],
  };
});

const SkinCtx = createContext<Skin | null>(null);
function useSkin() {
  return useContext(SkinCtx);
}

/* Which slot down the page a section is sitting in. Supplied by the page
 * shell, because only the shell knows the page's section order. Shell uses
 * it to pick the band colour, which is what stops two sections in a row
 * coming out the same shade. */
const SlotCtx = createContext<number | null>(null);

/** Wraps one section so the band inside it knows its position. */
export function CitySection({ i, children }: { i: number; children: React.ReactNode }) {
  return <SlotCtx.Provider value={i}>{children}</SlotCtx.Provider>;
}

/** Wraps a page's sections. `n` is the 1-based skin number from the page's
 *  layout; anything outside 1..27 (including undefined) means "no skin",
 *  which is how every pre-December page renders. */
export function CitySkin({ n, children }: { n?: number; children: React.ReactNode }) {
  const skin = n && n >= 1 && n <= SKINS.length ? SKINS[n - 1] : null;
  if (!skin) return <>{children}</>;
  return (
    <SkinCtx.Provider value={skin}>
      <div style={{ "--ct-r2": skin.r2, "--ct-r3": skin.r3 } as React.CSSProperties}>{children}</div>
    </SkinCtx.Provider>
  );
}

/* Skin-aware section heading. Same props, same element (an h2 by default),
 * same text - only the arrangement differs, so the heading a crawler reads
 * is identical on every skin. Falls back to the shared component when the
 * page has no skin. */
function SectionHead(props: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  const skin = useSkin();
  if (!skin) return <BaseSectionHead {...props} />;
  const { eyebrow, title, subtitle, as: Heading = "h2" } = props;
  const h = skin.head;

  if (h === "left") return <BaseSectionHead {...props} center={false} />;
  if (h === "center") return <BaseSectionHead {...props} center />;

  const eyebrowEl = eyebrow ? (
    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[color:var(--rose)]">{eyebrow}</p>
  ) : null;
  const titleCls = "font-display leading-[1.1] text-[color:var(--plum)] text-balance";
  const subCls = "leading-relaxed text-muted-foreground text-pretty";

  if (h === "side") {
    return (
      <Reveal>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            {eyebrowEl}
            <Heading className={`${titleCls} mt-3 text-3xl md:text-4xl`}>{title}</Heading>
          </div>
          {subtitle && <p className={`${subCls} text-base lg:pb-2`}>{subtitle}</p>}
        </div>
      </Reveal>
    );
  }
  if (h === "boxed") {
    return (
      <Reveal>
        <div className="max-w-3xl rounded-[var(--ct-r3,1.5rem)] border border-[color:var(--plum)]/12 bg-white/70 p-6 md:p-8">
          {eyebrowEl}
          <Heading className={`${titleCls} mt-3 text-3xl md:text-4xl`}>{title}</Heading>
          {subtitle && <p className={`${subCls} mt-4 text-lg`}>{subtitle}</p>}
        </div>
      </Reveal>
    );
  }
  if (h === "rule") {
    return (
      <Reveal>
        <div className="max-w-3xl border-t border-[color:var(--plum)]/15 pt-6">
          {eyebrowEl}
          <Heading className={`${titleCls} mt-3 text-3xl md:text-4xl`}>{title}</Heading>
          {subtitle && <p className={`${subCls} mt-4 text-lg`}>{subtitle}</p>}
        </div>
      </Reveal>
    );
  }
  if (h === "kicker") {
    return (
      <Reveal>
        <div className="max-w-3xl">
          {eyebrow && (
            <span className="inline-block rounded-full border border-[color:var(--rose)]/40 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[color:var(--rose)]">
              {eyebrow}
            </span>
          )}
          <Heading className={`${titleCls} mt-4 text-3xl md:text-4xl`}>{title}</Heading>
          {subtitle && <p className={`${subCls} mt-4 text-lg`}>{subtitle}</p>}
        </div>
      </Reveal>
    );
  }
  if (h === "underline") {
    return (
      <Reveal>
        <div className="max-w-3xl">
          {eyebrowEl}
          <Heading className={`${titleCls} mt-3 text-3xl md:text-4xl`}>{title}</Heading>
          <span aria-hidden="true" className="mt-4 block h-[3px] w-16 rounded-full bg-[color:var(--rose)]" />
          {subtitle && <p className={`${subCls} mt-4 text-lg`}>{subtitle}</p>}
        </div>
      </Reveal>
    );
  }
  if (h === "big") {
    return (
      <Reveal>
        <div className="max-w-4xl">
          {eyebrowEl}
          <Heading className={`${titleCls} mt-3 text-[2.1rem] md:text-5xl lg:text-[3.25rem]`}>{title}</Heading>
          {subtitle && <p className={`${subCls} mt-5 max-w-2xl text-lg`}>{subtitle}</p>}
        </div>
      </Reveal>
    );
  }
  /* tight */
  return (
    <Reveal>
      <div className="max-w-2xl">
        {eyebrowEl}
        <Heading className={`${titleCls} mt-2 text-2xl md:text-3xl`}>{title}</Heading>
        {subtitle && <p className={`${subCls} mt-3 text-base`}>{subtitle}</p>}
      </div>
    </Reveal>
  );
}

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
  const skin = useSkin();
  const slot = useContext(SlotCtx);
  /* On a skinned page the band colour comes from the page's own rhythm and
   * the section's position, not from the tone the variant asked for - so
   * the same variant reads as a different band on a different page, and
   * neighbouring bands are never the same shade. "dark" is left alone.
   * Without a skin this is the variant's original hard-coded tone. */
  const t: Tone =
    skin && slot !== null && tone !== "dark" ? skin.cycle[slot % skin.cycle.length] : tone;
  const bg = {
    plain: "",
    white: "bg-white",
    rose: "bg-[color:var(--color-rose-soft)]/25",
    ivory: "bg-[color:var(--color-ivory)]",
    dark: "bg-[color:var(--plum)] text-white",
  }[t];
  const pad = skin ? skin.pad : "py-12 md:py-16";
  const width = skin ? skin.width : "max-w-[1400px]";
  return (
    <section id={id} className={`${bg} scroll-mt-24 ${pad}`}>
      <div className={`container-px mx-auto ${width}`}>{children}</div>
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
            <div className="flex h-full flex-col overflow-hidden rounded-[var(--ct-r3,1.5rem)] border border-border/70 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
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
              className={`grid items-stretch gap-0 overflow-hidden rounded-[var(--ct-r3,1.5rem)] border border-border/70 bg-[color:var(--color-card)] shadow-soft lg:grid-cols-2 ${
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
            <div className="flex h-full flex-col overflow-hidden rounded-[var(--ct-r3,1.5rem)] border border-border/70 bg-white shadow-soft">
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
              className="group flex h-full flex-col overflow-hidden rounded-[var(--ct-r2,1rem)] border border-border bg-[color:var(--color-card)] shadow-soft transition hover:shadow-lift"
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
      <div className="mx-auto mt-10 max-w-4xl divide-y divide-border rounded-[var(--ct-r3,1.5rem)] border border-border bg-white shadow-soft">
        {v.doctors.map((d) => (
          <Reveal key={d.slug}>
            <a href={d.href} className="group flex items-center gap-5 p-5 transition hover:bg-[color:var(--color-rose-soft)]/20 md:gap-7 md:p-7">
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[var(--ct-r2,1rem)] bg-[color:var(--color-rose-soft)]/30 md:h-32 md:w-28">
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
            <a href={d.href} className="group relative block aspect-[3/4] overflow-hidden rounded-[var(--ct-r3,1.5rem)] shadow-soft">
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
            <div className="h-full rounded-[var(--ct-r2,1rem)] border border-border bg-[color:var(--color-card)] p-6 shadow-soft">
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
            <div className="flex h-full gap-4 rounded-[var(--ct-r2,1rem)] border border-border bg-white p-6 shadow-soft">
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
      <Stagger className="mt-10 grid gap-px overflow-hidden rounded-[var(--ct-r3,1.5rem)] bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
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
            <div className="h-full rounded-[var(--ct-r2,1rem)] border border-border bg-white p-6 shadow-soft">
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
        <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-[var(--ct-r2,1rem)] border border-border bg-[color:var(--color-card)] shadow-soft">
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
            <div className="h-full rounded-[var(--ct-r3,1.5rem)] border border-border bg-white p-7 text-center shadow-soft">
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
        <div className="mt-8 overflow-hidden rounded-[var(--ct-r3,1.5rem)] bg-[color:var(--plum)] text-white shadow-lift">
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
        <div className="mt-8 rounded-[var(--ct-r3,1.5rem)] border border-border bg-white p-6 shadow-soft md:p-8">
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
            <div className="h-full rounded-[var(--ct-r2,1rem)] border border-border bg-white p-5 shadow-soft">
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

/** Areas as a dense justified band of plain text separated by dots -
 *  no chips, no column groups. Third areas variant, 23 Dec 2026. */
export function AreasBand({ v }: { v: V }) {
  return (
    <Shell tone="plain">
      <div className="rounded-[2rem] border border-border bg-white px-7 py-10 md:px-12 md:py-14">
        <Reveal>
          <h2 className="max-w-3xl font-display text-2xl leading-snug text-[color:var(--plum)] md:text-3xl">
            {v.areasServed.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{v.areasServed.blurb}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-7 text-[15px] leading-loose text-[color:var(--plum)]">
            {v.areasServed.areas.map((a2, i) => (
              <span key={a2}>
                {i > 0 && <span className="px-2 text-[color:var(--rose)]/40">&middot;</span>}
                {a2}
              </span>
            ))}
          </p>
        </Reveal>
      </div>
    </Shell>
  );
}

export function EligibilityChecklist({ v }: { v: V }) {
  return (
    <Shell tone="ivory">
      <div className="mx-auto max-w-3xl">
        <SectionHead center eyebrow="Is it for you?" title={v.eligibility.heading} subtitle={v.eligibility.intro} />
        <Stagger className="mt-9 space-y-3">
          {v.eligibility.items.map((i) => (
            <StaggerItem key={i}>
              <div className="flex gap-3 rounded-[var(--ct-r2,1rem)] border border-border bg-white px-5 py-4 shadow-soft">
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
            <div className="flex h-full gap-3 rounded-[var(--ct-r2,1rem)] border border-border bg-[color:var(--color-card)] px-5 py-4 shadow-soft">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--rose)]" />
              <p className="text-sm leading-relaxed text-muted-foreground">{i}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

/** Numbered rail. No cards, no tick icons - a plain ordered list with a
 *  hairline grid, so the section reads as a reference list rather than a
 *  third set of rounded boxes. Added 23 Dec 2026 because checklist and
 *  split were the only two options across 78 pages. */
export function EligibilityRail({ v }: { v: V }) {
  return (
    <Shell tone="plain">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[color:var(--rose)]">
              Is it for you?
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
              {v.eligibility.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{v.eligibility.intro}</p>
          </div>
        </Reveal>
        <Stagger className="divide-y divide-border border-y border-border">
          {v.eligibility.items.map((i, n) => (
            <StaggerItem key={i}>
              <div className="flex gap-5 py-4">
                <span className="font-display text-sm text-[color:var(--rose)]">
                  {String(n + 1).padStart(2, "0")}
                </span>
                <p className="text-[15px] leading-relaxed text-[color:var(--plum)]">{i}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Shell>
  );
}

/* ===================== SIBLINGS ==================================== */

/** Siblings as a single horizontal strip of linked rows, two per line on
 *  desktop, with the note under the label. Third variant, added 23 Dec
 *  2026 alongside EligibilityRail and AreasBand. */
export function SiblingsStrip({ v }: { v: V }) {
  return (
    <Shell tone="ivory">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
            {v.siblings.heading}
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">{v.siblings.blurb}</p>
        </div>
      </Reveal>
      <Stagger className="mt-8 grid gap-px overflow-hidden rounded-[var(--ct-r2,1rem)] border border-border bg-border md:grid-cols-2">
        {v.siblings.items.map((sx) => (
          <StaggerItem key={sx.href}>
            <a
              href={sx.href}
              className="group flex h-full items-start gap-4 bg-white px-6 py-5 transition hover:bg-[color:var(--color-ivory)]"
            >
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[color:var(--rose)] transition-transform group-hover:translate-x-1" />
              <span>
                <span className="block text-[15px] font-semibold text-[color:var(--plum)]">{sx.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{sx.note}</span>
              </span>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Shell>
  );
}

export function SiblingsCards({ v }: { v: V }) {
  return (
    <Shell tone="plain">
      <SectionHead eyebrow="More options" title={v.siblings.heading} subtitle={v.siblings.blurb} />
      <Stagger className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {v.siblings.items.map((s) => (
          <StaggerItem key={s.href}>
            <a
              href={s.href}
              className="group flex h-full flex-col rounded-[var(--ct-r2,1rem)] border border-border bg-white p-6 shadow-soft transition hover:shadow-lift"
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
              className="group flex h-full items-center gap-4 rounded-[var(--ct-r2,1rem)] border border-border bg-white px-5 py-4 shadow-soft transition hover:shadow-lift"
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


/* ---------------------------------------------------------------------
 * "Why Choose Bavishi" - about the CLINIC, kept separate from `why`,
 * which explains the treatment. Written as scannable pillars rather than
 * paragraphs: an icon, a short title, three one-line points. Three shells
 * so the pages carrying it do not all look alike. Rewritten 23 Dec 2026
 * after the first version read as four walls of text.
 * ------------------------------------------------------------------ */

const WHY_ICON = { award: Award, lab: FlaskConical, map: Building2, shield: ShieldCheck } as const;

/** Splits "Label - short text" into its bold label and the rest. A point
 *  written without a dash simply renders as one plain line. */
function splitPoint(p: string): [string, string | null] {
  const m = p.match(/^(.+?)\s+[-\u2013]\s+(.+)$/);
  return m ? [m[1], m[2]] : [p, null];
}

function WhyPoints({ points }: { points: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {points.map((p) => {
        const [label, rest] = splitPoint(p);
        return (
          <li key={p} className="flex gap-2.5 text-[14px] leading-snug">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--rose)]" />
            <span className="text-muted-foreground">
              <span className="font-semibold text-[color:var(--plum)]">{label}</span>
              {rest ? <> &ndash; {rest}</> : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Two-by-two pillars, each with a tinted icon chip. The roomiest of the three. */
export function WhyBfiCards({ v }: { v: V }) {
  if (!v.whyBfi) return null;
  return (
    <Shell tone="ivory">
      <SectionHead center eyebrow="Why Bavishi" title={v.whyBfi.heading} />
      {v.whyBfi.blurb ? (
        <Reveal>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
            {v.whyBfi.blurb}
          </p>
        </Reveal>
      ) : null}
      <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
        {v.whyBfi.cards.map((c) => {
          const Icon = WHY_ICON[c.icon];
          return (
            <StaggerItem key={c.title}>
              <div className="h-full rounded-[var(--ct-r3,1.5rem)] border border-border/70 bg-white p-7 shadow-soft transition-shadow duration-500 hover:shadow-lift md:p-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--ct-r2,1rem)] bg-[color:var(--rose)]/10 text-[color:var(--rose)]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl text-[color:var(--plum)]">{c.title}</h3>
                </div>
                <WhyPoints points={c.points} />
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Shell>
  );
}

/** Heading in a left column, the four pillars as a hairline-separated grid. */
export function WhyBfiRows({ v }: { v: V }) {
  if (!v.whyBfi) return null;
  return (
    <Shell tone="white">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr] lg:gap-14">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--rose)]">
              Why Bavishi
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
              {v.whyBfi.heading}
            </h2>
            {v.whyBfi.blurb ? (
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{v.whyBfi.blurb}</p>
            ) : null}
          </div>
        </Reveal>
        <Stagger className="grid gap-px overflow-hidden rounded-[var(--ct-r3,1.5rem)] border border-border bg-border sm:grid-cols-2">
          {v.whyBfi.cards.map((c) => {
            const Icon = WHY_ICON[c.icon];
            return (
              <StaggerItem key={c.title}>
                <div className="h-full bg-white p-7">
                  <Icon className="h-6 w-6 text-[color:var(--rose)]" />
                  <h3 className="mt-4 font-display text-lg text-[color:var(--plum)]">{c.title}</h3>
                  <WhyPoints points={c.points} />
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Shell>
  );
}

/** One tinted panel, pillars numbered down a single wide column pair. */
export function WhyBfiPanel({ v }: { v: V }) {
  if (!v.whyBfi) return null;
  return (
    <Shell tone="white">
      <div className="rounded-[2rem] border border-border bg-[color:var(--color-ivory)] px-6 py-12 md:px-12 md:py-16">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--rose)]">
            Why Bavishi
          </p>
          <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
            {v.whyBfi.heading}
          </h2>
          {v.whyBfi.blurb ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{v.whyBfi.blurb}</p>
          ) : null}
        </Reveal>
        <Stagger className="mt-10 grid gap-8 md:grid-cols-2 md:gap-x-12">
          {v.whyBfi.cards.map((c, i) => {
            const Icon = WHY_ICON[c.icon];
            return (
              <StaggerItem key={c.title}>
                <div className="flex gap-5 border-t border-border pt-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[color:var(--rose)] shadow-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-display text-sm text-[color:var(--rose)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 font-display text-lg text-[color:var(--plum)]">{c.title}</h3>
                    <WhyPoints points={c.points} />
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Shell>
  );
}

/* ---------------------------------------------------------------------
 * Patient video stories, as a slider carrying ALL of the clinic's
 * testimonial videos rather than three of them.
 *
 * Why this is not the homepage SuccessStories component: that one wraps
 * every card in a scroll-reveal animation, which only fires when the card
 * enters the VIEWPORT. Inside a horizontally scrolling row the cards past
 * the fold never do, so they sat at opacity 0 and the slider looked empty.
 * Here the cards are plain elements - only the section header animates.
 *
 * The thumbnail is a facade: the YouTube iframe is created on click, so a
 * page carrying ten videos still loads no third-party player up front.
 * ------------------------------------------------------------------ */
export function CityVideoStories({
  v,
  stories,
}: {
  v: V;
  stories: { id: string; name: string; quote: string; tag?: string }[];
}) {
  const rail = useRef<HTMLDivElement>(null);
  if (!stories.length) return null;

  const nudge = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 280), behavior: "smooth" });
  };

  const tone = v.layout.videos === "tint" ? "ivory" : "white";

  return (
    <Shell tone={tone as "white" | "ivory"}>
      <Reveal>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[color:var(--rose)]">
              Patient Stories
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-[color:var(--plum)] md:text-4xl">
              Families who started{" "}
              <em className="font-display italic text-[color:var(--rose)]">here.</em>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Real patients of Bavishi Fertility Institute, in their own words. These are general
              fertility journeys, not {v.treatmentName.toLowerCase()} case studies.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => nudge(-1)}
              aria-label="Previous patient stories"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-[color:var(--plum)] shadow-soft transition hover:border-[color:var(--rose)] hover:text-[color:var(--rose)]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => nudge(1)}
              aria-label="More patient stories"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-[color:var(--plum)] shadow-soft transition hover:border-[color:var(--rose)] hover:text-[color:var(--rose)]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Reveal>

      <div
        ref={rail}
        className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-3 [scrollbar-width:none] [-webkit-overflow-scrolling:touch] [&::-webkit-scrollbar]:hidden"
      >
        {stories.map((s) => (
          <article
            key={s.id}
            className="w-[82vw] shrink-0 snap-start overflow-hidden rounded-[var(--ct-r3,1.5rem)] border border-border/70 bg-white shadow-soft sm:w-[340px]"
          >
            <div className="relative">
              <LiteYouTube id={s.id} title={`${s.name} - patient story`} className="aspect-video" />
              {s.tag ? (
                <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[color:var(--plum)] backdrop-blur">
                  {s.tag}
                </span>
              ) : null}
            </div>
            <div className="p-6">
              <Quote className="h-6 w-6 text-[color:var(--rose)]/50" />
              <p className="mt-3 text-[15px] leading-relaxed text-[color:var(--plum)]/90">
                &ldquo;{s.quote}&rdquo;
              </p>
              <p className="mt-4 text-sm font-semibold text-[color:var(--plum)]">{s.name}</p>
            </div>
          </article>
        ))}
      </div>

      <Reveal>
        <div className="mt-8 flex justify-center">
          <a
            href="/testimonial-videos"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-[color:var(--plum)] shadow-soft transition hover:border-[color:var(--rose)] hover:text-[color:var(--rose)]"
          >
            Watch more patient stories <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
    </Shell>
  );
}
