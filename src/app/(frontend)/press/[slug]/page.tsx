import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PressArticlePage } from "@/components/press-article-page";
import { JsonLd } from "@/components/json-ld";
import { PageSeoSchema } from "@/components/page-seo-schema";
import { breadcrumbSchema, abs, ORG_ID } from "@/lib/seo";
import { withPageSeoOverride } from "@/lib/page-seo";
import { pressHref } from "@/lib/press";
import { getPressClippings } from "@/lib/press-sanity";

export async function generateStaticParams() {
  const clippings = await getPressClippings();
  return clippings.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const clippings = await getPressClippings();
  const c = clippings.find((x) => x.slug === slug);
  if (!c) return {};

  /* The brand suffix costs 30 characters and Google cuts it off anyway on a
   * news headline, which is already long. Keep it only where the whole title
   * still fits in the ~60 characters Google shows; otherwise the headline and
   * the publication — the two things a reader is actually looking for — get
   * the space instead. Shorter clippings are unchanged. */
  const titleBase = `${c.headline} — ${c.publication}`;
  const titleFull = `${titleBase} | Bavishi Fertility Institute`;
  const title = titleFull.length <= 60 ? titleFull : titleBase;
  return withPageSeoOverride(pressHref(c.slug), {
    title,
    description: c.summary,
    alternates: { canonical: pressHref(c.slug) },
    openGraph: {
      title,
      description: c.summary,
      url: abs(pressHref(c.slug)),
      type: "article",
      images: [c.image],
    },
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const clippings = await getPressClippings();
  const clipping = clippings.find((c) => c.slug === slug);
  if (!clipping) notFound();

  const graph = [
    {
      "@type": "NewsArticle",
      "@id": `${abs(pressHref(clipping.slug))}#article`,
      headline: clipping.headline,
      inLanguage: clipping.language === "Gujarati" ? "gu" : "en",
      ...(clipping.date ? { datePublished: clipping.date } : {}),
      ...(clipping.byline ? { author: { "@type": "Person", name: clipping.byline } } : {}),
      publisher: { "@type": "Organization", name: clipping.publication },
      image: abs(clipping.image),
      articleBody: clipping.bodyText.join("\n\n"),
      about: { "@id": ORG_ID },
      mainEntityOfPage: abs(pressHref(clipping.slug)),
    },
    breadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Media & Press", url: "/press" },
      { name: clipping.headline, url: pressHref(clipping.slug) },
    ]),
  ];

  const others = clippings.filter((c) => c.slug !== clipping.slug);

  return (
    <>
      <JsonLd graph={graph} />
      <PageSeoSchema path={pressHref(clipping.slug)} />
      <PressArticlePage clipping={clipping} more={others} />
    </>
  );
}
