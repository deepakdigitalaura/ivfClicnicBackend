"use client";
import Image from "next/image";
import { ClosingCtaRow } from "@/components/closing-cta";
import { Calendar, MessageCircle, Phone, MapPin, Clock, Rotate3d } from "lucide-react";
import { Reveal, Magnetic } from "@/components/motion";
import { SiteHeader } from "@/components/site-header";
import { Doctors, SuccessStories, VideoHub, StatsStrip, Footer, InquiryForm } from "@/components/home-page";
import { SectionHead, Eyebrow, Faq } from "@/components/ivf-page";
import { FloatingCTA, MobileBottomBar, ScrollToTop } from "@/components/conversion";
import {
  GoogleReviews, CentreGallery, ContactInfo, CentreMap,
  LocalHighlights, HowToReach, Facilities, TreatmentsOffered, AvailableServicesSection,
  AccreditationStrip, CityTreatmentPages,
} from "@/components/location-sections";
import { ReadingCarousel } from "@/components/reading-carousel";
import { LocalAwards, LocalPress } from "@/components/location-credibility";
import { readingForCity } from "@/lib/location-reading";
import { CentreLocationMaps } from "@/components/centre-location-maps";
import { AboutBfiSection } from "@/components/about-bfi-section";
import { CalculatorCrossLinks } from "@/components/calculator-cross-links";
import { LocationArticles } from "@/components/location-articles";
import type { BlogPost } from "@/lib/blogs";
import { Editable, EditableImage } from "@/components/editor/Editable";
import { useEdit } from "@/components/editor/edit-context";
import type { Centre } from "@/lib/locations";
import { cityBySlug, doctorSlugsForCity, cityHasOwnPage, centresForCity, centreHref, cityHref } from "@/lib/locations";
import type { ResolvedCentre } from "@/lib/location-content";
import { womensHealthServices } from "@/lib/womens-health";
import { doctorBySlug, toDoctorCard } from "@/lib/doctors";
import { getReviews } from "@/lib/reviews";
import { testimonialsForCentre } from "@/lib/video-testimonials";

/* `<Editable>` is inert on the public site and click-to-edit inside
 * /edit/centres/<city>/<slug>. `path` is the dot-path into the centres-doc
 * SOURCE draft (see materializeCentreSource). */
const ed = (path: string, value: string, rich = true) => (
  <Editable path={path} rich={rich}>{value}</Editable>
);
// HTML helpers for the italic rose accent word used in section headings.
// The class strings match the JSX className equivalents so styled output is identical.
const EM = 'class="font-display italic text-[color:var(--rose)]"';
const EMS = 'class="font-display italic text-[color:var(--rose-soft)]"';
const em = (t: string, soft = false) => `<em ${soft ? EMS : EM}>${t}</em>`;

/* CenterPage — data-driven template for /locations/[city]/[center].
 * One Centre object renders the entire page: NAP, map, geo, hours,
 * facilities, treatments, doctors, areas served, landmarks, how-to-reach,
 * FAQs and verified reviews. Reused by every centre, every city. */
