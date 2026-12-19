import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal-page";
import { SitemapPage } from "@/components/sitemap-page";
import { JsonLd } from "@/components/json-ld";
import { PageSeoSchema } from "@/components/page-seo-schema";
import { abs, WEBSITE_ID, ORG_ID, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { getPageBySlug, getPublishedPageSlugs } from "@/lib/payload";
import { withPageSeoOverride } from "@/lib/page-seo";
import { TreatmentPage } from "@/components/treatment-page";
import { cityTreatment, allCityTreatmentSlugs, isCityTreatmentSlug } from "@/lib/city-treatment";
import { CityTreatmentPage } from "@/components/city-treatment-page";
import { cityTreatmentView, assertUsable } from "@/lib/city-ivf";

const KNOWN_SLUGS = new Set([
  "privacy-policy",
  "terms-of-service",
  "refund-policy",
  "cookie-policy",
  "sitemap",
]);

/** Short window so CMS edits self-heal even when the admin save's
 *  revalidatePath() doesn't land on this PM2/disk fetch-cache deploy
 *  (see memory fetch-cache-revalidate-bug-pending-fix). */
export const revalidate = 300;

export async function generateStaticParams() {
  const cityPages = allCityTreatmentSlugs().map((slug) => ({ slug }));
  try {
    const slugs = await getPublishedPageSlugs();
    return [
      ...slugs.filter((s) => KNOWN_SLUGS.has(s)).map((slug) => ({ slug })),
      ...cityPages,
    ];
  } catch {
    return [];
  }
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  /* Pages with hand-written city copy carry their own title and description,
   * aimed at what that city actually searches for. Checked first so the old
   * generated metadata can't win. */
  const rewritten = cityTreatmentView(slug);
  if (rewritten) {
    return withPageSeoOverride(`/${slug}`, {
      title: rewritten.meta.title,
      description: rewritten.meta.description,
      alternates: { canonical: `/${slug}` },
      openGraph: {
        title: rewritten.meta.title,
        description: rewritten.meta.description,
        url: abs(`/${slug}`),
        type: "website",
        images: ["/assets/hero-mother-baby1.png"],
      },
    });
  }
  const ct = cityTreatment(slug);
  if (ct) {
    return withPageSeoOverride(`/${slug}`, {
      title: ct.treatment.meta.title,
      description: ct.treatment.meta.description,
      alternates: { canonical: `/${slug}` },
      openGraph: {
        title: ct.treatment.meta.ogTitle ?? ct.treatment.meta.title,
        description: ct.treatment.meta.ogDescription ?? ct.treatment.meta.description,
        url: abs(`/${slug}`),
        type: "website",
        images: [ct.treatment.meta.ogImage],
      },
    });
  }
  if (!KNOWN_SLUGS.has(slug)) return {};
  if (slug === "sitemap") {
    return withPageSeoOverride("/sitemap", {
      title: "Sitemap — Bavishi Fertility Institute",
      description: "Browse all pages on the Bavishi Fertility Institute website.",
      alternates: { canonical: "/sitemap" },
    });
  }
  const page = await getPageBySlug(slug);
  if (!page) return {};
  const path = `/${slug}`;
  const title = page.seo?.metaTitle || page.title;
  const description = page.seo?.metaDescription || page.hero?.subtitle || undefined;
  return withPageSeoOverride(path, {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: page.seo?.ogTitle || title,
      description: page.seo?.ogDescription || description,
      url: abs(path),
      type: "website",
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  /* City pages that have been rewritten with their own copy render the
   * local-first template. The rest still use the national one until their
   * copy is written the same way. */
  const rewritten = cityTreatmentView(slug);
  if (rewritten) {
    const v = assertUsable(rewritten);
    const graph = [
      {
        "@type": "MedicalWebPage",
        "@id": `${abs(`/${slug}`)}#webpage`,
        url: abs(`/${slug}`),
        name: v.meta.title,
        description: v.meta.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        /* The page is about this treatment in this city — spelling out the
         * area served is what separates it from the national page. */
        audience: { "@type": "Patient" },
        areaServed: { "@type": "City", name: v.cityName },
      },
      breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: v.cityName, url: `/locations/${v.citySlug}` },
        { name: `${v.treatmentName} treatment in ${v.cityName}`, url: `/${slug}` },
      ]),
      faqSchema(v.faqs),
    ];
    return (
      <>
        <JsonLd graph={graph} />
        <PageSeoSchema path={`/${slug}`} />
        <CityTreatmentPage view={v} />
      </>
    );
  }

  const ct = cityTreatment(slug);
  if (ct) {
    return <TreatmentPage slug={slug} />;
  }
  if (!KNOWN_SLUGS.has(slug)) notFound();

  if (slug === "sitemap") {
    const graph = [
      {
        "@type": "WebPage",
        "@id": `${abs("/sitemap")}#webpage`,
        url: abs("/sitemap"),
        name: "Sitemap",
        isPartOf: { "@id": WEBSITE_ID },
      },
      breadcrumbSchema([
        { name: "Home", url: "/" },
        { name: "Sitemap", url: "/sitemap" },
      ]),
    ];
    return (
      <>
        <JsonLd graph={graph} />
        <PageSeoSchema path="/sitemap" />
        <SitemapPage />
      </>
    );
  }

  const page = await getPageBySlug(slug);
  if (!page) notFound();

  const path = `/${slug}`;
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${abs(path)}#webpage`,
      url: abs(path),
      name: page.title,
      isPartOf: { "@id": WEBSITE_ID },
    },
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: page.title, url: path },
    ]),
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <PageSeoSchema path={path} />
      <LegalPage
        title={page.title}
        subtitle={page.hero?.subtitle}
        content={(page as unknown as Record<string, unknown>).content}
        lastUpdated={page.updatedAt}
      />
    </>
  );
}
