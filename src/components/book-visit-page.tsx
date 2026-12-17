"use client";
import { Phone, MessageCircle, Clock, MapPin, Calendar, Navigation, CreditCard, CalendarCheck, UserRound, Mail } from "lucide-react";
import { Reveal, Stagger, StaggerItem, Magnetic } from "@/components/motion";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/home-page";
import { SectionHead, Eyebrow, Faq } from "@/components/ivf-page";
import { FloatingCTA, MobileBottomBar, ScrollToTop } from "@/components/conversion";

/** The booking widget. Hosted by Teykon; the clinic's own booking calendar. */
const BOOKING_URL = "https://appointments.teykon.com.au/book/bavishi-fertility";

type Hero = { eyebrow?: string; lead?: string; em?: string; subtitle?: string };
type FaqItem = { q: string; a: string };
type Centre = { name: string; address: string; phone: string; phoneLabel: string; hours?: string; href?: string };

const DEFAULT_HERO: Hero = {
  eyebrow: "Appointments",
  lead: "Book your",
  em: "visit",
  subtitle:
    "Choose your centre, your doctor and a time that suits you — in a few minutes, without a phone call. You will get a confirmation by email and SMS straight away.",
};

/* How the booking screen works, step by step. Written for a first-time patient
 * who has never used an online booking tool. */
const STEPS = [
  { icon: MapPin, title: "Choose your centre", body: "Pick the one nearest you. All 14 are listed below." },
  { icon: CalendarCheck, title: "Pick a doctor, date and time", body: "Only free slots are shown, so whatever you pick is yours." },
  { icon: UserRound, title: "Fill in your details", body: "Name, mobile and email. Use a number that can receive SMS." },
  { icon: CreditCard, title: "Pay and you're booked", body: "UPI, card or net banking. Confirmation by email and SMS." },
];

const DEFAULT_FAQS: FaqItem[] = [
  { q: "Do I have to pay to book an appointment?", a: "Yes — the consultation fee is paid when you book, and it is shown on screen before payment. Paying at the time of booking is what holds your slot, so the time you choose is reserved for you." },
  { q: "What if I need to change or cancel my appointment?", a: "Call the centre you booked, on the number in your confirmation message, and the team will move you to another slot. Please give as much notice as you can so the time can be offered to someone else." },
  { q: "Can I book an online video consultation?", a: "Yes. Choose the online consultation option when you select the type of visit. You will receive a video link in your confirmation. This is useful if you live outside the city or want a second opinion before travelling." },
  { q: "Which centre should I choose?", a: "Choose the one nearest you — every centre offers consultations. Some treatments are carried out at specific centres with a laboratory, and if that applies to you the doctor will explain it at your first visit. The full list of centres is on this page." },
  { q: "What should I bring to my first visit?", a: "Your booking confirmation, a photo ID, and any previous reports — semen analysis, hormone tests, scans, or notes from a previous clinic. Bring whatever you have, even if it is old; it saves repeating tests." },
  { q: "Is my information kept private?", a: "Yes. What you write when booking is seen only by the clinical team at the centre you choose. Payment is handled over a secure connection by the booking system." },
  { q: "The booking screen is not loading — what do I do?", a: "Refresh the page, or try a different browser. If it still will not load, call us on +91 97126 22288 or message us on WhatsApp and we will book the appointment for you." },
];

