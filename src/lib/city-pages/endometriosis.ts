/* =====================================================================
 * Endometriosis × city pages.
 * ---------------------------------------------------------------------
 * The biggest single opportunity in this batch. "endometriosis treatment
 * in ahmedabad" runs 170 searches a month and our own national page
 * (/treatments/endometriosis) sits at average position 54.7 for it
 * (Nov 2026 city keyword report) - i.e. page five, effectively invisible.
 * "best endometriosis specialist in ahmedabad" (10/mo) and
 * "endometriosis and fertility treatment ahmedabad" (10/mo) are not
 * landing on any page of ours at all.
 *
 * Per-city angle:
 *   Ahmedabad - diagnosis delay. The condition is typically diagnosed
 *     seven to ten years after symptoms begin, and the page is written
 *     around getting that period shortened.
 *   Mumbai - surgery-versus-IVF sequencing, because most Mumbai
 *     referrals have already had at least one laparoscopy somewhere.
 *   Surat - pain and periods first, fertility second, which is how
 *     referrals actually arrive at Lal Darwaja.
 *
 * Cost: the 17 Dec 2026 sheet publishes no endometriosis figure, so no
 * cost section on any of the three.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function endoAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "endometriosis-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Endometriosis Treatment",

    keywordTargets: [
      { term: "endometriosis treatment in ahmedabad", volume: 170, note: "GSC 22 Sep-20 Dec 2026: 81 impressions, 0 clicks, avg position 49.6 - page 5. Biggest single recovery target in this batch." },
      { term: "best endometriosis specialist in ahmedabad", volume: 10, note: "GSC 22 Sep-20 Dec 2026: 3 impressions, avg position 23.3. Carried by the doctors H2." },
      { term: "endometriosis and fertility treatment ahmedabad", volume: 10, note: "Currently landing on no page of ours." },
      { term: "endometriosis surgery in ahmedabad", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "endometriosis treatment cost in ahmedabad", volume: 0, note: "Cost intent, served by the cost H2 with the clinic's published Paldi surgical range. Ahmedabad is the only one of the three cities with an approved figure, so only this page carries a cost section." },
    ],

    meta: {
      title: "Endometriosis Treatment in Ahmedabad | Pain & Fertility Care",
      description:
        "Endometriosis treatment in Ahmedabad at Bavishi Fertility Institute. Diagnosed without years of delay, staged properly, and treated with your fertility plan decided before any surgery.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Endometriosis Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Endometriosis is diagnosed on average seven to ten years after the pain starts. Most of that delay is avoidable, and shortening it is the single most useful thing a fertility centre can do for this condition.",
      badges: ["Diagnosed without years of delay", "Staged before treatment", "Fertility plan decided first", "Paldi · SBR · Nikol"],
    },

    introHeading: "What Is Endometriosis, and How Is It Diagnosed in Ahmedabad?",
    intro: [
      "Endometriosis is tissue similar to the lining of the womb growing where it should not - on the ovaries, the pelvic peritoneum, the ligaments behind the uterus, sometimes the bowel. It bleeds with every cycle, and because that blood has nowhere to go it causes inflammation, scarring and adhesions. The result is pain that is worse around the period, pain during intercourse, and in a substantial proportion of women, difficulty conceiving.",
      "The reason it goes undiagnosed for years is that severe period pain is normalised. Women are told that bad periods run in the family, given painkillers, and only investigated when they fail to conceive. By then the disease has often progressed from superficial deposits to endometriomas on the ovary and adhesions that distort the tubes. A woman in **Ahmedabad** who has been missing two days of work every month since she was nineteen should have been scanned years before anyone asked her about fertility. If you want to read further: [Endometriosis and IVF: What to Expect and How to Prepare?](/blogs/endometriosis-and-ivf-what-to-expect-and-how-to-prepare).",
      "Bavishi Fertility Institute has worked in Ahmedabad since 1998, and endometriosis here is managed as one problem with two separate questions: what to do about the pain, and what to do about the fertility. The answers are not always the same, and the order in which they are tackled matters. Deciding the fertility plan before operating - not after - is the part most often got wrong, because ovarian surgery permanently costs egg reserve and that cost has to be weighed before the decision, not discovered afterwards. Couples looking for the **best endometriosis specialist in Ahmedabad** are usually looking for exactly that judgement - someone who decides the fertility plan before the operating list, not after it. We explain it in full on our [Endometriosis Treatment](/treatments/endometriosis) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Endometriosis Consultations Across Ahmedabad",
      blurb: "Consultation, ultrasound and AMH testing at Paldi, Sindhu Bhavan Road or Nikol, with the laboratory work at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Which Endometriosis Treatment Is Right - Surgery, Hormones or IVF?",
      cards: [
        { title: "Diagnosis does not wait for a laparoscopy", body: "Deep endometriosis and endometriomas are visible on a careful transvaginal scan in experienced hands. We do not make a woman wait years for an operation to confirm what the scan and the history already show." },
        { title: "Ovarian reserve is measured before any surgery", body: "AMH and antral follicle count come first. Removing an endometrioma costs healthy ovarian tissue alongside the cyst, and that price has to be known before it is paid, not afterwards." },
        { title: "Pain and fertility are separate decisions", body: "Hormonal suppression controls pain well and prevents pregnancy entirely. Which problem is being treated this year has to be settled explicitly, because the treatments pull in opposite directions." },
        { title: "Surgery only where it changes the outcome", body: "Repeat surgery for an endometrioma before [IVF](/treatments/ivf) rarely improves egg numbers and often reduces them. Where IVF is the route, we usually go to IVF." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for Endometriosis Treatment in Ahmedabad",
      blurb: "Pain relief and fertility pull in opposite directions here. Both get weighed in the same room.",
      cards: [
        { icon: "award", title: "Surgery and fertility, one team", points: ["Fertility since 1983 - in Ahmedabad since 1998", "Operate again or go to IVF - decided together, not separately", "The surgeon and the fertility team are the same people"] },
        { icon: "lab", title: "Reserve measured before anything is removed", points: ["AMH and antral follicle count done at Paldi first", "Endometrioma surgery can cost eggs - you see the number first", "The decision is made on data, not on the scan picture"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same endometriosis care protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "We advise against surgery that will not help", points: ["Repeat laparoscopy often lowers reserve without raising pregnancy rates", "Where IVF is the better route, we say so", "An operation is the easier thing to sell - we do not"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Endometriosis Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "Endometriosis sits across gynaecology, pain management and reproductive medicine. The consultation covers all three, so the plan does not treat the pain at the cost of the fertility or the reverse.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Endometriosis Treatment"),

    eligibility: {
      heading: "When Should You See an Endometriosis Specialist in Ahmedabad?",
      intro: "An assessment is worth booking if any of these have been going on, whether or not you are trying to conceive:",
      items: [
        "Period pain severe enough to stop you working or studying",
        "Pain that starts a day or two before bleeding begins",
        "Pain during or after intercourse",
        "Painful bowel movements or urination around the period",
        "A scan reported as an ovarian cyst, chocolate cyst or endometrioma",
        "Trying to conceive for a year with painful periods",
        "A sister or mother with diagnosed endometriosis",
        "Pain that returned within two years of previous endometriosis surgery",
      ],
    },

    process: {
      heading: "The Endometriosis Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Confirm, stage, measure the reserve, then decide pain and fertility in the right order.",
      steps: [
        { title: "History taken seriously", body: "When the pain started, where it sits, what it stops you doing, and whether it has changed. The pattern over years is diagnostic in a way a single scan is not." },
        { title: "Detailed transvaginal ultrasound", body: "Looking specifically for endometriomas, deep nodules behind the uterus, and the sliding sign that indicates adhesions. This is a longer, more targeted scan than a routine pelvic ultrasound." },
        { title: "Ovarian reserve testing", body: "AMH and antral follicle count, before any treatment decision. Endometriomas lower reserve by themselves, and surgery lowers it further." },
        { title: "Staging and a frank conversation", body: "Stage I to IV, with what each stage means for natural conception explained plainly. Stage does not predict pain, and that surprises most people." },
        { title: "Deciding pain treatment or fertility treatment", body: "Hormonal suppression if pain is the priority this year. Direct to fertility treatment if conception is. Doing both at once is not possible and pretending otherwise wastes time." },
        { title: "Surgery or IVF, with the reasoning stated", body: "Surgery where it will relieve pain or improve access. IVF where the disease is advanced, reserve is falling, or surgery has already been done once." },
      ],
    },

    /* Published for Ahmedabad only. The clinic's 17 Dec 2026 cost sheet
     * carries an endometriosis surgical range in the Ahmedabad (Paldi)
     * column alone; approved 23 Dec 2026 for this page only. Mumbai and
     * Surat deliberately carry no cost section until their own figures
     * are confirmed - a Paldi price must not appear on a Mumbai page. */
    cost: {
      heading: "Endometriosis Treatment Cost in Ahmedabad",
      blurb:
        "Surgery is quoted as a range rather than a single price, because what is found at laparoscopy decides how long and how difficult the operation is. The range below is the one used at the Paldi theatre.",
      bands: [
        { label: "Endometriosis surgery (laparoscopy) - Paldi", price: "₹80,000 - ₹1,50,000" },
      ],
      bandsNote:
        "The position within that range depends on the stage, on whether an endometrioma has to be removed, and on how much adhesion work is needed - none of which is fully known before the operation. The consultation, the detailed scan and the AMH test are charged separately and come first, because they decide whether operating is the right move at all. Hormonal suppression for pain, and IVF where that is the better route, are priced separately again. You are given the applicable figure in writing before you consent, not afterwards.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What endometriosis care commonly leads to once the staging is known.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "endometriosis"),
    },

    faqHeading: "Endometriosis Treatment in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "Where is endometriosis treated in Ahmedabad, and which centre should I attend?", a: "Consultation, examination and the detailed transvaginal scan run at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol). Laparoscopy and the laboratory work are at Paldi, where the theatre and embryology unit are. The sequence matters more than the location: because staging and [ovarian reserve](/treatments/ovarian-reserve) together decide the treatment, the scan and the AMH come first, and the decision about operating comes after them rather than before." },
      { q: "Will surgery improve my chances of conceiving?", a: "It depends on the stage and on what has been done before. In mild to moderate disease, removing deposits at a first laparoscopy modestly improves natural conception rates. For endometriomas, surgery removes healthy ovarian tissue along with the cyst and reduces egg reserve - so a second operation before IVF usually costs more than it gains. We measure AMH first, in our own Ahmedabad laboratory at [Paldi](/locations/ahmedabad/paldi), and then say which case you are in." },
      { q: "Does endometriosis always cause infertility?", a: "No. Many women with endometriosis conceive without any help. It raises the risk substantially - roughly a third to a half of women attending fertility clinics have it - but having the diagnosis is not a sentence, and stage IV disease in one woman can behave very differently from stage II in another." },
      { q: "How is endometriosis staged, and does the stage decide my treatment?", a: "Staging runs from I to IV on the revised ASRM system and describes the extent of deposits, adhesions and ovarian involvement. It is useful but it is not the whole answer: stage IV disease in one woman can behave very differently from stage II in another, and the stage says nothing at all about ovarian reserve. We pair it with your AMH, because together they decide whether to operate, to move to IVF, or to keep trying - and either number alone can point the wrong way." },
      { q: "Should I have surgery before IVF?", a: "Usually not, if the aim is purely fertility and the main finding is an endometrioma. IVF results in women with endometriomas left in place are broadly comparable, and the operation costs reserve you cannot get back. Surgery earns its place when pain is severe, when a cyst is large enough to obstruct egg collection, or when the diagnosis is genuinely uncertain." },
      { q: "Does pregnancy cure endometriosis?", a: "No, though symptoms usually quieten during pregnancy and breastfeeding because ovulation stops. They generally return once cycles resume. It is worth knowing in advance so the improvement is not mistaken for a cure." },
      { q: "What does endometriosis treatment cost in Ahmedabad?", a: "There is no single figure, because the treatments are not comparable: a consultation and scan, a course of hormonal suppression, a laparoscopy and an IVF cycle sit at completely different levels. Surgery at the Paldi centre is quoted as a range, ₹80,000 to ₹1,50,000, because what is found at laparoscopy determines the length and difficulty of the operation. Where you fall in that range depends on the stage, on whether an endometrioma has to be removed, and on how much adhesion work is needed. The consultation, the detailed scan and the AMH test are charged separately and come first. You are given the applicable figure in writing before consenting, not afterwards." },
      { q: "I was diagnosed years ago and never followed up. Is it too late?", a: "Not necessarily, but two things have changed since - the extent of the disease and your ovarian reserve - and only one of them can be undone. Bring the old operation notes and histopathology if you have them. How much ovarian tissue was removed at a previous surgery is not visible on a current scan and it changes the advice completely. The first step is a current scan and an AMH, not a repeat operation." },
    ],

    cta: {
      heading: "Book an endometriosis assessment in Ahmedabad",
      subtitle: "A detailed scan, ovarian reserve testing and a staged diagnosis - then a plan that treats the pain or the fertility, in the order that suits you.",
    },

    layout: {
      hero: "mosaic", why: "cards", areas: "chips", centres: "rows", doctors: "rows",
      eligibility: "rail", process: "stepper", cost: "panel", siblings: "cards", whyBfi: "rows", videos: "grid",
      skin: 10,
      order: [
        "intro",
        "why",
        "whyBfi",
        "doctors",
        "process",
        "centres",
        "eligibility",
        "cost",
        "areas",
        "siblings",
        "videos",
        "blogs",
        "proof",
        "calculators",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}

/* ------------------------------------------------------------------- MUMBAI */

export function endoMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "endometriosis-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Endometriosis Treatment",

    keywordTargets: [
      { term: "endometriosis treatment in mumbai", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect. Ahmedabad's equivalent runs 170/mo, so the Mumbai term is unlikely to be smaller." },
      { term: "endometriosis specialist in mumbai", volume: 0, note: "Carried by the doctors H2." },
      { term: "endometriosis surgery in mumbai", volume: 0 },
      { term: "chocolate cyst treatment in mumbai", volume: 0, note: "The lay term most Mumbai patients arrive with; carried in the intro and an FAQ." },
    ],

    meta: {
      title: "Endometriosis Treatment in Mumbai | Surgery or IVF Decision",
      description:
        "Endometriosis treatment in Mumbai across five Bavishi centres. For women who have already had one laparoscopy - whether a second operation or IVF is the better next step, decided on the numbers.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Endometriosis Treatment in",
      h1Em: "Mumbai",
      lead:
        "Most women who reach us in Mumbai have already had one operation for endometriosis. The decision that matters now is whether a second one will help, or whether it will quietly cost the egg reserve that IVF depends on.",
      badges: ["Five centres across Mumbai", "AMH measured before any surgery", "Repeat surgery assessed honestly", "Ghatkopar laboratory"],
    },

    introHeading: "Endometriosis Treatment in Mumbai - Surgery, IVF and the Order of Decisions",
    intro: [
      "Endometriosis in **Mumbai** is usually diagnosed earlier than elsewhere, and treated more often. Access to laparoscopic surgery is good, and a woman with painful periods and an ovarian cyst is likely to be offered an operation within a year or two of presenting. That is a genuine advantage over the seven-to-ten-year delay seen in smaller cities - but it creates a different problem, which is the one most of our Mumbai referrals arrive with.",
      "The problem is repeat surgery. Endometriosis recurs: roughly a fifth to a half of women have symptoms again within five years of a first operation. The instinct is to operate again. For pain, that is often reasonable. For fertility, it frequently is not - every ovarian cystectomy removes normal ovarian tissue along with the endometrioma, and a woman on her second or third operation can find her AMH has fallen far enough to change what IVF can realistically achieve. The damage is cumulative and it is not reversible. Related reading: [Silent endometriosis: Can you have it without symptoms?](/blogs/silent-endometriosis-can-you-have-it-without-symptoms).",
      "So the sequence here is: measure first, decide second, operate only if the decision calls for it. AMH, antral follicle count, a detailed scan to map the disease, and a clear statement of which problem we are solving - pain or conception. Consultations and scans run at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi) so that a tracking cycle or a pre-operative work-up does not turn into four cross-city trips, with only the embryology laboratory centralised at Ghatkopar. Full detail sits on our [Endometriosis Treatment](/treatments/endometriosis) page. Addresses and timings for all our centres are on the [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Endometriosis Care Across the Mumbai Region",
      blurb: "Consultations, detailed scanning and ovarian reserve testing at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with laboratory work at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Should You Have a Second Laparoscopy, or Move Straight to IVF?",
      cards: [
        { title: "AMH before the operating list", body: "Ovarian reserve is measured before any surgical decision, not after. A woman with an AMH of 3.1 and one with an AMH of 0.6 should not be offered the same operation, and frequently are." },
        { title: "A second cystectomy is rarely a fertility gain", body: "Repeat surgery for a recurrent endometrioma lowers reserve further and does not reliably improve [IVF](/treatments/ivf) outcomes. Where fertility is the goal, going to IVF directly is usually the better route." },
        { title: "Pain is a valid reason to operate", body: "If the disease is causing pain that controls your life, surgery is justified for that reason alone. We separate that decision from the fertility one instead of blending them." },
        { title: "Scans run near you, not across the city", body: "Pre-treatment scanning and monitoring happen at your nearest centre. Only the laboratory work needs Ghatkopar." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for Endometriosis Treatment",
      blurb: "Pain relief and fertility pull in opposite directions here. Both get weighed in the same room.",
      cards: [
        { icon: "award", title: "Surgery and fertility, one team", points: ["Fertility since 1983 - in Mumbai since 2015", "Operate again or go to IVF - decided together, not separately", "The surgeon and the fertility team are the same people"] },
        { icon: "lab", title: "Reserve measured before anything is removed", points: ["AMH and antral follicle count done at Ghatkopar first", "Endometrioma surgery can cost eggs - you see the number first", "The decision is made on data, not on the scan picture"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "We advise against surgery that will not help", points: ["Repeat laparoscopy often lowers reserve without raising pregnancy rates", "Where IVF is the better route, we say so", "An operation is the easier thing to sell - we do not"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Endometriosis Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Previous operation notes are read before any new plan is made. What was found, what was removed and how much ovary was taken changes the recommendation more than any new scan does.",
    doctors: doctorsFor("mumbai", "Mumbai", "Endometriosis Treatment"),

    eligibility: {
      heading: "Who Should See an Endometriosis Specialist in Mumbai",
      intro: "A specialist review is likely to change the plan in these situations:",
      items: [
        "Endometriosis symptoms returning after a previous laparoscopy",
        "A second operation recommended, with fertility still unresolved",
        "An endometrioma found on scan with AMH never measured",
        "Severe period pain with no diagnosis after more than two years",
        "Trying to conceive for a year with known endometriosis",
        "Pain during intercourse that has worsened over time",
        "A large ovarian cyst where egg collection access is in doubt",
        "Endometriosis diagnosed alongside low [ovarian reserve](/treatments/ovarian-reserve)",
      ],
    },

    process: {
      heading: "The Endometriosis Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Read the history, map the disease, measure the reserve, then choose between surgery and IVF on evidence.",
      steps: [
        { title: "Reviewing previous surgery", body: "Operation notes and histopathology from any earlier laparoscopy. What was found, what was excised, and whether ovarian tissue was removed - this is the single most useful document you can bring." },
        { title: "Detailed mapping scan", body: "A targeted transvaginal ultrasound looking for endometriomas, deep nodules and adhesion signs, rather than a routine pelvic scan." },
        { title: "Ovarian reserve testing", body: "AMH and antral follicle count. In a woman with previous ovarian surgery this is the number that decides almost everything that follows." },
        { title: "Separating the two questions", body: "Is the priority pain relief or conception this year? The honest answer changes the whole plan, and it is asked explicitly rather than assumed." },
        { title: "The recommendation, with reasoning", body: "Surgery, hormonal suppression, or straight to IVF - with the trade-off stated in numbers. Where we advise against a second operation, we explain exactly what it would cost." },
        { title: "Treatment near where you live", body: "Stimulation monitoring and scans at your nearest centre; egg collection and embryology at Ghatkopar." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "Where endometriosis care leads once the surgery-or-IVF question is settled.",
      items: siblingsFor("mumbai", "Mumbai", "endometriosis"),
    },

    faqHeading: "Endometriosis Treatment in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "I have already had a laparoscopy. Should I have another?", a: "For pain that has returned and is affecting your life, often yes. For fertility, usually not. Repeat ovarian surgery lowers egg reserve further and does not reliably improve IVF outcomes, so where conception is the goal we generally recommend moving to IVF instead. The deciding number is your AMH, which is why we measure it before answering." },
      { q: "What is a chocolate cyst and does it have to be removed?", a: "It is an endometrioma - an ovarian cyst filled with old, dark blood. It does not automatically need removing. Removal is indicated for severe pain, for rapid growth, where malignancy cannot be excluded, or where the cyst physically blocks access for egg collection. A stable endometrioma in a woman heading for IVF is frequently best left alone." },
      { q: "Can I have IVF with endometriosis still present?", a: "Yes, and it is often the better plan. Women with endometriomas left in place achieve broadly comparable IVF outcomes to those who have had them removed, without paying the ovarian reserve cost of the operation. The exception is a cyst large enough to make egg collection difficult or unsafe." },
      { q: "Will endometriosis come back after surgery?", a: "Frequently. Recurrence rates of roughly twenty to fifty per cent within five years are reported. That is not a reason never to operate - it is a reason to be clear about what each operation is buying, and to avoid a third or fourth one performed on reflex. Most women who come to us in Mumbai about recurrence have already had two." },
      { q: "Does endometriosis affect egg quality?", a: "The evidence is mixed and often confounded by previous surgery. What is clearly established is the effect on egg quantity: endometriomas lower AMH, and operating on them lowers it further. Quantity is measurable and actionable, which is where we focus." },
      { q: "Can the endometriosis scans be done at a centre near me?", a: "Yes. Consultations, scanning and cycle monitoring run at Ghatkopar, Thane, Vile Parle, Borivali or Vashi, whichever is nearest to you. Only laparoscopy and procedures needing the embryology laboratory are at Ghatkopar." },
      { q: "Is hormonal treatment worth it if I want to conceive soon?", a: "No. Hormonal suppression works by stopping ovulation, so it is incompatible with trying to conceive. It is the right choice when pain control is this year's priority and conception is being deferred - and the wrong one if time is short. That conversation is worth having at the first Mumbai consultation, because the two goals pull in opposite directions." },
      { q: "What should I bring to the first endometriosis appointment in Mumbai?", a: "Previous operation notes, histopathology reports, any earlier scans, and the results of any AMH test you have had. The operation note matters most: how much ovarian tissue was removed is not visible on a current scan. Bring them to whichever centre you attend - records are shared across Ghatkopar, Thane, Vile Parle, Borivali and Vashi, so they only need handing over once." },
    ],

    cta: {
      heading: "Book an endometriosis consultation in Mumbai",
      subtitle: "Bring your previous operation notes. Scan, AMH and an honest answer on whether a second operation or IVF is the better next step.",
    },

    layout: {
      hero: "overlap", why: "cards", areas: "grouped", centres: "feature", doctors: "tiles",
      eligibility: "checklist", process: "cards", cost: "cards", siblings: "list", whyBfi: "panel", videos: "carousel",
      skin: 11,
      order: [
        "intro",
        "eligibility",
        "why",
        "doctors",
        "whyBfi",
        "process",
        "centres",
        "areas",
        "siblings",
        "proof",
        "calculators",
        "blogs",
        "videos",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}

/* -------------------------------------------------------------------- SURAT */

export function endoSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "endometriosis-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Endometriosis Treatment",

    keywordTargets: [
      { term: "endometriosis treatment in surat", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "period pain treatment in surat", volume: 0, note: "The symptom most Surat referrals present with; carried by the eligibility H2." },
      { term: "chocolate cyst treatment in surat", volume: 0 },
      { term: "endometriosis doctor in surat", volume: 0, note: "GSC 22 Sep-20 Dec 2026: 1 impression, avg position 13.0 - already close, nothing of ours written for it." },
    ],

    meta: {
      title: "Endometriosis Treatment in Surat | Severe Period Pain & Cysts",
      description:
        "Endometriosis treatment in Surat at Lal Darwaja. Severe period pain investigated rather than normalised, chocolate cysts assessed properly, and fertility protected before any surgery.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "Endometriosis Treatment in",
      h1Em: "Surat",
      lead:
        "Period pain that stops you working is not normal, and it is not something to be managed with painkillers for a decade. Most endometriosis can be identified on a careful scan long before anyone needs an operation to prove it.",
      badges: ["Lal Darwaja centre", "Severe period pain investigated", "Scan-first diagnosis", "Fertility assessed before surgery"],
    },

    introHeading: "Endometriosis Treatment in Surat - From Period Pain to Diagnosis",
    intro: [
      "Almost every woman who comes to the **Surat** centre with [endometriosis](/treatments/endometriosis) comes because of pain. Periods that need a day in bed, pain that begins before the bleeding does, pain during intercourse that has never been mentioned to anyone. Most have been told at some point that bad periods run in the family. Some have been taking painkillers since their late teens. The fertility question usually arrives later, and often only because a scan found a cyst.",
      "That order is the problem. Endometriosis is progressive: superficial deposits become endometriomas, endometriomas cause adhesions, adhesions distort the tubes. Each year of being told the pain is normal is a year in which the disease advances and the eventual fertility options narrow. A woman of twenty-four with severe dysmenorrhoea deserves a proper scan, not reassurance. We cover this in more depth here: [Can endometriosis come back after surgery? Recurrence rates & Prevention tips](/blogs/can-endometriosis-come-back-after-surgery-recurrence-rates-prevention-tips).",
      "At Lal Darwaja the assessment starts with the pain history and a detailed transvaginal ultrasound - a longer, more targeted scan than a routine pelvic one, looking specifically for endometriomas, nodules behind the uterus and the signs of adhesion. If a cyst is found, AMH and antral follicle count follow immediately, because the decision about surgery depends entirely on how much [ovarian reserve](/treatments/ovarian-reserve) there is to lose. Pain relief and fertility are then planned as two separate questions, in whichever order your life actually requires. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Endometriosis Consultations Across Surat",
      blurb: "Consultation, detailed scanning, AMH testing and follow-up at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Why Does Endometriosis Take Seven Years to Diagnose?",
      cards: [
        { title: "Severe period pain is investigated, not normalised", body: "Pain that stops you working is a symptom, not a family trait. It gets a proper scan at the first visit rather than another prescription for painkillers." },
        { title: "A targeted scan, not a routine one", body: "Endometriomas, deep nodules and adhesion signs are looked for specifically. A standard pelvic ultrasound frequently reports nothing abnormal in a woman with significant disease." },
        { title: "Reserve measured before any cyst is removed", body: "AMH and follicle count come before the surgical decision. Removing a chocolate cyst costs healthy ovary, and that cost must be known in advance." },
        { title: "The fertility plan is made even if you are not trying yet", body: "A woman of twenty-six with an endometrioma needs to know what the disease means for her options in five years, not to be told to come back when she is ready." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for Endometriosis Treatment",
      blurb: "Pain relief and fertility pull in opposite directions here. Both get weighed in the same room.",
      cards: [
        { icon: "award", title: "Surgery and fertility, one team", points: ["Fertility since 1983 - in Surat since 2019", "Operate again or go to IVF - decided together, not separately", "The surgeon and the fertility team are the same people"] },
        { icon: "lab", title: "Reserve measured before anything is removed", points: ["AMH and antral follicle count done at Lal Darwaja first", "Endometrioma surgery can cost eggs - you see the number first", "The decision is made on data, not on the scan picture"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of endometriosis care"] },
        { icon: "shield", title: "We advise against surgery that will not help", points: ["Repeat laparoscopy often lowers reserve without raising pregnancy rates", "Where IVF is the better route, we say so", "An operation is the easier thing to sell - we do not"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Endometriosis Doctors at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The same team handles the diagnosis, the pain plan and any eventual fertility treatment, so the staging and the reserve figures stay with one set of hands rather than being repeated at each referral.",
    doctors: doctorsFor("surat", "Surat", "Endometriosis Treatment"),

    eligibility: {
      heading: "Who Should Be Investigated for Severe Period Pain in Surat",
      intro: "These are the situations in which endometriosis should be actively looked for rather than assumed absent:",
      items: [
        "Period pain needing bed rest or time off work or college",
        "Pain that begins one or two days before bleeding starts",
        "Pain during or after intercourse",
        "Pain opening the bowels or passing urine during periods",
        "An ovarian cyst reported on any scan, at any age",
        "Period pain that has worsened year on year",
        "Trying to conceive for a year with painful periods",
        "A mother or sister with diagnosed endometriosis",
      ],
    },

    process: {
      heading: "The Endometriosis Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Take the pain seriously, scan properly, measure the reserve, then plan pain and fertility separately.",
      steps: [
        { title: "A full pain history", body: "When it started, where it sits, what it prevents, how it has changed. This history alone identifies most cases long before any imaging." },
        { title: "Targeted transvaginal ultrasound", body: "Looking for endometriomas, deep infiltrating nodules and reduced ovarian mobility. Done by someone looking for the disease, which is what makes the difference." },
        { title: "Ovarian reserve testing where a cyst is found", body: "AMH and antral follicle count, immediately. The surgical decision cannot be made sensibly without them." },
        { title: "Staging and explanation", body: "What stage the disease appears to be, what that does and does not predict, and what it means for conceiving naturally." },
        { title: "A pain plan", body: "Hormonal suppression where conception is not the current goal, with the trade-off stated plainly: it controls symptoms and prevents pregnancy." },
        { title: "A fertility plan with a timeline", body: "Whether to try naturally, for how long, and at what point to move to treatment - decided with your age and reserve in view rather than left open-ended." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What follows an endometriosis diagnosis when natural conception is not happening.",
      items: siblingsFor("surat", "Surat", "endometriosis"),
    },

    faqHeading: "Endometriosis Treatment in Surat - Frequently Asked Questions",
    faqs: [
      { q: "How much period pain is too much?", a: "Pain that stops you going to work or college, pain that painkillers do not control, or pain that has got worse year on year. Cramping that responds to a tablet and does not interrupt your day is normal. Needing bed rest every month is not, and it should be investigated rather than endured - the scan that starts that investigation takes one visit to Lal Darwaja." },
      { q: "Do I need a laparoscopy to find out if I have endometriosis?", a: "Usually not, at least to begin with. Endometriomas and deep disease show on a careful transvaginal scan, and the history is often conclusive by itself. Laparoscopy is the only way to confirm superficial disease, but it is a step we take when it will change treatment - not as a routine entry fee." },
      { q: "I am not married or not trying for a baby. Is the fertility assessment still relevant?", a: "Yes, and it is more useful now than later. Knowing your AMH at twenty-six, with an endometrioma present, tells you how much time the disease is likely to leave you and whether freezing eggs is worth considering. That information is far less useful once the reserve has already fallen." },
      { q: "Can endometriosis be treated with medicines alone?", a: "Pain, yes - hormonal suppression controls symptoms well for as long as it is taken. The disease itself is not cured by medication, and symptoms generally return when it stops. Since suppression also prevents pregnancy, it suits a period when conception is not the goal." },
      { q: "Will removing the chocolate cyst help me conceive?", a: "Not reliably, and it carries a real cost. Cystectomy removes normal ovarian tissue along with the cyst, lowering AMH. Where the aim is conception and [IVF](/treatments/ivf) is likely, leaving a stable cyst in place is often the better decision. Where the cyst is very large, growing, or blocking access for egg collection, removal is justified." },
      { q: "Does endometriosis get worse after marriage or childbirth?", a: "Neither event changes the disease itself. Symptoms often settle during pregnancy and breastfeeding because ovulation stops, and return afterwards. Pain during intercourse becoming noticeable after marriage is usually the disease being revealed rather than being caused." },
      { q: "Can diet or home remedies control endometriosis?", a: "Anti-inflammatory dietary changes and regular exercise help some women with symptom load, and they are worth doing. They do not shrink endometriomas or reverse adhesions, and relying on them for years is how a treatable stage becomes an advanced one. It is the commonest reason women reach our Surat centre later than they should have. We will not discourage them; we will not count them as treatment either." },
      { q: "How soon can I be seen in Surat?", a: "The first visit at Lal Darwaja covers the history, examination and the detailed scan, and usually produces a working diagnosis the same day. AMH results follow in a few days, and the treatment conversation happens once those numbers are available." },
    ],

    cta: {
      heading: "Book an endometriosis consultation in Surat",
      subtitle: "A proper pain history, a targeted scan and ovarian reserve testing at Lal Darwaja - then a plan for the pain and a separate one for your fertility.",
    },

    layout: {
      hero: "rule", why: "cards", areas: "band", centres: "mapCards", doctors: "grid",
      eligibility: "split", process: "timeline", cost: "table", siblings: "list", whyBfi: "cards", videos: "tint",
      skin: 12,
      order: [
        "intro",
        "eligibility",
        "process",
        "doctors",
        "centres",
        "whyBfi",
        "why",
        "videos",
        "areas",
        "siblings",
        "proof",
        "blogs",
        "calculators",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}
