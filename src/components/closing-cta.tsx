"use client";

/* =====================================================================
 * ClosingCtaRow — the call-to-action buttons that close every page.
 * ---------------------------------------------------------------------
 * This row used to be copy-pasted into 24 page components, which is why
 * it had drifted: some pages offered three buttons, some two, the primary
 * button pointed variously at /contact#book, /contact or #book, and the
 * padding differed between pages. Changing the wording meant editing 24
 * files and hoping none were missed.
 *
 * It now lives here, once. The order is fixed and deliberate:
 *   1. Pay & Book Appointment  → the booking widget (the money path)
 *   2. Contact us              → the enquiry form, for people not ready to pay
 *   3. Phone                   → immediate human contact
 *   4. WhatsApp                → the lowest-friction option
 *
 * Returns a fragment, so it drops straight into each page's existing
 * `<div className="mt-9 flex flex-wrap justify-center gap-3">` wrapper and
 * leaves every page's own heading, spacing and background untouched.
 * ===================================================================== */

import { Calendar, Mail, Phone, MessageCircle } from "lucide-react";
import { Magnetic } from "@/components/motion";

const PRIMARY =
  "btn-luxury inline-flex items-center gap-2 rounded-full bg-[color:var(--rose)] px-6 py-3.5 text-sm font-semibold text-white shadow-glow";
const SECONDARY =
  "btn-luxury inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white";

/* Location pages already carry the number for that city or centre, which is
 * more useful to a caller than the national helpline. They pass it in here;
 * every other page falls back to the national numbers. */
export function ClosingCtaRow({
  phone,
  phoneLabel,
  whatsapp,
}: {
  phone?: string;
  phoneLabel?: string;
  whatsapp?: string;
} = {}) {
  const telHref = phone ? `tel:+${phone}` : "tel:+919712622288";
  const telLabel = phoneLabel || "+91 97126 22288";
  const waHref = `https://wa.me/${whatsapp || "919712522289"}`;

  return (
    <>
      <Magnetic as="a" href="/book-your-visit#book" className={PRIMARY}>
        <Calendar className="h-4 w-4" /> Pay &amp; Book Appointment
      </Magnetic>
      <Magnetic as="a" href="/contact#book" className={SECONDARY}>
        <Mail className="h-4 w-4" /> Contact us
      </Magnetic>
      <Magnetic as="a" href={telHref} className={SECONDARY}>
        <Phone className="h-4 w-4" /> {telLabel}
      </Magnetic>
      <Magnetic as="a" href={waHref} target="_blank" rel="noopener noreferrer" className={SECONDARY}>
        <MessageCircle className="h-4 w-4" /> WhatsApp Us
      </Magnetic>
    </>
  );
}
