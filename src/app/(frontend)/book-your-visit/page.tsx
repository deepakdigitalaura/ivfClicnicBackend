import type { Metadata } from "next";
import { BookVisitPage } from "@/components/book-visit-page";
import { JsonLd } from "@/components/json-ld";
import { PageSeoSchema } from "@/components/page-seo-schema";
import { breadcrumbSchema, faqSchema, abs, ORG_ID, WEBSITE_ID } from "@/lib/seo";
import { getAllResolvedCentres } from "@/lib/payload";
import { withPageSeoOverride } from "@/lib/page-seo";

const PATH = "/book-your-visit";
const DEFAULT_OG_IMAGE = "/assets/hero-mother-baby1.png";

/* Mirrors the FAQ list rendered by the component, so the schema and the page
 * never drift apart. Keep the two in step when either changes. */
const FAQS = [
  { q: "Do I have to pay to book an appointment?", a: "Yes — the consultation fee is paid when you book, and it is shown on screen before payment. Paying at the time of booking is what holds your slot, so the time you choose is reserved for you." },
  { q: "What if I need to change or cancel my appointment?", a: "Call the centre you booked, on the number in your confirmation message, and the team will move you to another slot. Please give as much notice as you can so the time can be offered to someone else." },
  { q: "Can I book an online video consultation?", a: "Yes. Choose the online consultation option when you select the type of visit. You will receive a video link in your confirmation. This is useful if you live outside the city or want a second opinion before travelling." },
  { q: "Which centre should I choose?", a: "Choose the one nearest you — every centre offers consultations. Some treatments are carried out at specific centres with a laboratory, and if that applies to you the doctor will explain it at your first visit. The full list of centres is on this page." },
  { q: "What should I bring to my first visit?", a: "Your booking confirmation, a photo ID, and any previous reports — semen analysis, hormone tests, scans, or notes from a previous clinic. Bring whatever you have, even if it is old; it saves repeating tests." },
  { q: "Is my information kept private?", a: "Yes. What you write when booking is seen only by the clinical team at the centre you choose. Payment is handled over a secure connection by the booking system." },
  { q: "The booking screen is not loading — what do I do?", a: "Refresh the page, or try a different browser. If it still will not load, call us on +91 97126 22288 or message us on WhatsApp and we will book the appointment for you." },
];

export async function generateMetadata(): Promise<Metadata> {
  const title = "Book Your Visit — Bavishi Fertility Institute";
  const description =
    "Book a fertility consultation online at any of our 14 centres across 8 cities. Choose your centre, doctor, date and time, pay securely and get instant confirmation.";
  return withPageSeoOverride(PATH, {
    title,
    description,
    alternates: { canonical: PATH },
    openGraph: {
      title,
      description,
      url: abs(PATH),
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
  });
}

export default async function Page() {
  // Centres come from the same live source the contact page uses, so the
  // directory here never drifts from /contact or the location pages.
  const resolvedCentres = await getAllResolvedCentres();
  const directory = resolvedCentres.map((c) => ({
    name: c.fullName || `${c.citySlug} — ${c.name}`,
    address: c.address,
    phone: c.phone,
    phoneLabel: c.phoneLabel,
    hours: c.hours,
    href: `/locations/${c.citySlug}/${c.slug}`,
  }));

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${abs(PATH)}#webpage`,
      url: abs(PATH),
      name: "Book Your Visit — Bavishi Fertility Institute",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      potentialAction: {
        "@type": "ReserveAction",
        name: "Book a fertility consultation",
        target: {
          "@type": "EntryPoint",
          urlTemplate: abs(PATH),
          actionPlatform: [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform",
          ],
        },
        result: { "@type": "Reservation", name: "Consultation appointment" },
      },
    },
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Book Your Visit", url: PATH },
    ]),
    faqSchema(FAQS),
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <PageSeoSchema path={PATH} />
      <BookVisitPage directory={directory} />
    </>
  );
}
