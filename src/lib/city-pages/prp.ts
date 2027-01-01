/* =====================================================================
 * PRP in infertility × city pages.
 * ---------------------------------------------------------------------
 * SCOPE - read this before editing. This topic is split from
 * ovarian-rejuvenation.ts by site of treatment, so the two sets of pages
 * do not duplicate each other:
 *   - prp.ts (here)            -> PRP instilled into the UTERINE CAVITY
 *     for thin endometrium and recurrent implantation failure. Better
 *     evidenced of the two: several randomised trials in thin lining.
 *   - ovarian-rejuvenation.ts  -> PRP injected into the OVARY for poor
 *     reserve. Experimental, uncontrolled series only.
 * Each page links to the other through the siblings block rather than
 * covering its ground.
 *
 * Evidence position: intrauterine PRP for refractory thin endometrium
 * has randomised evidence showing improved endometrial thickness and,
 * in several trials, improved implantation. The evidence base is modest
 * in size and the trials are heterogeneous, so these pages describe it
 * as promising rather than established, and restrict the indication to
 * women who have actually failed conventional endometrial preparation.
 * It is not offered to women with a normal lining.
 *
 * Per-city angle:
 *   Ahmedabad - what PRP is and who it is actually for.
 *   Mumbai    - recurrent implantation failure, where PRP is one item in
 *               a proper work-up rather than the whole answer.
 *   Surat     - thin endometrium after repeated curettage / infection,
 *               and Asherman's, which is the local referral pattern.
 *
 * Cost: no PRP figure on the 17 Dec 2026 sheet, so no cost section.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function prpAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "prp-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "PRP Treatment",

    keywordTargets: [
      { term: "prp treatment in ahmedabad", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "prp treatment for infertility", volume: 0, note: "National informational term; carried in the intro and the H1 context." },
      { term: "prp for thin endometrium", volume: 0, note: "GSC 22 Sep-20 Dec 2026: 'endometrium thin' 68 impressions, avg position 8.9; 'endometrium thin lining' 63 impressions, avg position 12.5." },
      { term: "thin endometrium treatment in ahmedabad", volume: 0 },
    ],

    meta: {
      title: "PRP Treatment in Ahmedabad | Thin Endometrium & Implantation",
      description:
        "PRP treatment for infertility in Ahmedabad. What intrauterine PRP does for a thin uterine lining, who it is genuinely for, and why it is not offered to everyone.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "PRP Treatment for Infertility in",
      h1Em: "Ahmedabad",
      lead:
        "PRP has a genuine role in fertility treatment, and a narrow one. It is for a uterine lining that will not thicken despite proper preparation - not a general-purpose treatment for failed cycles.",
      badges: ["For refractory thin lining", "Randomised evidence, modest in size", "Not offered with a normal lining", "Paldi · SBR · Nikol"],
    },

    introHeading: "PRP Treatment for Infertility in Ahmedabad - What It Is For",
    intro: [
      "Platelet-rich plasma is a concentrate made from a sample of your own blood. Platelets carry growth factors involved in tissue repair, and the principle behind using it in fertility treatment is that instilling that concentrate into the uterine cavity may help an endometrium that has stopped responding to oestrogen to grow and become receptive again. It is the same raw material used in orthopaedics and dermatology, applied to a different problem.",
      "The indication that has real evidence behind it is a thin endometrium that has failed conventional preparation. A lining that will not reach about seven millimetres despite adequate oestrogen support is associated with poor implantation, and several randomised trials have shown that intrauterine PRP improves thickness in that group, with some showing improved implantation and pregnancy rates. The trials are modest in size and vary in method, so the honest description is promising rather than settled - but it is a far stronger position than ovarian PRP occupies. Related reading: [PRP ovarian rejuvenation: Boosting egg quality and Fertility](/blogs/prp-ovarian-rejuvenation-boosting-egg-quality-and-fertility).",
      "What PRP is not is a treatment for failed cycles in general. If your lining reaches a normal thickness and your transfers still do not implant, the problem is almost certainly elsewhere - embryo quality, a cavity abnormality, a hydrosalpinx, an immunological or thrombophilic factor, or simple chance - and instilling PRP will not address any of those. At the **Ahmedabad** centres we therefore establish why the cycle failed before offering it, and a substantial proportion of women who ask about PRP turn out to need something quite different. Full detail sits on our [PRP Treatment](/treatments/prp-infertility) page. Addresses and timings for all our centres are on the [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "PRP and Endometrial Treatment Across Ahmedabad",
      blurb: "Consultation, endometrial assessment and cycle monitoring at Paldi, Sindhu Bhavan Road or Nikol, with hysteroscopy and PRP instillation at the Paldi centre.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "PRP for Thin Endometrium - How It Is Used Here",
      cards: [
        { title: "Only after conventional preparation has failed", body: "Adequate oestrogen support, with the dose and route optimised, comes first. PRP is for the lining that does not respond to that, not for the one that was never properly prepared." },
        { title: "The cavity is checked before anything is instilled", body: "Hysteroscopy where adhesions, polyps or a septum are possible. A thin lining caused by scarring needs the scarring treated, not a growth factor applied over it." },
        { title: "Not offered where the lining is normal", body: "If your endometrium reaches a good thickness and transfers still fail, PRP addresses nothing. We look for the actual reason rather than adding a procedure." },
        { title: "Described as promising, not proven", body: "Randomised trials exist and are encouraging; they are small and varied. That is stated as it is, rather than being upgraded into a success rate." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for PRP Treatment in Ahmedabad",
      blurb: "Add-ons are where fertility money disappears. Here each one is judged on its own evidence.",
      cards: [
        { icon: "award", title: "Add-ons judged one by one", points: ["Fertility since 1983 - in Ahmedabad since 1998", "Uterine PRP for a thin lining has randomised evidence", "Several things sold beside it do not"] },
        { icon: "lab", title: "Preparation and timing handled in-house", points: ["Platelet concentrate prepared at Paldi", "Placed at the right point in the cycle, not approximately", "Never handed to an outside provider"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same PRP treatment protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "We look for the real cause first", points: ["Adhesions, infection, hydrosalpinx - checked before PRP", "Treating the cause beats adding a procedure on top", "No instillation without a reason from the work-up"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Thin Endometrium and Implantation Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The consultation establishes why the lining is thin or the transfer failed before any treatment is proposed, because those causes have quite different answers.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "PRP Treatment"),

    eligibility: {
      heading: "Who PRP Treatment Is Actually For",
      intro: "Intrauterine PRP is reasonable in these situations and not in others:",
      items: [
        "An endometrium that will not exceed about 7 mm despite adequate oestrogen",
        "Cycles cancelled more than once because of a thin lining",
        "Thin lining following repeated dilatation and curettage",
        "Asherman's syndrome after adhesiolysis, where the lining remains thin",
        "Thin endometrium after pelvic infection or tuberculosis",
        "Recurrent implantation failure where thin lining is the documented factor",
        "Good-quality embryos available to transfer once the lining improves",
        "A clear understanding that the evidence base is modest",
      ],
    },

    process: {
      heading: "The PRP Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Find out why the lining is thin, correct what can be corrected, then use PRP where it genuinely applies.",
      steps: [
        { title: "Establishing the cause", body: "History of curettage, infection, tuberculosis or surgery, with a review of previous cycle records showing what thickness was achieved on what support." },
        { title: "Optimising conventional preparation", body: "Oestrogen dose and route reviewed, with vaginal or combined routes tried where oral alone has failed. A surprising number of thin linings respond to this alone." },
        { title: "Hysteroscopy where indicated", body: "To identify and treat adhesions, polyps or a septum. Scarring must be addressed surgically; no instillation substitutes for that." },
        { title: "Preparing the platelet concentrate", body: "A blood sample is drawn and centrifuged on the day of the procedure to concentrate the platelets. It is your own blood." },
        { title: "Instillation into the cavity", body: "A simple outpatient procedure using a soft catheter, similar to an embryo transfer. It takes a few minutes and needs no sedation." },
        { title: "Reassessment and transfer", body: "Endometrial thickness remeasured a few days later; the instillation may be repeated within the cycle. Transfer proceeds once the lining is adequate." },
      ],
    },
    cost: {
      heading: "PRP Treatment Cost in Ahmedabad",
      blurb:
        "Published figures, the same at all three Ahmedabad centres. The two PRP procedures are completely different treatments at very different prices, and they are often confused.",
      bands: [
        { label: "Endometrial PRP - one instillation", price: "₹4,000" },
        { label: "Ovarian PRP - one procedure", price: "₹30,000" },
      ],
      bandsNote:
        "Endometrial PRP is the one used for a thin lining or repeated implantation failure, charged per instillation - a cycle sometimes needs more than one. Ovarian PRP is a separate procedure, into the ovary, for poor reserve. Neither is included in the IVF cycle fee, and neither is offered unless the work-up shows a reason for it.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What is assessed alongside, including the separate question of ovarian PRP.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "prp-infertility"),
    },

    faqHeading: "PRP Treatment in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "What exactly is PRP treatment for infertility?", a: "Platelet-rich plasma: a concentrate prepared from a sample of your own blood by spinning it to separate out the platelets. Platelets release growth factors involved in tissue repair, and the concentrate is instilled into the uterine cavity in the hope of helping a thin, unresponsive lining to grow." },
      { q: "Does PRP work for a thin lining?", a: "The evidence is genuinely encouraging. Several randomised trials in women with refractory thin endometrium show improved thickness, and some show improved implantation and pregnancy rates. The trials are small and their methods vary, so it is reasonable to describe it as promising rather than established - but it is one of the better-supported add-ons in fertility treatment." },
      { q: "Will PRP help if my lining is normal?", a: "No, and we would not offer it in Ahmedabad or anywhere else. If your endometrium reaches a good thickness and transfers still fail, the cause lies elsewhere - embryo quality, a cavity problem, a hydrosalpinx, or chance. Adding PRP in that situation treats nothing." },
      { q: "Is it the same as ovarian rejuvenation?", a: "No. Ovarian rejuvenation injects PRP into the ovary for poor reserve, and that application is experimental with only uncontrolled series behind it. This page is about PRP instilled into the uterine cavity for a thin lining, which has randomised evidence. Same material, very different indications and very different levels of proof." },
      { q: "Is the procedure painful?", a: "Not usually. It is done through a soft catheter in the same way as an embryo transfer, takes a few minutes and needs no sedation. Most women describe mild cramping at most." },
      { q: "What does PRP treatment cost in Ahmedabad?", a: "Endometrial PRP - the instillation into the uterine cavity for a thin lining - is ₹4,000 per procedure. Ovarian PRP is ₹30,000. The gap is not a mistake: they are different procedures with very different levels of proof behind them. The endometrial one is inexpensive, done through a catheter without sedation, and supported by randomised trials in women with a genuinely refractory lining. Both figures are the same at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol), and the instillation itself is done at Paldi." },
      { q: "Are there risks?", a: "They are small. The material is your own blood, so there is no immune reaction or transmission risk. The procedure itself carries a low risk of infection or cramping, similar to an embryo transfer." },
      { q: "Will my lining stay thicker afterwards?", a: "The effect appears to be within the treated cycle rather than permanent, which is why the instillation is timed to the transfer cycle. Where the underlying cause is scarring, treating that surgically is what makes a lasting difference - and the hysteroscopy for that is done at [Paldi](/locations/ahmedabad/paldi)." },
    ],

    cta: {
      heading: "Book a thin endometrium assessment in Ahmedabad",
      subtitle: "Find out why your lining is not responding before deciding on PRP - the cause changes the answer completely.",
    },

    layout: {
      hero: "ledger", why: "band", areas: "chips", centres: "mapCards", doctors: "rows",
      eligibility: "checklist", process: "stepper", cost: "panel", siblings: "list", whyBfi: "cards", videos: "grid",
      skin: 25,
      order: [
        "intro",
        "why",
        "whyBfi",
        "process",
        "cost",
        "eligibility",
        "centres",
        "doctors",
        "areas",
        "siblings",
        "videos",
        "calculators",
        "blogs",
        "proof",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}

/* ------------------------------------------------------------------- MUMBAI */

