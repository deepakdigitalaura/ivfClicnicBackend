import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoctorProfile } from "@/components/doctor-page";
import { JsonLd } from "@/components/json-ld";
import { PageSeoSchema } from "@/components/page-seo-schema";
import { physicianSchema } from "@/lib/doctors";
import { getDoctor, getDoctors, getResolvedCentresForLocationSlugs } from "@/lib/payload";
import { breadcrumbSchema, abs } from "@/lib/seo";
import { withPageSeoOverride } from "@/lib/page-seo";

/** ISR: re-render every 2 min so admin edits go live without a full redeploy,
 *  self-healing when the on-save revalidatePath() call silently fails. */
export const revalidate = 120;

/** Union of code-known + Sanity doctor slugs (getDoctors merges both). New
 *  admin-created doctors not in this set still render on-demand (dynamicParams). */
export async function generateStaticParams() {
  const doctors = await getDoctors();
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const d = await getDoctor(slug);
  if (!d) return {};
  /* The name and the specialty are what a patient searches for, so neither is
   * ever shortened; it is the brand suffix that gives way. The longest form
   * that still fits in the ~60 characters Google displays wins. Two doctors
   * (Deepali Pandya, Parnnika Agarwal) have a specialty line long enough that
   * no suffix fits — their titles used to run to 95 characters, with the
   * whole tail cut off. A CMS metaTitle still overrides all of this. */
  const titleBase = `${d.name} — ${d.specialty}`;
  const titleOptions = [
    `${titleBase} | Bavishi Fertility Institute`,
    `${titleBase} | Bavishi Fertility`,
    `${titleBase} | Bavishi`,
    titleBase,
  ];
  const title =
    d.metaTitle || titleOptions.find((t) => t.length <= 60) || titleBase;
  const description = d.metaDescription || d.shortBio;
  return withPageSeoOverride(`/doctors/${d.slug}`, {
    title,
    description,
    alternates: { canonical: `/doctors/${d.slug}` },
    openGraph: {
      title: d.ogTitle || title,
      description: d.ogDescription || description,
      url: abs(`/doctors/${d.slug}`),
      type: "profile",
      images: [d.image],
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = await getDoctor(slug);
  if (!d) notFound();
  const centres = await getResolvedCentresForLocationSlugs(d.locations);

  const graph = [
    physicianSchema(d),
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Doctors", url: "/doctors" },
      { name: d.name, url: `/doctors/${d.slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd graph={graph} />
      <PageSeoSchema path={`/doctors/${d.slug}`} />
      <DoctorProfile doctor={d} centres={centres} />
    </>
  );
}