export function CenterPage({ centre, cmsBlogs, stats }: { centre: Centre | ResolvedCentre; cmsBlogs?: BlogPost[]; stats?: { value: string; l: string }[] }) {
  const editing = !!useEdit()?.editMode;
  const sl = (centre as ResolvedCentre).sectionLabels ?? {};
  const city = cityBySlug(centre.citySlug);
  // City-based doctor team (not branch-based): every centre in a city shows
  // the same doctors, with Dr. Himanshu Bavishi always included.
  const docs = doctorSlugsForCity(centre.citySlug)
    .map((slug) => doctorBySlug(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d))
    .map(toDoctorCard);
  const reviews = getReviews(centre.reviewsKey ?? centre.slug);
  // Pooled from doctors who consult at THIS centre (branch-level), falling
  // back to the city-wide pool only when none of them have a testimonial on
  // file. Empty → hide the section entirely (same data-honesty rule as
  // city/doctor/treatment pages).
  const centreStories = testimonialsForCentre(centre.slug, centre.citySlug);
  // Single-centre cities can name the centre after the city itself (e.g. Bhuj,
  // Anand) — avoid rendering "Bhuj, Bhuj". Multi-centre cities never collide.
  const cityName = city?.name;
  const sameAsCity = !!cityName && cityName === centre.area;
  // Other built centres in the same city, plus the city hub URL. Both are
  // null/empty for a single-centre city, which hides the section.
  const centresInCity = centresForCity(centre.citySlug).filter((c) => c.built);
  const siblingCentres = centresInCity.filter((c) => c.slug !== centre.slug);
  const cityHub = cityHref(centre.citySlug);
  const centreReading = readingForCity(centre.citySlug);
  /* Ahmedabad is held at the layout it had before 19 Nov, by request: the
   * combined centres map rather than per-centre map cards, and no About BFI
   * band (the page already carries "Your trusted fertility partner in …"
   * and "Why choose Bavishi Fertility Institute in …", which say much the
   * same). Every other city keeps the newer treatment. */
  const heldAtPreviousLayout = centre.citySlug === "ahmedabad";
  /* A city with a single built centre has no /locations/<city>/<centre>
   * route — the centre is served at the city path, so this page IS that
   * city's page. Heading after the street-level area buries the word people
   * actually search: /locations/surat read "Best IVF Centre in Lal Darwaja,
   * Surat" and named twelve more sections after Lal Darwaja, which outnumbered
   * "Surat" on the page 36 to 31. The address, landmarks and directions below
   * still carry the real locality, so nothing is hidden. */
  const collapsedCity = !!cityName && !cityHasOwnPage(centre.citySlug);
  const headingArea = collapsedCity ? cityName! : centre.area;
  const areaCity = sameAsCity || collapsedCity ? headingArea : `${centre.area}${cityName ? `, ${cityName}` : ""}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-[color:var(--ivory)]">
        <nav className="container-px mx-auto flex max-w-[1400px] items-center gap-2 py-3 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <a href="/" className="hover:text-[color:var(--rose)]">Home</a>
          <span>/</span>
          <a href="/locations" className="hover:text-[color:var(--rose)]">Locations</a>
          <span>/</span>
          {cityHasOwnPage(centre.citySlug) ? (
            <>
              <a href={`/locations/${centre.citySlug}`} className="hover:text-[color:var(--rose)]">{city?.name}</a>
              <span>/</span>
              <span className="font-medium text-[color:var(--plum)]">{areaCity}</span>
            </>
          ) : (
            // Single-centre city is served at /locations/[city] — the city name
            // is the page itself, so it's the final (plain) crumb.
            <span className="font-medium text-[color:var(--plum)]">{city?.name}</span>
          )}
        </nav>
      </div>

      {/* Hero */}
      <section className="gradient-warm noise relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-20 h-[34rem] w-[34rem] rounded-full bg-[color:var(--rose)]/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-24 h-[28rem] w-[28rem] rounded-full bg-[color:var(--plum)]/15 blur-3xl" />
        </div>
        <div className="container-px mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow>{sameAsCity ? centre.area : `${city?.name} · ${centre.area}`}{centre.isHeadOffice ? " · Head Office" : ""}</Eyebrow></Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 text-4xl font-medium leading-[1.05] text-[color:var(--plum)] md:text-5xl lg:text-[3.5rem] text-balance">
                {ed("sectionLabels.heroTitle", sl.heroTitle || `Best IVF Centre in ${em(areaCity)}`)}
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">{ed("intro", centre.intro)}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-6 space-y-2.5">
                <div className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[color:var(--plum)]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--rose)]" /> {ed("address", centre.address)}
                </div>
                <div className="flex items-center gap-2.5 text-[15px] text-[color:var(--plum)]">
                  <Clock className="h-4 w-4 shrink-0 text-[color:var(--rose)]" /> {ed("hours", centre.hours)}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic as="a" href="#book" className="btn-luxury group inline-flex items-center gap-2 rounded-full bg-[color:var(--rose)] px-6 py-3.5 text-sm font-semibold text-white shadow-soft"><Calendar className="h-4 w-4" /> Book Consultation</Magnetic>
                <Magnetic as="a" href={`tel:+${centre.phone}`} className="btn-luxury inline-flex items-center gap-2 rounded-full border border-[color:var(--plum)]/15 bg-white/70 px-6 py-3.5 text-sm font-semibold text-[color:var(--plum)] backdrop-blur transition-all hover:bg-white"><Phone className="h-4 w-4" /> {centre.phoneLabel}</Magnetic>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-white shadow-lift ring-1 ring-black/5">
                {centre.hero360Url ? (
                  <>
                    <iframe
                      src={centre.hero360Url}
                      title={`360° view of ${centre.fullName}`}
                      className="absolute inset-0 h-full w-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <span className="pointer-events-none absolute left-1/2 top-3 z-10 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[color:var(--plum)]/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-white shadow-soft backdrop-blur">
                      <Rotate3d className="h-3.5 w-3.5" /> 360° View · Drag to explore
                    </span>
                  </>
                ) : editing ? (
                  <EditableImage path="image" src={centre.image} alt={`${centre.fullName} — IVF centre`} className="absolute inset-0 h-full w-full object-cover object-top" />
                ) : (
                  <Image src={centre.image} alt={`${centre.fullName} — IVF centre`} fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover object-top" />
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <StatsStrip stats={stats} />

      {/* Overview */}
      <section className="bg-[color:var(--rose-soft)]/40 py-8 md:py-14">
        <div className="container-px mx-auto max-w-[1400px]">
          <SectionHead eyebrow={ed("sectionLabels.overviewEyebrow", sl.overviewEyebrow || `About the ${headingArea} centre`)} title={ed("sectionLabels.overviewTitle", sl.overviewTitle || `Fertility care in ${em(headingArea)}${city?.name && !sameAsCity && !collapsedCity ? `, ${city.name}` : ""}`)} />
          <div className="mt-6 max-w-3xl space-y-5 text-[17px] leading-relaxed text-muted-foreground">
            <Reveal><p>{ed("intro", centre.intro)}</p></Reveal>
          </div>
        </div>
      </section>

      {/* Sibling centres + the city hub.
       *  A centre page previously linked back to its city only through the
       *  breadcrumb, which is easy to miss and carries almost no anchor
       *  weight. This band names the other centres in the same city and
       *  links the city hub explicitly, which is the page most of the
       *  city-level queries should land on. */}
      {siblingCentres.length > 0 && cityHub ? (
        <section className="container-px mx-auto max-w-[1400px] py-8 md:py-12">
          <div className="rounded-3xl border border-border/70 bg-card p-6 shadow-soft md:p-9">
            <Eyebrow>Our {city?.name} centres</Eyebrow>
            <h2 className="mt-3 text-2xl font-medium leading-tight text-[color:var(--plum)] md:text-3xl">
              {centre.area} is one of {centresInCity.length} Bavishi Fertility Institute centres in{" "}
              <em className="font-display italic text-[color:var(--rose)]">{city?.name}</em>
            </h2>
            <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-muted-foreground">
              All of them run the same protocols and the same laboratory standards, so choose on
              travel time — a treatment cycle needs several monitoring visits. See every centre on
              the{" "}
              <a href={cityHub} className="font-medium text-[color:var(--rose)] underline underline-offset-2">
                {city?.name} page
              </a>
              .
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {siblingCentres.map((s) => (
                <a
                  key={s.slug}
                  href={centreHref(s)}
                  className="rounded-full border border-border/70 bg-white px-5 py-2.5 text-sm font-medium text-[color:var(--plum)] shadow-soft transition-all hover:-translate-y-0.5 hover:border-[color:var(--rose)]/40 hover:text-[color:var(--rose)]"
                >
                  {s.area}, {city?.name}
                </a>
              ))}
              <a
                href={cityHub}
                className="rounded-full bg-[color:var(--rose)] px-5 py-2.5 text-sm font-medium text-white shadow-soft transition-all hover:-translate-y-0.5"
              >
                All {city?.name} centres
              </a>
            </div>
          </div>
        </section>
      ) : null}

      <LocalHighlights centre={centre} areaLabel={headingArea} />
      <HowToReach centre={centre} areaLabel={headingArea} />
      <Facilities items={centre.facilities} area={headingArea} labels={sl} />
      <AccreditationStrip
        area={headingArea}
        entries={[{ name: centre.fullName, artRegNo: centre.artRegNo, artRegHolder: centre.artRegHolder, accreditations: centre.accreditations }]}
      />
      <div className="bg-white"><TreatmentsOffered slugs={centre.treatments} area={headingArea} labels={sl} city={sameAsCity ? undefined : cityName} /></div>

      {/* Women's health & maternity services available at this centre (blush
          band: sits between the white Treatments section and ivory Doctors). */}
      {centre.womensHealth?.length ? (
        <AvailableServicesSection
          location={centre.area}
          services={womensHealthServices(centre.womensHealth)}
          tone="tint"
          labels={sl}
          city={sameAsCity ? undefined : cityName}
        />
      ) : null}

      {docs.length > 0 && (
        <Doctors
          docs={docs}
          eyebrow={ed("sectionLabels.doctorsEyebrow", sl.doctorsEyebrow || `Doctors at ${headingArea}`)}
          title={ed("sectionLabels.doctorsTitle", sl.doctorsTitle || `Meet the doctors at ${em(headingArea + " centre")}`)}
          subtitle={ed("sectionLabels.doctorsSubtitle", sl.doctorsSubtitle || `Our fertility specialists who consult at the ${headingArea} centre.`)}
        />
      )}

      {/* The city's own treatment pages - every "<treatment> in <city>" page this
          centre's city has. Sits after the doctors, same position as on the city
          hub, so the link grid does not interrupt Treatments -> Services ->
          Doctors. Renders nothing for a city with no such pages. */}
      <CityTreatmentPages citySlug={centre.citySlug} tone="white" />

      {centreStories.length > 0 && (
        <SuccessStories
          tone="tint"
          eyebrow={ed("sectionLabels.testimonialsEyebrow", sl.testimonialsEyebrow || "Testimonials")}
          title={ed("sectionLabels.testimonialsTitle", sl.testimonialsTitle || `${em(headingArea)} success stories`)}
          subtitle={ed("sectionLabels.testimonialsSubtitle", sl.testimonialsSubtitle || "Watch real families share their parenthood journeys with Bavishi Fertility Institute.")}
          showCta={false}
          carousel={centreStories.length > 3}
          stories={centreStories.map((v) => ({ id: v.youTubeId, src: v.videoSrc, n: v.name, q: v.quote, r: 5 }))}
        />
      )}

      {/* Verified reviews only — renders CTA / nothing until Places API supplies data */}
      <div className="bg-white">
        <GoogleReviews
          data={reviews}
          reviewsKey={centre.reviewsKey ?? centre.slug}
          profileUrl={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(centre.mapQuery)}`}
          title={ed("sectionLabels.reviewsTitle", sl.reviewsTitle || `${headingArea} patients ${em("on Google")}`)}
          subtitle={`Read verified reviews from families treated at our ${headingArea} centre.`}
        />
      </div>

      <VideoHub />

      <CentreGallery images={centre.gallery} tone="white" title={ed("sectionLabels.galleryTitle", sl.galleryTitle || `Inside our ${em(headingArea + " centre")}`)} subtitle={ed("sectionLabels.gallerySubtitle", sl.gallerySubtitle || "A look at our facilities and lab.")} />

      {/* Map */}
      <section className="bg-[color:var(--rose-soft)]/40 py-8 md:py-14">
        <div className="container-px mx-auto max-w-[1400px]">
          <SectionHead center eyebrow={ed("sectionLabels.mapEyebrow", sl.mapEyebrow || "How to reach")} title={ed("sectionLabels.mapTitle", sl.mapTitle || `Find the ${em(headingArea + " centre")}`)} subtitle={centre.address} />
          {/* Same card-on-map treatment the city hub uses, so a visitor
              who lands straight on a centre page gets the address,
              rating and directions without hunting for them. */}
          <div className="mt-10">{heldAtPreviousLayout ? <CentreMap query={centre.mapQuery} title={`${centre.fullName} — map`} /> : <CentreLocationMaps centres={[centre]} />}</div>
        </div>
      </section>

      {/* Reading — Ahmedabad's own articles plus the Gujarat CME write-ups.
       *  Only the Ahmedabad centres have a curated list; other cities fall
       *  through and render nothing. */}
      {centreReading.length > 0 && (
        <ReadingCarousel
          items={centreReading}
          tone="white"
          eyebrow="Reading"
          title={<>More on fertility treatment in <em className="font-display italic text-[color:var(--rose)]">{cityName}</em></>}
          subtitle={`Fertility guidance for patients in ${cityName}, plus the CME programmes and recognitions our doctors earn ${city?.region === "Gujarat" ? "across Gujarat" : "across the country"}.`}
        />
      )}

      {/* Awards and press — same Gujarat / Ahmedabad-edition subsets the
          city hub shows, so a visitor who lands straight on a centre page
          sees the same proof without having to go up a level. */}
      {cityName && !heldAtPreviousLayout && <AboutBfiSection city={cityName} />}

      {(city?.region === "Gujarat" || city?.region === "Maharashtra") && cityName && (
        <>
          <LocalAwards city={cityName} region={city.region} />
          <LocalPress city={cityName} region={city.region} />
        </>
      )}

      <ContactInfo centres={[centre]} withMap title={ed("sectionLabels.contactTitle", sl.contactTitle || `Contact the ${em(headingArea + " centre")}`)} subtitle={ed("sectionLabels.contactSubtitle", sl.contactSubtitle || "Call, WhatsApp or visit — we're here to help.")} />

      {/* FAQ */}
      <section className="container-px mx-auto max-w-3xl px-0 py-8 md:py-14">
        <div className="container-px">
          <SectionHead center eyebrow={ed("sectionLabels.faqEyebrow", sl.faqEyebrow || "FAQ")} title={ed("sectionLabels.faqTitle", sl.faqTitle || `${headingArea} — ${em("your questions answered")}`)} />
          <div className="mt-9 space-y-3">
            {centre.faqs.map((f, i) => <Faq key={i} q={ed(`faqs.${i}.q`, f.q, false)} a={ed(`faqs.${i}.a`, f.a, false)} />)}
          </div>
        </div>
      </section>

      {/* Fertility calculators — eight tools that already exist on the site.
          After the FAQ for the same reason as on the city hub: both answer
          "what do I do next", and it is the page's strongest internal-link
          block. */}
      <CalculatorCrossLinks />

      {/* Articles & Guides — posts tagged to this centre's city in the CMS.
          Placed here to mirror the city hub, which puts the same block after
          the calculators. Renders nothing at all when the city has no
          published posts tagged to it, so an untagged centre page is
          byte-for-byte what it was before. */}
      <LocationArticles posts={cmsBlogs ?? []} areaLabel={headingArea} />

      {/* CTA */}
      <section className="container-px mx-auto max-w-[1400px] py-8 md:py-14">
        <div className="relative overflow-hidden rounded-[2.5rem] gradient-dark px-8 py-16 text-center text-white noise md:px-16 md:py-20">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-3xl font-medium leading-[1.1] md:text-4xl lg:text-5xl text-balance">
              {ed("sectionLabels.ctaTitle", sl.ctaTitle || `Start your journey at our ${em(headingArea, true)} centre.`)}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <ClosingCtaRow phone={centre.phone} phoneLabel={centre.phoneLabel} whatsapp={centre.phone} />
            </div>
          </Reveal>
        </div>
      </section>

      <InquiryForm />
      <Footer />
      <FloatingCTA />
      <ScrollToTop />
      <MobileBottomBar />
    </div>
  );
}
