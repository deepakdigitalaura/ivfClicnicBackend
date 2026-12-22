#!/usr/bin/env node
/* =====================================================================
 * Seed the two December 2026 academic-meeting posts into the CME category.
 *
 * WHAT THIS ADDS
 *   1. PRACHEECON, Bhubaneswar - Dr. Himanshu Bavishi moderated the
 *      "Master Mind Meet" session at the 2nd International Conclave
 *      organised by the Prachee Education Foundation.
 *   2. Master Class in Infertility, Bhavnagar - organised by the Bhavnagar
 *      Obstetric & Gynaecological Society (BOGS) with the Gujarat Chapter
 *      of ISAR, 20 December 2026. Dr. Himanshu Bavishi spoke on ovulation
 *      induction strategies and on recurrent early pregnancy loss.
 *
 * DATES
 *   Post 2 carries 20 December 2026 - the date printed on the event banner.
 *   Post 1 carries NO event date anywhere in the body, on instruction: the
 *   date of that session was not established. publishedAt is the date the
 *   article went up, which is a different thing and is standard for every
 *   post on the site. Do not add an event date to post 1 without a source.
 *
 * LOCATION TAGGING
 *   Post 2 is tagged "bhavnagar", which makes the article template render a
 *   link through to that city page. Post 1 is untagged - Bhubaneswar is not
 *   a BFI centre city, and tagging it to an unrelated city would be wrong.
 *
 * NAMING CAUTION
 *   "BOGS" is used by more than one society. The existing post
 *   dr-himanshu-bavishi-social-medical-egg-freezing-vadodara-bogs-isar
 *   spells it "Baroda Obstetric & Gynaecological Society". This post spells
 *   it Bhavnagar, per the brief for this event. If that is ever corrected,
 *   both the society name and locationSlugs must change together.
 *
 * SAFE TO RE-RUN
 *   createOrReplace only on first seed. After that the document is left
 *   alone unless lastUpdatedAt in this file differs from what is live - so
 *   an edit made in the admin panel survives the next deploy.
 *
 * Manual run:  node scripts/create-cme-dec-2026.mjs [--dry-run]
 * ===================================================================== */
import { createClient } from "next-sanity";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DRY = process.argv.includes("--dry-run");
const log = (...a) => console.log("[create-cme-dec-2026]", ...a);