export function BookVisitPage({
  hero,
  faqs,
  directory,
}: { hero?: Hero; faqs?: FaqItem[]; directory?: Centre[] } = {}) {
  const h = { ...DEFAULT_HERO, ...(hero ?? {}) };
  const faqList = faqs?.length ? faqs : DEFAULT_FAQS;
  const centreList = directory ?? [];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      {/* Breadcrumb */}
      <div className="border-b border-border/60 bg-[color:var(--ivory)]">
        <nav className="container-px mx-auto flex max-w-[1400px] items-center gap-2 py-3 text-xs text-muted-foreground" aria-label="Breadcrumb">
          <a href="/" className="hover:text-[color:var(--rose)]">Home</a>
          <span>/</span>
          <span className="font-medium text-[color:var(--plum)]">Book Your Visit</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="gradient-warm noise relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-20 h-[30rem] w-[30rem] rounded-full bg-[color:var(--rose)]/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-[color:var(--plum)]/15 blur-3xl" />
        </div>
        <div className="container-px mx-auto max-w-[1400px] py-16 text-center md:py-20">
          <Reveal><div className="flex justify-center"><Eyebrow>{h.eyebrow}</Eyebrow></div></Reveal>
          <Reveal delay={0.05}>
            <h1 className="mx-auto mt-5 text-4xl font-medium leading-[1.05] text-[color:var(--plum)] md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              {h.lead} <em className="font-display italic text-[color:var(--rose)]">{h.em}</em>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">{h.subtitle}</p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#book" className="inline-flex items-center gap-2 rounded-full bg-[color:var(--rose)] px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-110">
                <Calendar className="h-4 w-4" /> Pay &amp; Book Appointment
              </a>
              <a href="tel:+919712622288" className="inline-flex items-center gap-2 rounded-full border border-[color:var(--plum)]/15 bg-white px-6 py-3 text-sm font-semibold text-[color:var(--plum)] transition hover:border-[color:var(--rose)]/40">
                <Phone className="h-4 w-4" /> Prefer to call? +91 97126 22288
              </a>
            </div>
            <p className="mt-4 text-[13px] text-muted-foreground">
              The consultation fee is paid when you book &mdash; that is what holds your slot.
            </p>
          </Reveal>
        </div>
      </section>

      {/* How to book, step by step */}
      <section className="container-px mx-auto max-w-[1400px] py-10 md:py-16">
        <div>
          <SectionHead
            center
            eyebrow="Step by step"
            title={<>Booking, from start to <em className="font-display italic text-[color:var(--rose)]">confirmation</em></>}
            subtitle="Four steps, about two minutes."
          />
          <Stagger className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <StaggerItem key={s.title} className="h-full">
                  <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--rose)]/10 text-[color:var(--rose)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[color:var(--rose)]">Step {i + 1}</span>
                    </div>
                    <h3 className="mt-4 text-[17px] font-semibold leading-snug text-[color:var(--plum)]">{s.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{s.body}</p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* The booking widget */}
      <section id="book" className="scroll-mt-24 bg-[color:var(--rose-soft)]/30 py-10 md:py-14">
        <div className="container-px mx-auto max-w-[1400px]">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-[color:var(--ivory)] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--rose)]/10 text-[color:var(--rose)]">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-[15px] font-semibold text-[color:var(--plum)]">Choose your appointment</div>
                  <div className="text-[12.5px] text-muted-foreground">Takes about two minutes · consultation fee paid at booking · confirmation by email and SMS</div>
                </div>
              </div>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="text-[12.5px] font-semibold text-[color:var(--rose)] hover:underline">
                Open in a new tab
              </a>
            </div>
            <iframe
              src={BOOKING_URL}
              title="Book an appointment at Bavishi Fertility Institute"
              loading="lazy"
              className="h-[900px] w-full border-0 md:h-[820px]"
              allow="payment"
              referrerPolicy="origin"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-4 text-center text-[13px] text-muted-foreground">
            Trouble with the booking screen? Call <a href="tel:+919712622288" className="font-semibold text-[color:var(--plum)] hover:text-[color:var(--rose)]">+91 97126 22288</a> or{" "}
            <a href="https://wa.me/919712522289" target="_blank" rel="noopener noreferrer" className="font-semibold text-[color:var(--plum)] hover:text-[color:var(--rose)]">message us on WhatsApp</a> and we will book it for you.
          </p>
        </Reveal>
        </div>
      </section>

      {/* Locations directory */}
      {centreList.length > 0 && (
        <section className="container-px mx-auto max-w-[1400px] py-8 md:py-14">
          <SectionHead
            center
            eyebrow="Our Network"
            title={<>Find a Bavishi Fertility Institute <em className="font-display italic text-[color:var(--rose)]">near you</em></>}
            subtitle="14 fertility centres across 8 Indian cities. Choose the one nearest you when you book — phone and WhatsApp support is available 24×7, and centre visiting hours are listed below."
          />
          <Stagger className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {centreList.map((c) => (
              <StaggerItem key={c.name} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-[color:var(--rose)]/40 hover:shadow-lift">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[color:var(--rose)]/10 text-[color:var(--rose)]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <h3 className="text-[15px] font-semibold leading-snug text-[color:var(--plum)]">
                      {c.href ? (
                        <a href={c.href} className="transition-colors hover:text-[color:var(--rose)] hover:underline">{c.name}</a>
                      ) : c.name}
                    </h3>
                  </div>

                  <p className="mt-4 flex-1 text-[13px] leading-relaxed text-muted-foreground">{c.address}</p>

                  <a href={`tel:+${c.phone}`} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--plum)] transition-colors hover:text-[color:var(--rose)]">
                    <Phone className="h-4 w-4 text-[color:var(--rose)]" /> {c.phoneLabel}
                  </a>

                  {c.hours && (
                    <div className="mt-2 inline-flex items-start gap-2 text-[12px] text-muted-foreground">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--rose)]" />
                      <span>{c.hours}</span>
                    </div>
                  )}

                  <div className="mt-auto flex flex-nowrap items-center gap-1.5 border-t border-border/60 pt-4">
                    <a href="#book" className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[color:var(--rose)] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:brightness-110">
                      <Calendar className="h-3 w-3" /> Pay &amp; Book
                    </a>
                    {c.href && (
                      <a href={c.href} className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[color:var(--plum)]/15 px-2.5 py-1.5 text-[11px] font-semibold text-[color:var(--plum)] transition hover:bg-[color:var(--plum)]/5">
                        <Navigation className="h-3 w-3" /> About this centre
                      </a>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-[color:var(--rose-soft)]/40 py-8 md:py-14">
        <div className="container-px mx-auto max-w-3xl">
          <SectionHead center eyebrow="FAQ" title={<>Booking — <em className="font-display italic text-[color:var(--rose)]">answered</em></>} />
          <div className="mt-9 space-y-3">
            {faqList.map((f, i) => <Faq key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-px mx-auto max-w-[1400px] pb-8 md:pb-14">
        <div className="relative overflow-hidden rounded-[2.5rem] gradient-dark px-8 py-16 text-center text-white noise md:px-16 md:py-20">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-3xl font-medium leading-[1.1] md:text-4xl lg:text-5xl text-balance">
              Your journey to parenthood starts with <em className="font-display italic text-[color:var(--rose-soft)]">one appointment.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Magnetic as="a" href="#book" className="btn-luxury inline-flex items-center gap-2 rounded-full bg-[color:var(--rose)] px-6 py-3.5 text-sm font-semibold text-white shadow-glow"><Calendar className="h-4 w-4" /> Pay &amp; Book Appointment</Magnetic>
              <Magnetic as="a" href="tel:+919712622288" className="btn-luxury inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white"><Phone className="h-4 w-4" /> +91 97126 22288</Magnetic>
              <Magnetic as="a" href="https://wa.me/919712522289" target="_blank" rel="noopener noreferrer" className="btn-luxury inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white"><MessageCircle className="h-4 w-4" /> WhatsApp Us</Magnetic>
              <Magnetic as="a" href="/contact#book" className="btn-luxury inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white"><Mail className="h-4 w-4" /> Contact us</Magnetic>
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
