import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityPage } from "@/components/city-page";
import { CenterPage } from "@/components/center-page";
import { JsonLd } from "@/components/json-ld";
import { PageSeoSchema } from "@/components/page-seo-schema";
import {
  cityGraph, centerGraph, builtCityParams, centresForCity, cityHasOwnPage,
} from "@/lib/locations";
import {
  getCity, getCentre, getPublishedCitySlugs, getPublishedCentresForCity, getBlogsByLocationSlug,
  getHomepage,
} from "@/lib/payload";
import { toBlogPost } from "@/lib/blogs";
import { abs } from "@/lib/seo";
import { withPageSeoOverride } from "@/lib/page-seo";

/** Pre-render every built city from both code defaults and DB. */
export async function generateStaticParams() {
  const codeParams = builtCityParams();
  try {
    const dbSlugs = await getPublishedCitySlugs();
    const seen = new Set(codeParams.map((p) => p.city));
    return [...codeParams, ...dbSlugs.filter((s) => !seen.has(s)).map((s) => ({ city: s }))];
  } catch {
    return codeParams;
  }
}

/**
 * For a given city slug, determine whether it should render a city hub (multiple
 * centres) or a single-centre view, checking code array first then DB.
 */
async function isMultiCentreCity(city: string): Promise<boolean> {
  if (cityHasOwnPage(city)) return true;
  const dbCentres = await getPublishedCentresForCity(city);
  return dbCentres.length > 1;
}

/**
 * Resolve the sole centre slug for a single-centre city — code array first,
 * then DB (for new admin-added cities).
 */
async function resolveSoleCentreSlug(city: string): Promise<string | undefined> {
  const codeC = centresForCity(city).find((c) => c.built);
  if (codeC) return codeC.slug;
  const dbCentres = await getPublishedCentresForCity(city);
  return dbCentres[0]?.slug;
}

export async function generateMetadata(
  { params }: { params: Promise<{ city: string }> },
): Promise<Metadata> {
  const { city } = await params;
  const c = await getCity(city);
  if (!c || !c.built) return {};

  if (!await isMultiCentreCity(city)) {
    const soleCentreSlug = await resolveSoleCentreSlug(city);
    if (!soleCentreSlug) return {};
    const centre = await getCentre(city, soleCentreSlug);
    if (!centre) return {};
    /* This route IS the city's page: a single-centre city is served at the
     * city path with no locality segment. So the title names the city people
     * actually search for, not the street-level area — "Best IVF Centre in
     * Surat", not "... in Lal Darwaja, Surat". The address is still on the
     * page itself, in the hero, the directions block and the FAQ.
     *
     * NOTE: a pageSeo document in the CMS overrides both of these. Surat has
     * one, so changing this default alone will not change that page. */
    const place = c.name || centre.area;
    const title = c.metaTitle || `Best IVF Centre in ${place} — Bavishi Fertility Institute`;
    const description = c.metaDescription || `Looking for the best IVF centre in ${place}? Bavishi Fertility Institute offers IVF, ICSI and IUI with senior doctors since 1998 and an on-site Class 1000 embryology lab.`;
    return withPageSeoOverride(`/locations/${c.slug}`, {
      title,
      description,
      alternates: { canonical: `/locations/${c.slug}` },
      openGraph: { title: c.ogTitle || title, description: c.ogDescription || description, url: abs(`/locations/${c.slug}`), type: "website", images: [centre.image] },
    });
  }

  const count = centresForCity(c.slug).length || (await getPublishedCentresForCity(c.slug)).length;
  const title = c.metaTitle || `Best IVF Centre in ${c.name} — Bavishi Fertility Institute`;
  const description = c.metaDescription || `Looking for the best IVF centre in ${c.name}? Bavishi Fertility Institute offers IVF, ICSI & IUI across ${count} ${count === 1 ? "centre" : "centres"} with Class 1000 labs and senior doctors since 1998.`;
  return withPageSeoOverride(`/locations/${c.slug}`, {
    title,
    description,
    alternates: { canonical: `/locations/${c.slug}` },
    openGraph: { title: c.ogTitle || title, description: c.ogDescription || description, url: abs(`/locations/${c.slug}`), type: "website", images: [c.heroImage] },
  });
}

export default async function Page({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const c = await getCity(city);
  if (!c || !c.built) notFound();

  const homepageData = await getHomepage();

  if (!await isMultiCentreCity(city)) {
    const soleCentreSlug = await resolveSoleCentreSlug(city);
    if (!soleCentreSlug) notFound();
    const centre = await getCentre(city, soleCentreSlug!);
    if (!centre) notFound();
    // Single-centre cities get their location-tagged posts too. Without this
    // a post tagged "bhavnagar" linked out to the Bhavnagar page and the
    // page showed nothing back — the link only ever ran one way.
    const soleCentreBlogs = (await getBlogsByLocationSlug(c.slug)).map(toBlogPost);
    return (
      <>
        <JsonLd graph={centerGraph(centre)} />
        <PageSeoSchema path={`/locations/${c.slug}`} />
        <CenterPage centre={centre} cmsBlogs={soleCentreBlogs} stats={homepageData.stats} />
      </>
    );
  }

  const cmsBlogs = (await getBlogsByLocationSlug(c.slug)).map(toBlogPost);
  return (
    <>
      <JsonLd graph={cityGraph(c)} />
      <PageSeoSchema path={`/locations/${c.slug}`} />
      <CityPage city={c} cmsBlogs={cmsBlogs} stats={homepageData.stats} />
    </>
  );
}