export function prpMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "prp-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "PRP Treatment",

    keywordTargets: [
      { term: "prp treatment in mumbai", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "recurrent implantation failure treatment", volume: 0, note: "GSC 22 Sep-20 Dec 2026: 'recurrent implantation failure' 63 impressions, 1 click, avg position 36.7." },
      { term: "prp for implantation failure", volume: 0 },
      { term: "thin endometrium treatment in mumbai", volume: 0 },
    ],

    meta: {
      title: "PRP Treatment in Mumbai | Recurrent Implantation Failure",
      description:
        "PRP treatment in Mumbai across five Bavishi centres. Where PRP fits in a recurrent implantation failure work-up, and the questions that should be answered before it is offered.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "PRP Treatment and Implantation Failure Care in",
      h1Em: "Mumbai",
      lead:
        "After three failed transfers, the instinct is to add something. PRP is one of the few add-ons with real evidence behind it - but only for one specific cause of failure, and the first job is to find out whether that is yours.",
      badges: ["Five centres across Mumbai", "Full RIF work-up first", "Evidence-based add-ons only", "Ghatkopar laboratory"],
    },

    introHeading: "PRP Treatment in Mumbai - Where It Fits in Implantation Failure",
    intro: [
      "Recurrent implantation failure is the point at which fertility treatment attracts the longest list of add-ons. Intralipids, steroids, heparin, endometrial scratching, immune panels, PRP - most are offered somewhere in **Mumbai**, and most have little or no good evidence for the indications they are sold under. The difficulty for a couple after three failed transfers is that each one sounds plausible and the cost of trying them all is enormous.",
      "PRP is in a better position than most, but only for one specific problem. Where the endometrium will not thicken adequately despite proper oestrogen support, randomised trials show that intrauterine PRP improves thickness, and several show better implantation. That is a real finding for a real subgroup. If your lining has consistently reached nine or ten millimetres and the transfers still failed, those trials do not apply to you, and PRP is being offered for a problem you do not have. We cover this in more depth here: [PRP vs Traditional fertility treatments: What’s the difference?](/blogs/prp-vs-traditional-fertility-treatments-whats-the-difference).",
      "So the work here starts with a structured cause-finding exercise rather than a shopping list. Were the embryos tested or at least well graded? Is the cavity normal on hysteroscopy? Is there a hydrosalpinx draining into it? Was the lining actually thin, as documented in the cycle records, or is that an assumption? Is the transfer technique and timing right? Each of those has a specific answer and a specific remedy. PRP earns its place in the plan when thin lining turns out to be the documented factor, and not otherwise. Consultations and monitoring run at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi), with hysteroscopy and instillation at Ghatkopar. See our [PRP Treatment](/treatments/prp-infertility) page for the full picture. Every Bavishi centre in the city is listed on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Implantation Failure Care Across the Mumbai Region",
      blurb: "Consultation, endometrial assessment and cycle monitoring at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with hysteroscopy and PRP instillation at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "How Add-Ons Are Judged in a Mumbai Implantation Failure Work-Up",
      cards: [
        { title: "The cause is established before anything is added", body: "Embryo quality, cavity, tubes, lining, timing and technique are each examined. An add-on chosen without knowing the cause is a guess with a price attached." },
        { title: "PRP applies to thin lining, not to failure in general", body: "The randomised evidence is in refractory thin endometrium. If your lining measured ten millimetres, that evidence does not describe your situation." },
        { title: "Most other add-ons do not survive the same test", body: "Immune therapies, steroids and intralipids are widely offered and poorly supported for routine use. We will say which of what you have been offered has evidence behind it." },
        { title: "Previous cycle records settle the argument", body: "What thickness was recorded, on what support, in which cycle. That documentation decides whether PRP is relevant far better than any opinion." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for PRP Treatment",
      blurb: "Add-ons are where fertility money disappears. Here each one is judged on its own evidence.",
      cards: [
        { icon: "award", title: "Add-ons judged one by one", points: ["Fertility since 1983 - in Mumbai since 2015", "Uterine PRP for a thin lining has randomised evidence", "Several things sold beside it do not"] },
        { icon: "lab", title: "Preparation and timing handled in-house", points: ["Platelet concentrate prepared at Ghatkopar", "Placed at the right point in the cycle, not approximately", "Never handed to an outside provider"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "We look for the real cause first", points: ["Adhesions, infection, hydrosalpinx - checked before PRP", "Treating the cause beats adding a procedure on top", "No instillation without a reason from the work-up"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Recurrent Implantation Failure Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Bring every previous cycle record. Recorded endometrial thickness, embryo grades and transfer notes do more to direct the plan than any new test.",
    doctors: doctorsFor("mumbai", "Mumbai", "PRP Treatment"),

    eligibility: {
      heading: "Who Should Have an Implantation Failure Review in Mumbai",
      intro: "A structured review is likely to change the plan in these situations:",
      items: [
        "Three or more good-quality embryos transferred without pregnancy",
        "Cycles cancelled for a thin lining on more than one occasion",
        "PRP or immune treatment offered without a stated cause for the failure",
        "Hysteroscopy never performed despite repeated failed transfers",
        "A hydrosalpinx seen on scan and not addressed",
        "Transfers that proceeded despite a lining under 7 mm",
        "Previous curettage or uterine infection with subsequent thin lining",
        "Several add-ons proposed at once, without a diagnosis",
      ],
    },

    process: {
      heading: "The PRP Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Establish the cause from the records, correct the correctable, and use PRP only where the evidence actually applies.",
      steps: [
        { title: "Reading the previous cycle records", body: "Endometrial thickness at each transfer, the support used, embryo grades and the transfer notes. This is the single most informative step and it costs nothing." },
        { title: "Assessing the cavity", body: "Hysteroscopy where it has not been done, to exclude adhesions, polyps, a septum or chronic endometritis - any of which produces repeated failure with a normal-looking scan." },
        { title: "Checking the tubes and the rest of the pelvis", body: "A hydrosalpinx draining fluid into the cavity reduces implantation substantially and needs treating before any further transfer." },
        { title: "Reviewing embryo quality and testing", body: "Whether the embryos transferred were likely to be chromosomally normal, and whether [PGT](/treatments/pgt) would change the picture for your age and numbers." },
        { title: "Optimising endometrial preparation", body: "Oestrogen dose and route adjusted, with vaginal or combined routes where oral alone has underperformed. Many thin linings improve at this stage." },
        { title: "PRP where thin lining is the documented cause", body: "Instilled into the cavity as a short outpatient procedure, with thickness remeasured before transfer proceeds." },
      ],
    },
    cost: {
      heading: "PRP Treatment Cost in Mumbai",
      blurb:
        "Published figures, the same at all five Mumbai centres. The two PRP procedures are completely different treatments at very different prices, and they are often confused.",
      bands: [
        { label: "Endometrial PRP - one instillation", price: "₹4,000" },
        { label: "Ovarian PRP - one procedure", price: "₹30,000" },
      ],
      bandsNote:
        "Endometrial PRP is the one used for a thin lining or repeated implantation failure, charged per instillation - a cycle sometimes needs more than one. Ovarian PRP is a separate procedure, into the ovary, for poor reserve. Neither is included in the IVF cycle fee, and neither is offered unless the work-up shows a reason for it.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "What is assessed alongside implantation failure, including ovarian PRP, which is a separate question.",
      items: siblingsFor("mumbai", "Mumbai", "prp-infertility"),
    },

    faqHeading: "PRP Treatment in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "I have had three failed transfers. Should I have PRP?", a: "Only if a thin lining is the documented problem. Bring the records from wherever in Mumbai those transfers were done and look at the endometrial thickness recorded at each one. If it was consistently seven millimetres or less despite good oestrogen support, PRP is a reasonable option with evidence behind it. If the lining was nine or ten millimetres, the failure lies elsewhere and PRP will not address it." },
      { q: "What else should be checked before adding treatments?", a: "Hysteroscopy for adhesions, polyps, a septum or chronic endometritis; a scan for hydrosalpinx; a proper look at embryo quality and whether genetic testing would help; and the transfer technique and timing. Each of these has a specific remedy. Adding an unselected therapy skips the diagnosis." },
      { q: "Do immune treatments like intralipids and steroids help?", a: "For routine use in recurrent implantation failure, the evidence does not support them. They are widely offered and they carry real side effects, particularly steroids. We will tell you honestly which of the things you have been offered has evidence behind it and which does not." },
      { q: "Is PRP the same as endometrial scratching?", a: "No. Scratching deliberately injures the endometrium in the hope of provoking a repair response, and the large randomised trials have been largely negative. PRP instils growth factors into the cavity for a lining that will not thicken, and the trials in that specific group are positive. Different procedures, different evidence." },
      { q: "Can PRP be done at the same time as a frozen transfer?", a: "Yes. It is timed within the preparation cycle, with the lining remeasured a few days afterwards and transfer proceeding once the thickness is adequate. It does not require a separate cycle." },
      { q: "How is it done and does it hurt?", a: "A blood sample is drawn and spun to concentrate the platelets, then instilled into the uterine cavity through a soft catheter - the same procedure as an embryo transfer. It takes a few minutes, needs no sedation, and most women report mild cramping at most." },
      { q: "Can I have the preparation scans near home in Mumbai?", a: "Yes. Cycle monitoring and endometrial scans run at Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Hysteroscopy and the instillation itself are at Ghatkopar." },
      { q: "What if nothing is found to explain the failures?", a: "That happens, and it is worth saying rather than inventing a cause to treat. It is also the point at which couples in Mumbai are most often sold a list of additions. The honest options are continuing with well-prepared transfers, considering genetic testing of embryos, and accepting that chance plays a larger part than most people are told. It is a better answer than a list of unproven additions." },
    ],

    cta: {
      heading: "Book an implantation failure review in Mumbai",
      subtitle: "Bring every previous cycle record. We will find the cause first and tell you whether PRP is relevant to it.",
    },

    layout: {
      hero: "answer", why: "band", areas: "grouped", centres: "rows", doctors: "tiles",
      eligibility: "split", process: "cards", cost: "table", siblings: "list", whyBfi: "rows", videos: "carousel",
      skin: 26,
      order: [
        "intro",
        "why",
        "centres",
        "eligibility",
        "cost",
        "doctors",
        "whyBfi",
        "process",
        "areas",
        "siblings",
        "calculators",
        "proof",
        "blogs",
        "videos",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}

/* -------------------------------------------------------------------- SURAT */

export function prpSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "prp-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "PRP Treatment",

    keywordTargets: [
      { term: "prp treatment in surat", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "thin endometrium treatment in surat", volume: 0, note: "The documented indication; carried by the intro H2." },
      { term: "asherman syndrome treatment", volume: 0, note: "The commonest underlying cause in this referral pattern - covered by the process section." },
      { term: "prp for uterus lining", volume: 0, note: "Lay phrasing; used in the intro rather than in a heading." },
    ],

    meta: {
      title: "PRP Treatment in Surat | Thin Uterine Lining After Curettage",
      description:
        "PRP treatment in Surat at Lal Darwaja for a thin uterine lining - including linings damaged by repeated curettage, infection or Asherman's syndrome.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "PRP Treatment for Thin Uterine Lining in",
      h1Em: "Surat",
      lead:
        "A lining damaged by repeated curettage or infection often will not respond to oestrogen however high the dose. That is the situation PRP was studied for - but the scarring has to be dealt with first.",
      badges: ["Lal Darwaja centre", "Scarring treated before PRP", "Hysteroscopy where needed", "Evidence stated honestly"],
    },

    introHeading: "PRP for Thin Endometrium in Surat - After Curettage, Infection or Asherman's",
    intro: [
      "The commonest reason a uterine lining will not grow is that it has been damaged. Repeated dilatation and curettage, particularly after miscarriage or termination, removes basal endometrium that does not regenerate. Pelvic infection does the same, and genital tuberculosis - still seen often enough in this region to be worth testing for - can destroy the lining extensively. Where the damage has produced adhesions, the condition is called Asherman's syndrome, and the cavity may be partly or almost entirely obliterated.",
      "This matters for how PRP is used, because a scarred cavity is a surgical problem first. Instilling growth factors over dense adhesions achieves nothing; the adhesions have to be divided hysteroscopically, and only then does the question of helping the remaining lining to grow become relevant. The sequence is not optional, and skipping it is the commonest reason PRP is reported as having failed. If you want to read further: [PRP ovarian rejuvenation: Boosting egg quality and Fertility](/blogs/prp-ovarian-rejuvenation-boosting-egg-quality-and-fertility).",
      "At Lal Darwaja the assessment therefore begins with establishing what the cavity actually looks like and what damaged it. History of curettage, infection or tuberculosis; previous cycle records showing what thickness was achieved on what oestrogen support; and hysteroscopy where adhesions are plausible. Where the cavity is clear and the lining still will not exceed about seven millimetres despite proper preparation, intrauterine PRP is a reasonable option, supported by several randomised trials - described here as promising rather than guaranteed, which is what the evidence currently justifies. We explain it in full on our [PRP Treatment](/treatments/prp-infertility) page. You can see each centre, with maps, on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Endometrial Assessment Across Surat",
      blurb: "Consultation, endometrial scanning, hysteroscopy and PRP instillation at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Why the Lining Will Not Grow - and What to Do About It",
      cards: [
        { title: "Repeated curettage is the commonest cause", body: "Each procedure risks removing basal endometrium that does not regrow. A history of two or three curettages, especially done urgently, is the single most useful clue in this presentation." },
        { title: "Adhesions must be divided before anything is instilled", body: "PRP applied over dense Asherman's adhesions does nothing. Hysteroscopic adhesiolysis comes first; the lining question comes after." },
        { title: "Tuberculosis is tested for, not assumed absent", body: "Genital tuberculosis remains a real cause of endometrial damage in this region and changes management entirely. It is looked for where the history or the cavity suggests it." },
        { title: "Oestrogen is optimised before PRP is considered", body: "Dose and route both matter, and vaginal or combined routes frequently succeed where oral alone has not. A lining that was never properly prepared is not a refractory lining." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for PRP Treatment",
      blurb: "Add-ons are where fertility money disappears. Here each one is judged on its own evidence.",
      cards: [
        { icon: "award", title: "Add-ons judged one by one", points: ["Fertility since 1983 - in Surat since 2019", "Uterine PRP for a thin lining has randomised evidence", "Several things sold beside it do not"] },
        { icon: "lab", title: "Preparation and timing handled in-house", points: ["Platelet concentrate prepared at Lal Darwaja", "Placed at the right point in the cycle, not approximately", "Never handed to an outside provider"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of PRP treatment"] },
        { icon: "shield", title: "We look for the real cause first", points: ["Adhesions, infection, hydrosalpinx - checked before PRP", "Treating the cause beats adding a procedure on top", "No instillation without a reason from the work-up"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Thin Endometrium Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The same team performs the hysteroscopy, the instillation and the transfer cycle, so the state of the cavity is known first-hand rather than read from an outside report.",
    doctors: doctorsFor("surat", "Surat", "PRP Treatment"),

    eligibility: {
      heading: "Who Should Be Assessed for a Thin Uterine Lining in Surat",
      intro: "An assessment is worth doing in these situations:",
      items: [
        "A lining that will not exceed about 7 mm despite oestrogen support",
        "Periods that have become very scanty or stopped after a curettage",
        "Two or more dilatation and curettage procedures",
        "A history of pelvic infection or genital tuberculosis",
        "Transfer cycles cancelled for inadequate lining",
        "Known or suspected Asherman's syndrome",
        "Scanty periods with repeated failed implantation",
        "PRP recommended elsewhere without a hysteroscopy having been done",
      ],
    },

    process: {
      heading: "The PRP Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Identify the damage, divide any adhesions, optimise the oestrogen, then consider PRP.",
      steps: [
        { title: "History and previous records", body: "Number and circumstances of any curettage, infection history, and the endometrial thickness recorded in previous cycles with the support used." },
        { title: "Scanning and, where indicated, tuberculosis testing", body: "Endometrial thickness and pattern assessed, with testing for genital tuberculosis where the history or appearance suggests it." },
        { title: "Hysteroscopy", body: "To see the cavity directly. Adhesions are graded and divided at the same sitting where possible, which is the step that determines everything after it." },
        { title: "Post-operative prevention of re-adhesion", body: "Measures to keep the cavity open while it heals, with oestrogen support to encourage the remaining endometrium to regenerate." },
        { title: "Optimising preparation", body: "Oestrogen dose and route adjusted and the lining remeasured. A proportion of women need nothing further than this." },
        { title: "PRP instillation where the lining remains refractory", body: "A short outpatient procedure through a soft catheter, with thickness reassessed and transfer proceeding once the lining is adequate." },
      ],
    },
    cost: {
      heading: "PRP Treatment Cost in Surat",
      blurb:
        "Published figures, the same at the Lal Darwaja centre. The two PRP procedures are completely different treatments at very different prices, and they are often confused.",
      bands: [
        { label: "Endometrial PRP - one instillation", price: "₹4,000" },
        { label: "Ovarian PRP - one procedure", price: "₹30,000" },
      ],
      bandsNote:
        "Endometrial PRP is the one used for a thin lining or repeated implantation failure, charged per instillation - a cycle sometimes needs more than one. Ovarian PRP is a separate procedure, into the ovary, for poor reserve. Neither is included in the IVF cycle fee, and neither is offered unless the work-up shows a reason for it.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What is assessed alongside, including ovarian PRP, which is an entirely separate indication.",
      items: siblingsFor("surat", "Surat", "prp-infertility"),
    },

    faqHeading: "PRP Treatment in Surat - Frequently Asked Questions",
    faqs: [
      { q: "My periods became very light after a D and C. Is that related?", a: "Very probably. Curettage can remove the basal layer of endometrium that regenerates the lining each month, and scanty periods afterwards are the classic sign. Where adhesions have formed, the condition is Asherman's syndrome. It is diagnosed by hysteroscopy rather than by scan, and it is treatable." },
      { q: "Can PRP fix a scarred uterus?", a: "Not on its own. Dense adhesions have to be divided surgically at hysteroscopy first; instilling anything over them achieves nothing. PRP has a role afterwards, in helping the remaining lining to grow once the cavity is open." },
      { q: "What is Asherman's syndrome?", a: "Adhesions inside the uterine cavity, usually following curettage or infection, which stick the walls together and reduce the lining available. It ranges from a few thin bands to near-total obliteration of the cavity, and the grade determines how much can be recovered. The hysteroscopy that grades it is done at the Lal Darwaja centre." },
      { q: "My lining will not go above 6 mm. What is actually tried first at the Surat centre?", a: "The cause is established rather than assumed. Hysteroscopy looks for adhesions, chronic endometritis or a septum, and in this part of the country we check for genital tuberculosis where the history or the appearance of the cavity raises it. Then the oestrogen support is reviewed, because an underdosed or poorly absorbed regimen is a common and entirely fixable reason for a lining that will not respond. Endometrial PRP comes after those, for a lining that still will not thicken - which is precisely the group in which the randomised trials were done, and the reason a result in that group means something." },
      { q: "Should tuberculosis be tested for?", a: "Where the history or the appearance of the cavity raises the possibility, yes. Genital tuberculosis remains a real cause of endometrial damage in this part of the country, and it changes the whole management plan - so it is worth excluding rather than assuming." },
      { q: "How many PRP treatments will I need?", a: "Often one or two within a cycle, guided by how the lining responds rather than by a fixed protocol. The thickness is remeasured at Lal Darwaja a few days after each instillation, so the second one is a decision rather than a routine." },
      { q: "At ₹4,000, is endometrial PRP cheap enough to simply try?", a: "That is exactly the trap. ₹4,000 per instillation at Lal Darwaja makes it one of the least expensive things offered in fertility treatment, and the low price is why it gets added to cycles without much thought - including for women whose lining was never the problem. We would look at the endometrial thickness recorded at your previous transfers before agreeing to it. If it was nine or ten millimetres, then ₹4,000 is ₹4,000 wasted and the real cause is still sitting there unaddressed." },
      { q: "If the lining never improves, what are the options?", a: "Where the endometrium has been extensively destroyed and will not respond, surrogacy is the remaining route to a biological child, and it is discussed openly rather than avoided. We would not keep repeating cycles into a cavity that cannot support implantation." },
    ],

    cta: {
      heading: "Book a thin endometrium assessment in Surat",
      subtitle: "Hysteroscopy to see the cavity directly, adhesions treated where present, and PRP considered only once the lining has had a fair chance.",
    },

    layout: {
      hero: "editorial", why: "band", areas: "band", centres: "feature", doctors: "grid",
      eligibility: "rail", process: "timeline", cost: "cards", siblings: "strip", whyBfi: "panel", videos: "tint",
      skin: 27,
      order: [
        "intro",
        "why",
        "cost",
        "doctors",
        "process",
        "eligibility",
        "centres",
        "whyBfi",
        "videos",
        "areas",
        "siblings",
        "blogs",
        "calculators",
        "proof",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}
