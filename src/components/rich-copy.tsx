import React from "react";
import Link from "next/link";

/* Inline emphasis and links for body copy on the city treatment pages.
 *
 * The page copy lives in plain strings in src/lib/city-pages/*.ts, so there
 * was no way to lift the local keyword out of a paragraph or to link from
 * one. This renders two things and leaves everything else untouched - no
 * markdown library, no dangerouslySetInnerHTML:
 *
 *   **text**        bold plum
 *   [text](/href)   internal link
 */
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\((\/[^)\s]*)\))/g;

export function Rich({ text }: { text: string }) {
  if (!text.includes("**") && !text.includes("](/")) return <>{text}</>;
  const parts = text.split(TOKEN).filter((p) => p !== undefined && !/^\/[^\s)]*$/.test(p));
  return (
    <>
      {parts.map((p, i) => {
        if (p.length > 4 && p.startsWith("**") && p.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-[color:var(--plum)]">
              {p.slice(2, -2)}
            </strong>
          );
        }
        const link = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/.exec(p);
        if (link) {
          return (
            <Link
              key={i}
              href={link[2]}
              className="font-medium text-[color:var(--rose)] underline decoration-[color:var(--rose)]/30 underline-offset-4 transition-colors hover:decoration-[color:var(--rose)]"
            >
              {link[1]}
            </Link>
          );
        }
        return <React.Fragment key={i}>{p}</React.Fragment>;
      })}
    </>
  );
}
