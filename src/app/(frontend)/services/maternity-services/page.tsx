import type { Metadata } from "next";
import { MaternityServicesHub } from "./hub";
import { PageSeoSchema } from "@/components/page-seo-schema";
import { withPageSeoOverride } from "@/lib/page-seo";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";
import { WOMENS_HEALTH_SERVICES } from "@/lib/womens-health";
import { getService, getPublishedServiceSlugs, getCategoryHub } from "@/lib/payload";

const PATH = "/services/maternity-services";

/* Any service added in the admin panel that isn't one of the 6 code-registered
 * cards above — rendered as additional cards so new services show up here
 * automatically. The 6 built-in cards never change; this only ever adds. */
async function getExtraServiceCards() {
  try {
    const codeSlugs = new Set(Object.values(WOMENS_HEALTH_SERVICES).map((s) => s.key));
    const allSlugs = await getPublishedServiceSlugs();
    const extraSlugs = allSlugs.filter((s) => !codeSlugs.has(s));
    const extras = await Promise.all(
      extraSlugs.map(async (slug) => {
        const content = await getService(slug);
        if (!content) return null;
        return {
          title: content.shortName || content.hero.h1 || slug,
          desc: content.hero.tagline || content.overview.paragraphs[0] || "",
          href: `/services/${slug}`,
        };
      }),
    );
    return extras.filter((c): c is NonNullable<typeof c> => c !== null);
  } catch {
    return [];
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCategoryHub("maternity-services");
  const title = data.metaTitle || "Maternity Services — Safe, Caring Pregnancy & Delivery";
  const description = data.metaDescription ||
    "Comprehensive maternity care at Bavishi Fertility & Birthing — painless delivery, normal delivery, fetal medicine, high-risk pregnancy care, twin pregnancy care, and 3D/4D sonography.";
  return withPageSeoOverride(PATH, {
    title,
    description,
    alternates: { canonical: PATH },
    openGraph: {
      title: data.ogTitle || title,
      description: data.ogDescription || description,
      url: PATH,
      type: "website",
    },
  });
}

export default async function Page() {
  const [extraCards, data] = await Promise.all([
    getExtraServiceCards(),
    getCategoryHub("maternity-services"),
  ]);
  return (
    <>
      {/* Every other treatment and service page carries a breadcrumb through
          treatmentGraph(); these hubs are hand-built routes and were missed. */}
      <JsonLd graph={[breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Maternity Services", url: "/services/maternity-services" },
      ]), ...(data.faqs?.length ? [faqSchema(data.faqs)] : [])]} />
      <PageSeoSchema path={PATH} />
      <MaternityServicesHub data={data} extraCards={extraCards} />
    </>
  );
}
