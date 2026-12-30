/* =====================================================================
 * Social profile icons.
 * ---------------------------------------------------------------------
 * Rendered in the site footer (every page) and on the contact page, from
 * the single list in src/lib/social.ts.
 *
 * Lucide carries Facebook, Instagram, YouTube and LinkedIn but has no
 * Pinterest icon, and its "Twitter" is the old bird rather than the X
 * mark, so those two are inline paths below.
 *
 * Every link is an <a> with an aria-label (the icon alone says nothing to
 * a screen reader), target="_blank" and rel="noopener noreferrer me".
 * "me" is the recognised relationship for "this profile is also us", and
 * noopener is required on any target="_blank" link for security.
 * ===================================================================== */
import { Facebook, Instagram, Youtube, Linkedin } from "lucide-react";
import { SOCIAL_PROFILES, type SocialPlatform } from "@/lib/social";

function XMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function PinterestMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.592.001 11.985.001L12.017 0z" />
    </svg>
  );
}

/* Lucide icons are forwardRef components, the two inline marks are plain
 * functions — ComponentType covers both. */
const MARKS: Record<SocialPlatform, React.ComponentType<{ className?: string }>> = {
  youtube: Youtube,
  instagram: Instagram,
  facebook: Facebook,
  linkedin: Linkedin,
  x: XMark,
  pinterest: PinterestMark,
};

/**
 * `footer` — a quiet row that sits in the footer's bottom bar.
 * `page`   — larger tappable circles for the contact page.
 */
export function SocialLinks({
  variant = "footer",
  className = "",
}: {
  variant?: "footer" | "page";
  className?: string;
}) {
  const box =
    variant === "page"
      ? "h-12 w-12 border border-border bg-card shadow-soft"
      : "h-9 w-9 border border-border/70 bg-white/60";
  const glyph = variant === "page" ? "h-5 w-5" : "h-4 w-4";

  return (
    <ul className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIAL_PROFILES.map((p) => {
        const Mark = MARKS[p.platform];
        return (
          <li key={p.platform}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={p.label}
              title={p.label}
              className={`inline-flex items-center justify-center rounded-full text-[color:var(--plum)] transition-[transform,color,background-color,border-color] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--rose)]/50 hover:bg-[color:var(--rose)]/10 hover:text-[color:var(--rose)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--rose)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${box}`}
            >
              <Mark className={glyph} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