function loadEnvLocal() {
  const envPath = join(ROOT, ".env.local");
  if (!existsSync(envPath)) return;
  try {
    for (const raw of readFileSync(envPath, "utf8").split("\n")) {
      const m = /^([A-Z0-9_]+)=(.*)$/.exec(raw.trim());
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    /* ignore */
  }
}
loadEnvLocal();

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

/* ---------------------------------------------------------------------
 * Lexical node helpers. The editor stores contentRaw as a JSON string, so
 * these build the tree and JSON.stringify does the rest - far easier to
 * review in a diff than a single escaped line.
 * ------------------------------------------------------------------- */
let idSeq = 0;
const nid = () => (idSeq++).toString(16).padStart(4, "0") + "cmedec2026".slice(0, 8);

const t = (text, bold = false) => ({
  mode: "normal",
  text,
  type: "text",
  style: "",
  detail: 0,
  format: bold ? 1 : 0,
  version: 1,
});

const link = (text, url) => ({
  type: "link",
  version: 1,
  format: "",
  indent: 0,
  direction: "ltr",
  fields: { url, newTab: false, linkType: "custom" },
  children: [t(text)],
});

const p = (...children) => ({
  type: "paragraph",
  format: "",
  indent: 0,
  version: 1,
  children,
  direction: "ltr",
  textFormat: 0,
  textStyle: "",
});

const h = (tag, text) => ({
  tag,
  type: "heading",
  format: "",
  indent: 0,
  version: 1,
  children: [t(text)],
  direction: "ltr",
});

const ul = (items) => ({
  type: "list",
  format: "",
  indent: 0,
  version: 1,
  children: items.map((children, i) => ({
    type: "listitem",
    format: "",
    indent: 0,
    version: 1,
    children,
    direction: "ltr",
    value: i + 1,
  })),
  direction: "ltr",
  textFormat: 1,
  listType: "bullet",
  start: 1,
  tag: "ul",
});

const block = (fields) => ({
  type: "block",
  fields: { ...fields, id: nid(), blockName: "" },
  format: "",
  version: 2,
});

const statStrip = (items) =>
  block({ blockType: "statStrip", items: items.map((i) => ({ ...i, id: nid() })) });

const highlightCard = (o) =>
  block({ blockType: "highlightCard", ...o, facts: o.facts.map((f) => ({ ...f, id: nid() })) });

const image = (url, alt, caption) =>
  block({
    blockType: "externalImage",
    url,
    alt,
    caption,
    credit: "Photo: Bavishi Fertility Institute",
  });

const conclusion = (points) =>
  block({
    blockType: "conclusionPanel",
    headline: "In Short",
    points: points.map((text) => ({ icon: "Sparkles", text, id: nid() })),
  });

const inlineCta = (headline, subtext, buttons) =>
  block({
    blockType: "inlineCta",
    accent: "rose",
    headline,
    subtext,
    buttons: buttons.map((b) => ({ ...b, id: nid() })),
  });

const doc = (children) =>
  JSON.stringify({
    root: { type: "root", format: "", indent: 0, version: 1, children, direction: "ltr" },
  });

/* ------------------------------------------------------------------ */

const AUTHOR = {
  authorName: "Dr. Himanshu Bavishi",
  authorSlug: "himanshu-bavishi",
  authorRole: "Founder & Chief IVF Specialist",
  authorCredentials: "MBBS, MD (Obstetrics & Gynaecology)",
  authorAvatarUrl: "/assets/doctors/himanshu.webp",
  authorBioText:
    "Dr. Himanshu Bavishi is the Director of Bavishi Fertility Institute (BFI). He achieved India's first IVF twin birth using vitrified frozen oocytes and successfully delivered three thalassaemia-major-free children for an at-risk couple using PGT-M. He is the author of 'A Practical Guide to Intrauterine Insemination' and Founder President of BSTAR (Indian Society for Third-Party Assisted Reproductive Techniques).",
};

const CTA = inlineCta(
  "Questions about your fertility treatment?",
  "Speak to a fertility specialist at Bavishi Fertility Institute — 14 centres across India.",
  [
    { label: "Book a Consultation", url: "https://ivfclinic.com/contact", variant: "primary" },
    { label: "IVF Treatment at BFI", url: "https://ivfclinic.com/treatments/ivf", variant: "secondary" },
  ],
);

/* =====================================================================
 * POST 1 - PRACHEECON, Bhubaneswar. No event date anywhere in this body.
 * ===================================================================== */
const PRACHEECON_TITLE =
  "Dr. Himanshu Bavishi Moderates the Master Mind Meet at PRACHEECON, Bhubaneswar";

const pracheecon = {
  _id: "blog-dr-himanshu-bavishi-master-mind-meet-pracheecon-bhubaneswar",
  _type: "blog",
  slug: "dr-himanshu-bavishi-master-mind-meet-pracheecon-bhubaneswar",
  title: PRACHEECON_TITLE,
  status: "published",
  publishedAt: "2026-12-21T10:00:00.000Z",
  lastUpdatedAt: "2026-12-22T06:30:00.000Z",
  categorySlug: "cme",
  categoryTitle: "CME",
  readMins: 3,
  excerpt:
    "Dr. Himanshu Bavishi moderated the Master Mind Meet session at PRACHEECON, the 2nd International Conclave organised by the Prachee Education Foundation in Bhubaneswar, where the panel worked through management of complex fertility problems.",
  heroImageUrl: "/blog-media/dec-2026/pracheecon-bhubaneswar-hero-tall.webp",
  heroImageAlt:
    "Faculty on stage at PRACHEECON, the 2nd International Conclave of the Prachee Education Foundation in Bhubaneswar",
  heroImagePosition: "center center",
  heroTextDark: false,
  ...AUTHOR,
  treatmentSlugs: ["ivf", "ivf-failure", "female-infertility", "male-infertility"],
  locationSlugs: [],
  faqs: [
    {
      question: "What is PRACHEECON?",
      answer:
        "PRACHEECON is an international conclave organised by the Prachee Education Foundation and held in Bhubaneswar. The edition Dr. Himanshu Bavishi took part in was the 2nd International Conclave.",
    },
    {
      question: "What is a Master Mind Meet session?",
      answer:
        "A panel format in which several specialists work through difficult cases together in front of the audience, rather than delivering talks one after another. The value is in seeing how experienced clinicians disagree and where they converge on a plan.",
    },
    {
      question: "What did the session cover?",
      answer:
        "Management of complex fertility problems — the cases that do not follow a protocol cleanly. Dr. Himanshu Bavishi moderated the discussion, which was directed at arriving at practical approaches the clinicians present could use.",
    },
    {
      question: "Was this a patient event?",
      answer:
        "No. This was continuing medical education for practising clinicians. Nothing discussed at an academic meeting replaces an individual consultation, and treatment decisions should be made with a specialist who has your full history.",
    },
  ],
  seoMetaTitle: "Dr. Himanshu Bavishi Moderates the Master Mind Meet at PRACHEECON, Bhubaneswar",
  seoMetaDescription:
    "Dr. Himanshu Bavishi moderated the Master Mind Meet panel at PRACHEECON, the 2nd International Conclave of the Prachee Education Foundation in Bhubaneswar, on managing complex fertility problems.",
  seoOgTitle: "Dr. Himanshu Bavishi Moderates the Master Mind Meet at PRACHEECON, Bhubaneswar",
  seoOgDescription:
    "A case-based panel on complex fertility problems at the 2nd International Conclave of the Prachee Education Foundation, Bhubaneswar.",
  contentRaw: doc([
    // Three short values, not four long ones. At four columns the grid cell
    // is ~159px and values like "Bhubaneswar" / "2nd International" ran past
    // it into the neighbouring stat. Every fact dropped here is still shown
    // in full in the highlight card immediately below.
    statStrip([
      { value: "Odisha", label: "Bhubaneswar, Odisha" },
      { value: "Panel", label: "Case-based session format" },
      { value: "Moderator", label: "Dr. Himanshu Bavishi's role" },
    ]),
    highlightCard({
      badge: "PRACHEECON — 2nd International Conclave, Bhubaneswar",
      icon: "Users",
      color: "rose",
      tagline:
        "Dr. Himanshu Bavishi moderated the Master Mind Meet, a case-based panel on complex fertility problems.",
      facts: [
        { label: "Organised by", value: "Prachee Education Foundation" },
        { label: "Venue", value: "Bhubaneswar, Odisha" },
        { label: "Session", value: "Master Mind Meet" },
        { label: "BFI faculty", value: "Dr. Himanshu Bavishi (moderator)" },
      ],
      bestSuitedFor: "Practising obstetricians, gynaecologists and reproductive medicine specialists",
    }),
    p(
      t("Dr. Himanshu Bavishi moderated the "),
      t("Master Mind Meet", true),
      t(
        " session at PRACHEECON, the 2nd International Conclave organised by the Prachee Education Foundation in Bhubaneswar. The session was given over to the management of complex fertility problems, with the panel working towards practical approaches rather than a restatement of guidelines.",
      ),
    ),
    image(
      "/blog-media/dec-2026/pracheecon-bhubaneswar-master-mind-meet-fit.webp",
      "Faculty and organisers on stage at PRACHEECON, the 2nd International Conclave of the Prachee Education Foundation, Bhubaneswar",
      "Faculty and organisers at PRACHEECON, the 2nd International Conclave, Bhubaneswar.",
    ),
    h("h2", "Why the panel format earns its place"),
    p(
      t(
        "Most conference time goes on sequential lectures, which are good for conveying evidence and poor at conveying judgement. A Master Mind Meet inverts that. A case is put up, and several specialists say what they would actually do next — including where they would depart from the guideline, and why.",
      ),
    ),
    p(
      t(
        "That is uncomfortable in a useful way. Published evidence rarely settles the awkward case, and protocols vary between centres by more than the evidence explains. Hearing where experienced clinicians diverge tells the room something a review article cannot.",
      ),
    ),
    h("h2", "What makes a fertility case complex"),
    p(
      t(
        "The couples who take up a session like this are usually the ones for whom the standard pathway has already been tried. Broadly, they fall into a few groups:",
      ),
    ),
    ul([
      [
        t("Repeated failure despite good-quality embryos: ", true),
        t("where the laboratory results look right and implantation still does not happen. "),
        link("Recurrent implantation failure", "/treatments/ivf-failure"),
        t(" is a question of investigation sequence as much as of treatment."),
      ],
      [
        t("Poor ovarian reserve and advanced age: ", true),
        t(
          "where every decision is a trade-off against time, and the right answer is often a different protocol rather than a repeat of the last one.",
        ),
      ],
      [
        t("Severe male factor: ", true),
        t("where retrieval, selection technique and the realistic ceiling all have to be discussed honestly. "),
        link("Male-factor infertility", "/treatments/male-infertility"),
        t(" is involved in a large share of difficult cases and is still assessed late in many of them."),
      ],
      [
        t("Unexplained infertility: ", true),
        t(
          "the hardest group to counsel, because the absence of a finding is not the absence of a cause, and over-investigation has its own costs.",
        ),
      ],
    ]),
    h("h2", "Academic meetings as routine practice"),
    p(
      t(
        "BFI clinicians take part in meetings of this kind through the year — society conferences, hospital CME programmes and joint sessions with local associations. Conclaves that draw faculty from several centres are particularly useful, because the variation in practice is wider and therefore more informative than it is within a single institution.",
      ),
    ),
    p(t("Our thanks to the Prachee Education Foundation and the organising team for the invitation and for a well-run meeting.")),
    conclusion([
      "Dr. Himanshu Bavishi moderated the Master Mind Meet session at PRACHEECON, the 2nd International Conclave organised by the Prachee Education Foundation in Bhubaneswar.",
      "The session was a case-based panel on the management of complex fertility problems rather than a lecture programme.",
      "Discussion was directed at practical approaches the clinicians present could apply, including where experienced specialists diverge from one another.",
      "This was an academic meeting for practising clinicians, not patient-facing treatment advice.",
    ]),
    p(
      t(
        "If you have questions about your own fertility or test results, those are best discussed with a specialist who has your full history. You can read more about ",
      ),
      link("IVF treatment", "/treatments/ivf"),
      t(" or about how "),
      link("female infertility", "/treatments/female-infertility"),
      t(" is investigated at Bavishi Fertility Institute."),
    ),
    CTA,
  ]),
};

/* =====================================================================
 * POST 2 - Master Class in Infertility, Bhavnagar, 20 December 2026.
 * ===================================================================== */
const BHAVNAGAR_TITLE =
  "Dr. Himanshu Bavishi on Ovulation Induction and Recurrent Early Pregnancy Loss at the Bhavnagar Master Class";

const bhavnagar = {
  _id: "blog-himanshu-bavishi-ovulation-induction-recurrent-pregnancy-loss-bhavnagar",
  _type: "blog",
  slug: "himanshu-bavishi-ovulation-induction-recurrent-pregnancy-loss-bhavnagar",
  title: BHAVNAGAR_TITLE,
  status: "published",
  publishedAt: "2026-12-21T11:00:00.000Z",
  lastUpdatedAt: "2026-12-22T06:30:00.000Z",
  categorySlug: "cme",
  categoryTitle: "CME",
  readMins: 4,
  excerpt:
    "At a Master Class in Infertility organised by the Bhavnagar Obstetric & Gynaecological Society with the Gujarat Chapter of ISAR on 20 December 2026, Dr. Himanshu Bavishi spoke on choosing ovulation induction strategies for different clinical situations, and on what the guidelines say about recurrent early pregnancy loss.",
  heroImageUrl: "/blog-media/dec-2026/bhavnagar-masterclass-hero-tall.webp",
  heroImageAlt:
    "Dr. Himanshu Bavishi speaking on recurrent early pregnancy loss at the Master Class in Infertility in Bhavnagar",
  heroImagePosition: "center center",
  heroTextDark: false,
  ...AUTHOR,
  treatmentSlugs: ["iui", "pcos", "female-infertility", "ivf"],
  locationSlugs: ["bhavnagar"],
  faqs: [
    {
      question: "Who organised the Bhavnagar master class?",
      answer:
        "The Bhavnagar Obstetric & Gynaecological Society (BOGS) together with the Gujarat Chapter of the Indian Society for Assisted Reproduction (ISAR). It was held on 20 December 2026.",
    },
    {
      question: "What did Dr. Himanshu Bavishi speak on?",
      answer:
        "Two subjects: choosing an ovulation induction strategy for different clinical situations, and what the current guidelines say about investigating and managing recurrent early pregnancy loss.",
    },
    {
      question: "What is ovulation induction?",
      answer:
        "Medication used to bring about the release of an egg in women who ovulate irregularly or not at all, or to recruit a follicle in a timed or IUI cycle. The choice of agent, the starting dose and how closely the cycle is monitored all depend on the underlying diagnosis — PCOS, unexplained infertility and poor ovarian reserve are not managed the same way.",
    },
    {
      question: "What counts as recurrent early pregnancy loss?",
      answer:
        "Definitions vary between bodies, which is itself part of the problem: some define it as two or more pregnancy losses, others as three. Investigation generally looks at parental karyotype, uterine anatomy, antiphospholipid antibodies and thyroid function. A large share of couples complete the work-up with no cause identified.",
    },
    {
      question: "Does PGT-A help in recurrent pregnancy loss?",
      answer:
        "The session covered this directly. Current ASRM guidance is that PGT-A has not been shown to reduce miscarriage or increase live birth compared with expectant management in this group, and does not shorten time to pregnancy, though it is reasonable to discuss for women over 40 with a proven aneuploid loss. It is a more limited role than it is often presented as having.",
    },
    {
      question: "Was this a patient event?",
      answer:
        "No. This was continuing medical education for practising obstetricians and gynaecologists. If you have had a pregnancy loss, that should be discussed with a specialist who has your own history and test results.",
    },
  ],
  seoMetaTitle:
    "Dr. Himanshu Bavishi on Ovulation Induction and Recurrent Pregnancy Loss — Bhavnagar Master Class",
  seoMetaDescription:
    "Dr. Himanshu Bavishi spoke on ovulation induction strategies and recurrent early pregnancy loss at a Master Class in Infertility organised by BOGS and the Gujarat ISAR Chapter on 20 December 2026.",
  seoOgTitle: "Ovulation Induction and Recurrent Pregnancy Loss — Bhavnagar Master Class",
  seoOgDescription:
    "A Master Class in Infertility organised by the Bhavnagar Obstetric & Gynaecological Society with the Gujarat Chapter of ISAR, 20 December 2026.",
  contentRaw: doc([
    // See the note on the PRACHEECON strip above. "BOGS & ISAR Gujarat" and
    // the full date are both carried by the highlight card below.
    statStrip([
      { value: "Bhavnagar", label: "Venue, Gujarat" },
      { value: "20 Dec", label: "Master Class date, 2026" },
      { value: "2", label: "Topics presented" },
    ]),
    highlightCard({
      badge: "Master Class in Infertility — Bhavnagar, 20 December 2026",
      icon: "Users",
      color: "rose",
      tagline:
        "Dr. Himanshu Bavishi presented on ovulation induction strategy and on the guidelines for recurrent early pregnancy loss.",
      facts: [
        {
          label: "Organised by",
          value: "Bhavnagar Obstetric & Gynaecological Society with the Gujarat Chapter of ISAR",
        },
        { label: "Date", value: "20 December 2026" },
        { label: "Venue", value: "Bhavnagar, Gujarat" },
        { label: "BFI faculty", value: "Dr. Himanshu Bavishi" },
      ],
      bestSuitedFor: "Practising obstetricians and gynaecologists in Bhavnagar and the Saurashtra region",
    }),
    p(
      t("A "),
      t("Master Class in Infertility", true),
      t(
        " was held in Bhavnagar on 20 December 2026, organised by the Bhavnagar Obstetric & Gynaecological Society together with the Gujarat Chapter of the Indian Society for Assisted Reproduction. Dr. Himanshu Bavishi presented on two subjects: choosing an ovulation induction strategy across different clinical situations, and what the guidelines actually say about recurrent early pregnancy loss.",
      ),
    ),
    image(
      "/blog-media/dec-2026/bhavnagar-masterclass-himanshu-bavishi-podium-fit.webp",
      "Dr. Himanshu Bavishi presenting at the Master Class in Infertility organised by BOGS and the Gujarat ISAR Chapter, Bhavnagar",
      "Dr. Himanshu Bavishi, Founder & Chief IVF Specialist, Bavishi Fertility Institute.",
    ),
    h("h2", "Optimum ovulation induction strategies"),
    p(
      t(
        "Ovulation induction is among the most frequently prescribed interventions in gynaecology and among the least standardised. The first half of the talk dealt with matching the strategy to the situation rather than running one protocol for everybody.",
      ),
    ),
    ul([
      [
        t("The diagnosis drives the choice: ", true),
        t("anovulatory "),
        link("PCOS", "/treatments/pcos"),
        t(
          ", unexplained infertility and poor ovarian reserve call for different agents, different starting doses and different expectations of response.",
        ),
      ],
      [
        t("Monitoring is part of the treatment: ", true),
        t(
          "an unmonitored cycle gives away the information needed to adjust the next one, and carries a multiple-pregnancy risk that is avoidable.",
        ),
      ],
      [
        t("Knowing when to stop: ", true),
        t("a defined number of cycles, then a reassessment. Repeating "),
        link("IUI", "/treatments/iui"),
        t(" indefinitely is one of the commonest ways time is lost."),
      ],
      [
        t("Age changes the arithmetic: ", true),
        t(
          "the same protocol that is reasonable at 29 may be the wrong use of six months at 38, where the cost of a cycle is measured in time as much as in money.",
        ),
      ],
    ]),
    h("h2", "Recurrent early pregnancy loss"),
    p(
      t(
        "The second half dealt with recurrent early pregnancy loss, where the gap between what couples are offered and what the evidence supports is unusually wide.",
      ),
    ),
    p(
      t(
        "Definitions differ between bodies — two losses for some, three for others — and the investigation that follows is more standardised than the treatment. Parental karyotype, uterine anatomy, antiphospholipid antibodies and thyroid function make up the core work-up. A substantial proportion of couples complete it without a cause being found, and counselling that group honestly is harder than treating the ones with a finding.",
      ),
    ),
    image(
      "/blog-media/dec-2026/bhavnagar-masterclass-recurrent-pregnancy-loss-slide-fit.webp",
      "Slide on ASRM guidance for PGT-A in recurrent pregnancy loss, presented by Dr. Himanshu Bavishi at the Bhavnagar master class",
      "Current ASRM guidance on the role of PGT-A in recurrent early pregnancy loss.",
    ),
    h("h2", "Where PGT-A does and does not help"),
    p(
      t(
        "A specific point from the session, and one worth repeating because it is often presented the other way round: on current ASRM guidance, ",
      ),
      link("PGT-A", "/treatments/pgt"),
      t(
        " has not been shown to reduce miscarriage or improve live birth in recurrent pregnancy loss compared with expectant management, and it does not shorten time to pregnancy. It remains reasonable to discuss for women over 40 with a proven aneuploid loss.",
      ),
    ),
    p(
      t(
        "Where parental karyotypes are normal, expectant management carries a good prognosis — which is a more useful thing to be able to tell a couple than it sounds, and it is not what many of them have been told before they arrive.",
      ),
    ),
    h("h2", "Why these sessions matter locally"),
    p(
      t(
        "Most couples having difficulty conceiving see their own gynaecologist first, often for a year or more before a fertility clinic is involved. Which tests are ordered in that period, how the results are read and when a referral is made shape how much time a couple has left when they do arrive. A master class with the local society narrows that gap directly.",
      ),
    ),
    p(
      t("Bavishi Fertility Institute runs a centre in "),
      link("Bhavnagar", "/locations/bhavnagar"),
      t(
        ", and sessions with the local society are a routine part of how the referral relationship is maintained. Our thanks to the Bhavnagar Obstetric & Gynaecological Society and the Gujarat ISAR Chapter for organising the meeting.",
      ),
    ),
    conclusion([
      "A Master Class in Infertility was held in Bhavnagar on 20 December 2026, organised by the Bhavnagar Obstetric & Gynaecological Society with the Gujarat Chapter of ISAR.",
      "Dr. Himanshu Bavishi presented on choosing ovulation induction strategies across different clinical situations, and on recurrent early pregnancy loss.",
      "On ovulation induction: the diagnosis drives the agent and dose, monitoring is part of the treatment, and knowing when to stop and reassess matters as much as the protocol.",
      "On recurrent loss: the core work-up is parental karyotype, uterine anatomy, antiphospholipid antibodies and thyroid function, and many couples complete it with no cause found.",
      "On PGT-A: current ASRM guidance does not support it for reducing miscarriage or improving live birth in this group, though it is reasonable to discuss for women over 40 with a proven aneuploid loss.",
      "This was an academic meeting for practising clinicians, not patient-facing treatment advice.",
    ]),
    p(
      t(
        "If you have had a pregnancy loss, or more than one, that is best discussed with a specialist who has your own history and test results. You can read more about how ",
      ),
      link("female infertility", "/treatments/female-infertility"),
      t(" is investigated at Bavishi Fertility Institute, or about "),
      link("IUI treatment", "/treatments/iui"),
      t("."),
    ),
    CTA,
  ]),
};

const DOCS = [pracheecon, bhavnagar];

const nodeCount = (raw) => {
  try {
    return JSON.parse(raw).root.children.length;
  } catch {
    return 0;
  }
};

async function main() {
  for (const d of DOCS) {
    log(
      `${d.slug} - ${nodeCount(d.contentRaw)} nodes, category ${d.categorySlug}, locations [${d.locationSlugs.join(", ")}]`,
    );
  }

  if (DRY) {
    log(`[dry-run] ${DOCS.length} posts prepared, nothing written.`);
    return;
  }

  if (!projectId || !token) {
    log("no Sanity write token here - skipping (expected outside deploy).");
    return;
  }

  const client = createClient({
    projectId,
    dataset,
    apiVersion: "2024-01-01",
    useCdn: false,
    token,
  });

  for (const d of DOCS) {
    const existing = await client.fetch(`*[_id == $id][0]{ lastUpdatedAt }`, { id: d._id });

    if (!existing) {
      await client.createOrReplace(d);
      log(`${d.slug} -> seeded`);
      continue;
    }

    // Revision switch: bump lastUpdatedAt in this file to push a corrected
    // body live. Otherwise leave the document alone, so an edit made in the
    // admin panel survives the next deploy.
    if (existing.lastUpdatedAt !== d.lastUpdatedAt) {
      await client.createOrReplace(d);
      log(`${d.slug} -> rewritten (revision bumped)`);
    } else {
      log(`${d.slug} -> already current, left alone`);
    }
  }
}

main().catch((e) => {
  console.error("[create-cme-dec-2026]", e);
  // A content seeder must never veto a deploy. Same policy as the other
  // seeders: log loudly, let the deploy carry on.
  process.exitCode = 0;
});
