/* =====================================================================
 * Failed IVF review city pages - Ahmedabad, Mumbai, Surat.
 * ---------------------------------------------------------------------
 * Cost sheet (18 Dec 2026) for "IVF Failure", identical at every centre:
 *   Wife work-up            15,000 - 18,000
 *   Husband work-up          5,000 - 12,000
 *   Hysteroscopy            32,000 - 42,000
 *   plus endometrial infection screening (DICE + GeneXpert)
 * The sheet prints the hysteroscopy upper bound as "42 ,0000", which is a
 * typing slip for 42,000 given the range starts at 32,000. We publish the
 * sensible reading and have flagged it for the clinic to confirm.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const FAILURE_BANDS = [
  { label: "Work-up, female partner", price: "₹15,000 – ₹18,000" },
  { label: "Work-up, male partner", price: "₹5,000 – ₹12,000" },
  { label: "Hysteroscopy, if indicated", price: "₹32,000 – ₹42,000" },
];

export function failureAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "ivf-failure-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Failed IVF Review",

    keywordTargets: [
      { term: "failed ivf treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "ivf failure second opinion ahmedabad", volume: 0 },
      { term: "repeated implantation failure ahmedabad", volume: 0 },
      { term: "why did my ivf fail", volume: 0, note: "Informational intent; the page answers it directly." },
    ],

    meta: {
      title: "Failed IVF Review in Ahmedabad | Second Opinion | Bavishi",
      description:
        "A structured review after a failed IVF cycle in Ahmedabad. Work-up from ₹15,000-18,000 for the female partner, ₹5,000-12,000 for the male partner.",
    },

    hero: {
      eyebrow: "Failed IVF Review in Ahmedabad",
      h1: "After a Failed IVF Cycle in",
      h1Em: "Ahmedabad",
      lead:
        "The worst response to a failed cycle is to repeat it unchanged. A review asks what the last cycle actually showed - about the eggs, the embryos, the uterus and the sperm - before anybody books another one.",
      badges: ["Structured review", "Second opinions welcome", "Hysteroscopy if indicated", "Paldi · SBR · Nikol"],
    },

    introHeading: "Failed IVF Treatment in Ahmedabad - Finding Out What Went Wrong",
    intro: [
      "A failed cycle is not one event. It is a chain - stimulation, egg yield, fertilisation, embryo development, endometrium, transfer - and the cycle that failed left a record at each link. The purpose of a review is to read that record properly, because a cycle repeated without reading it tends to fail the same way.",
      "We ask for everything from the previous attempt: the stimulation protocol and doses, the scan record, how many eggs were collected and how many were mature, the fertilisation rate, the day-by-day embryology, the grade of what was transferred, the endometrial thickness on the day, and the transfer note itself. Where a cycle was done elsewhere, we ask for the embryology report rather than a summary letter - the detail is where the answers are. We cover this in more depth here: [Recurrent Implantation Failure: What It Means and What to Do Next](/blogs/recurrent-implantation-failure-what-to-do-next).",
      "Then we investigate what the record points to. The female work-up is ₹15,000 to ₹18,000, the male work-up ₹5,000 to ₹12,000, and a hysteroscopy, where the uterine cavity needs direct inspection, is ₹32,000 to ₹42,000. Endometrial infection screening by DICE and GeneXpert is included in the work-up where indicated - chronic endometritis is a genuinely common and treatable cause of repeated implantation failure that routine scans do not show. See our [failed IVF review](/treatments/ivf-failure) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Review Consultations Across Ahmedabad",
      blurb: "Bring your previous records to Paldi, Sindhu Bhavan Road or Nikol. Hysteroscopy and the laboratory work are done at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why Have the Review Done at Bavishi Fertility Institute",
      cards: [
        { title: "We read the embryology, not the summary", body: "The fertilisation rate, the day-3 cell numbers and the [blastocyst](/treatments/blastocyst-transfer) conversion tell you where the cycle broke. A discharge letter rarely does." },
        { title: "The uterus gets looked at properly", body: "A normal scan does not exclude a polyp, adhesions, a septum or chronic endometritis. Where the history points there, hysteroscopy is the test that settles it." },
        { title: "The male side is re-examined", body: "A semen analysis from eighteen months ago is not current information. DNA fragmentation, infection and [varicocele](/treatments/varicocele) are all worth re-checking after a failed cycle." },
        { title: "Second opinions on cycles done elsewhere", body: "You do not need to have been our patient. Bring the file from wherever the cycle was done and we will go through it honestly, including where we would have done the same thing." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Fertility Specialists for Failed IVF at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "A senior consultant reviews the previous cycle with the embryology team, so the clinical and laboratory sides are read together.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Failed IVF Review"),

    eligibility: {
      heading: "When a Formal Review Is Worth Doing",
      intro: "Not every failed cycle needs a full investigation. These situations do:",
      items: [
        "Two or more failed transfers of good-quality embryos",
        "Fertilisation failure or an unexpectedly low fertilisation rate",
        "Embryos that consistently arrest before blastocyst",
        "A poor egg yield that does not match your [ovarian reserve](/treatments/ovarian-reserve)",
        "Biochemical pregnancies or early losses after transfer",
        "A thin or unresponsive endometrium on previous cycles",
        "Any cycle you were not given a clear explanation for",
      ],
    },

    process: {
      heading: "The Failed IVF Review Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Records first, tests second, plan third - in that order, and usually across two or three visits.",
      steps: [
        { title: "Collect everything", body: "Previous stimulation charts, scan records, embryology reports, transfer notes and all prior test results. Originals or clear copies, not summaries." },
        { title: "Consultation and reading", body: "We go through the cycle link by link and identify where it is most likely to have broken, and what remains unknown." },
        { title: "Targeted investigation", body: "Female work-up, male work-up, and endometrial infection screening where indicated - tests chosen by the history rather than a standard panel." },
        { title: "Hysteroscopy where the cavity is in question", body: "Direct inspection of the uterine cavity, with treatment of polyps, adhesions or a septum in the same procedure where found." },
        { title: "A changed plan, in writing", body: "A different protocol, a different laboratory technique, a corrected uterine problem - or, sometimes, the honest advice that the previous plan was right and deserves another attempt." },
      ],
    },

    cost: {
      heading: "Failed IVF Review Cost in Ahmedabad",
      blurb: "The investigation costs below are for the review itself. Any further treatment is quoted separately once we know what is needed.",
      bands: FAILURE_BANDS,
      bandsNote:
        "Identical at Paldi, Sindhu Bhavan Road and Nikol. Endometrial infection screening - DICE and GeneXpert - is part of the work-up where indicated. Hysteroscopy is charged only if the cavity needs direct inspection. A further IVF cycle, if one is recommended, is quoted separately.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What a review often leads to, depending on what it finds.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "ivf-failure"),
    },

    faqHeading: "Failed IVF in Ahmedabad - Common Questions",
    faqs: [
      { q: "What does a failed IVF review cost in Ahmedabad?", a: "The female work-up is ₹15,000 to ₹18,000 and the male work-up ₹5,000 to ₹12,000, the same at all three centres. A hysteroscopy, where the uterine cavity needs direct inspection, is ₹32,000 to ₹42,000. Endometrial infection screening by DICE and GeneXpert forms part of the work-up where indicated. Any treatment that follows is quoted separately." },
      { q: "Can you review a cycle done at another clinic?", a: "Yes, and we are asked to often. Bring the full file - stimulation chart, scan record, embryology report, transfer note - rather than a summary. We will tell you plainly what we think went wrong, including when we think the previous team made reasonable decisions and were simply unlucky." },
      { q: "How many failed cycles before we investigate?", a: "Usually two failed transfers of good-quality embryos. But a single cycle with fertilisation failure, arrested embryos or an inexplicably poor egg yield deserves investigation immediately, because repeating it unchanged is very likely to repeat the result." },
      { q: "Is hysteroscopy always needed?", a: "No. It is indicated when the history or imaging suggests a cavity problem - repeated implantation failure, a suspected polyp or adhesions, a thin endometrium, or suspected chronic endometritis. We would not put every patient through it, and we say so before you budget for it." },
      { q: "What is DICE and GeneXpert screening?", a: "They are tests for endometrial infection, including chronic endometritis and genital tuberculosis. Both can cause repeated implantation failure while every scan looks normal, and both are treatable - which is precisely why they are worth looking for after failed transfers." },
      { q: "Will the next cycle definitely work?", a: "No one can promise that, and we will not. What a review changes is the odds: a corrected uterine problem, a different stimulation protocol, a different laboratory technique or a decision to use donor gametes all shift the position. Sometimes the honest conclusion is that nothing was done wrong, which is its own kind of answer." },
    ],

    cta: {
      heading: "Bring your previous cycle records to us",
      subtitle: "Stimulation chart, embryology report and transfer note. The more detail you bring, the more useful the review.",
    },

    layout: {
      hero: "split", why: "cards", areas: "chips", centres: "rows", doctors: "tiles",
      eligibility: "checklist", process: "timeline", cost: "cards", siblings: "cards",
      order: ["intro", "eligibility", "process", "cost", "why", "centres", "doctors", "areas", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function failureMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "ivf-failure-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Failed IVF Review",

    keywordTargets: [
      { term: "failed ivf treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "ivf second opinion mumbai", volume: 0 },
      { term: "repeated implantation failure mumbai", volume: 0 },
      { term: "ivf not working what next", volume: 0 },
    ],

    meta: {
      title: "Failed IVF Review in Mumbai | Second Opinion | Bavishi",
      description:
        "Structured review after failed IVF in Mumbai. Female work-up ₹15,000-18,000, male ₹5,000-12,000, hysteroscopy ₹32,000-42,000 where indicated.",
    },

    hero: {
      eyebrow: "Failed IVF Review in Mumbai",
      h1: "A Second Opinion After Failed IVF in",
      h1Em: "Mumbai",
      lead:
        "Bring the file from wherever the cycle was done. We read the embryology rather than the summary letter, and we will tell you honestly whether the plan should change or simply be repeated.",
      badges: ["Records reviewed in detail", "5 centres across MMR", "Hysteroscopy where indicated", "Cycles from any clinic"],
    },

    introHeading: "Failed IVF in Mumbai - Reading the Cycle Before Repeating It",
    intro: [
      "**Mumbai** has no shortage of IVF clinics, and one consequence is that couples arrive here having had two or three cycles at two or three different places, with a folder nobody has ever read end to end. That folder is usually the most valuable thing in the room, because the answer to why the cycles failed is generally in it.",
      "What we look for is where in the chain the cycle broke. A poor egg yield points at the stimulation protocol or at ovarian reserve. Good eggs with poor fertilisation points at the sperm or at the injection. Good fertilisation with arrested embryos points at egg or sperm quality rather than at the uterus. Good blastocysts that do not implant points at the endometrium - and at chronic endometritis, polyps or adhesions that a routine scan does not show. If you want to read further: [Understanding the reasons for IVF failure](/blogs/understanding-the-reasons-for-ivf-failure).",
      "The investigation that follows is targeted at what the record suggests. The female work-up is ₹15,000 to ₹18,000, the male work-up ₹5,000 to ₹12,000, and hysteroscopy, where the cavity needs direct inspection, ₹32,000 to ₹42,000. Endometrial infection screening by DICE and GeneXpert is part of the work-up where the history points that way. All five [Mumbai](/locations/mumbai) centres run the consultation; procedures are done at [Ghatkopar](/locations/mumbai/ghatkopar). We explain it in full on our [failed IVF review](/treatments/ivf-failure) page.",
    ],

    areasServed: {
      heading: "Review Consultations Across Mumbai and Navi Mumbai",
      blurb: "Bring your records to Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Hysteroscopy and laboratory work are at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "What a Proper Review Looks Like",
      cards: [
        { title: "Every record, not just the last one", body: "Where cycles were done at different clinics, the pattern across them is often more informative than any single cycle. We ask for all of it." },
        { title: "We will tell you if nothing was wrong", body: "Sometimes the protocol was right, the laboratory was fine, and the cycle was unlucky. Saying so is more useful than inventing a change to justify a consultation." },
        { title: "Endometrial causes are taken seriously", body: "Chronic endometritis and tubercular endometritis are under-investigated causes of repeated implantation failure in India, and both are treatable." },
        { title: "The male side gets re-tested", body: "An old semen analysis is not current information. DNA fragmentation, infection and [varicocele](/treatments/varicocele) are worth looking at again after failure." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Fertility Specialists for Failed IVF at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "A senior consultant reads the previous cycle alongside our embryology team, so the clinical and laboratory sides are interpreted together.",
    doctors: doctorsFor("mumbai", "Mumbai", "Failed IVF Review"),

    eligibility: {
      heading: "When to Ask for a Review",
      intro: "These are the patterns that warrant investigation rather than another attempt:",
      items: [
        "Two or more good embryos transferred without a pregnancy",
        "Fertilisation failure, or a fertilisation rate well below expectation",
        "Embryos that stop developing before [blastocyst](/treatments/blastocyst-transfer), cycle after cycle",
        "An egg yield that does not match your AMH and antral follicle count",
        "Repeated biochemical pregnancies or early losses",
        "A persistently thin endometrium",
        "Cycles at more than one clinic with the same unexplained result",
      ],
    },

    process: {
      heading: "The Failed IVF Review Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Two or three visits, in a deliberate order - records, then tests, then a plan.",
      steps: [
        { title: "Assemble the file", body: "Stimulation charts, scan records, embryology reports, transfer notes and all investigations, from every clinic involved." },
        { title: "Detailed consultation", body: "We work through the cycles link by link, name the most likely point of failure, and state what remains genuinely unknown." },
        { title: "Targeted tests", body: "Female and male work-ups, with endometrial infection screening where the history points to it. Tests are chosen, not bundled." },
        { title: "Hysteroscopy if the cavity is in doubt", body: "Direct inspection at Ghatkopar, with polyps, adhesions or a septum treated during the same procedure." },
        { title: "A revised plan", body: "A different protocol, a laboratory technique that addresses what we found, a corrected uterine problem - or a frank discussion about donor gametes where that is the realistic route." },
      ],
    },

    cost: {
      heading: "Failed IVF Review Cost in Mumbai",
      blurb: "Investigation charges at all five Mumbai centres. Treatment arising from the review is quoted separately.",
      bands: FAILURE_BANDS,
      bandsNote:
        "The same figures at Ghatkopar, Thane, Vile Parle, Borivali and Vashi. Endometrial infection screening by DICE and GeneXpert is included in the work-up where indicated. Hysteroscopy is charged only when the cavity needs direct inspection. A further IVF cycle, if recommended, is ₹1,93,000 to ₹2,41,000 by age, with medicines and ICSI included.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "Where a review most often leads.",
      items: siblingsFor("mumbai", "Mumbai", "ivf-failure"),
    },

    faqHeading: "Failed IVF in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "How much does a failed IVF review cost in Mumbai?", a: "₹15,000 to ₹18,000 for the female work-up and ₹5,000 to ₹12,000 for the male work-up, the same at all five centres. Hysteroscopy, where indicated, is ₹32,000 to ₹42,000. Endometrial infection screening is part of the work-up where the history supports it, and any treatment that follows is quoted separately." },
      { q: "We had cycles at two different Mumbai clinics. Can you review both?", a: "Yes, and we would want both. The pattern across cycles - whether the egg yield, the fertilisation or the implantation was the consistent weak point - is often more revealing than any single attempt. Bring the complete file from each, including embryology reports." },
      { q: "Could the problem be my uterus even though scans are normal?", a: "It can. Chronic endometritis, small polyps, intrauterine adhesions and a subseptate uterus can all be missed on routine ultrasound and are visible on hysteroscopy. Chronic endometritis in particular is both common and treatable, and it is one of the first things we look for after repeated implantation failure with good embryos." },
      { q: "Should we move straight to donor eggs?", a: "Not without reason. Donor gametes are the right answer in some situations - very low reserve, repeated poor egg quality, advanced age - and the wrong answer in many others. We would rather identify what failed first, because moving to donor eggs will not help if the problem is a uterine one." },
      { q: "How long does the review take?", a: "Generally two to three weeks: the consultation, then the investigations, then a planning visit once the results are in. If a hysteroscopy is needed it is scheduled around your cycle, which can add a few weeks." },
      { q: "Do we have to be your existing patients?", a: "No. A large part of this work is second opinions on cycles done elsewhere, and we approach them the same way - read the file, say what we think, and tell you honestly when the previous team's decisions were sound." },
    ],

    cta: {
      heading: "Book a failed IVF review in Mumbai",
      subtitle: "Bring every record you have. The detail in the embryology report is usually where the answer sits.",
    },

    layout: {
      hero: "centred", why: "band", areas: "grouped", centres: "feature", doctors: "grid",
      eligibility: "split", process: "stepper", cost: "table", siblings: "list",
      order: ["intro", "why", "eligibility", "centres", "process", "cost", "areas", "doctors", "siblings", "calculators", "proof", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function failureSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "ivf-failure-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Failed IVF Review",

    keywordTargets: [
      { term: "failed ivf treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "ivf second opinion surat", volume: 0 },
      { term: "repeated ivf failure surat", volume: 0 },
      { term: "best infertility doctor in surat", volume: 50, note: "Carried over from the verified Surat IVF research." },
    ],

    meta: {
      title: "Failed IVF Review in Surat | Second Opinion | Bavishi",
      description:
        "Review after a failed IVF cycle at our Surat centre. Female work-up ₹15,000-18,000, male ₹5,000-12,000, hysteroscopy ₹32,000-42,000 if indicated.",
    },

    hero: {
      eyebrow: "Failed IVF Review at Lal Darwaja",
      h1: "After a Failed IVF Cycle in",
      h1Em: "Surat",
      lead:
        "Whether the cycle was done here, in Ahmedabad or anywhere else, bring the file. Reading it properly costs far less than repeating a cycle that was always going to fail the same way.",
      badges: ["Records read in full", "Second opinions welcome", "Hysteroscopy at Lal Darwaja", "No travel needed"],
    },

    introHeading: "Failed IVF Review at Our Surat Centre",
    intro: [
      "A great many **Surat** couples have had their IVF cycle somewhere else - Ahmedabad, Mumbai, or a clinic that visits for a few days a month - and come home afterwards with a folder and no explanation. When the cycle fails, the clinic that ran it is three hours away and the conversation never properly happens.",
      "That conversation is what this is. We ask for the whole record: the stimulation protocol and doses, the scan chart, how many eggs were collected and how many were mature, the fertilisation rate, the day-by-day embryology, the grade of what was transferred, the endometrial thickness and the transfer note. From that it is usually possible to say where the chain broke, and what remains genuinely unknown. Related reading: [IVF failure doesn’t mean the end: What can you do next?](/blogs/ivf-failure-doesnt-mean-the-end-what-can-you-do-next).",
      "The investigation that follows is targeted. The female work-up is ₹15,000 to ₹18,000, the male work-up ₹5,000 to ₹12,000, and hysteroscopy - where the uterine cavity needs direct inspection - ₹32,000 to ₹42,000. Endometrial infection screening by DICE and GeneXpert is part of the work-up where the history points there. All of it runs at Lal Darwaja, at the same prices as our Ahmedabad and Mumbai centres. Couples looking for the **best infertility doctor in Surat** after a failed cycle usually want the old records read properly first, before anything new is recommended. Full detail sits on our [failed IVF review](/treatments/ivf-failure) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "The consultation, the work-up and any hysteroscopy all take place at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Why Have the Review in Surat",
      cards: [
        { title: "The conversation actually happens", body: "A review needs time and your records in front of someone who will read them. That is easier to arrange locally than from a clinic in another city." },
        { title: "Same charges as our other centres", body: "₹15,000 to ₹18,000, ₹5,000 to ₹12,000 and ₹32,000 to ₹42,000 - identical at Lal Darwaja, Paldi and Ghatkopar." },
        { title: "We will say if the last team did well", body: "A second opinion that always finds fault is not a second opinion. Sometimes the protocol was right and the cycle was unlucky, and that is worth hearing." },
        { title: "Treatable uterine causes are looked for", body: "Chronic endometritis and tubercular endometritis are common in this region and invisible on routine scans. Both respond to treatment." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fertility Specialists for Failed IVF at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja consultants read the previous cycle in detail, with the institute's senior team available for difficult cases.",
    doctors: doctorsFor("surat", "Surat", "Failed IVF Review"),

    eligibility: {
      heading: "When a Review Is the Right Next Step",
      intro: "Rather than booking another cycle, investigate if any of these apply:",
      items: [
        "Two or more good-quality embryos transferred with no pregnancy",
        "Fertilisation failure or an unexpectedly low fertilisation rate",
        "Embryos repeatedly arresting before [blastocyst](/treatments/blastocyst-transfer)",
        "An egg yield that does not match your reserve",
        "Early losses or biochemical pregnancies after transfer",
        "A thin endometrium on previous cycles",
        "No clear explanation from the clinic that ran the cycle",
      ],
    },

    process: {
      heading: "The Failed IVF Review Process at Bavishi Fertility Institute, Surat",
      blurb: "Records, then targeted tests, then a plan - usually across two or three visits to Lal Darwaja.",
      steps: [
        { title: "Bring everything", body: "Stimulation chart, scan record, embryology report, transfer note and all previous investigations, from whichever clinic ran the cycle." },
        { title: "Read it together", body: "We go through the cycle link by link and identify the most likely point of failure, and what is still unknown." },
        { title: "Test what the record points to", body: "Female and male work-ups, with endometrial infection screening where the picture suggests it." },
        { title: "Hysteroscopy if indicated", body: "Direct inspection of the cavity, treating polyps, adhesions or a septum in the same sitting where they are found." },
        { title: "A written plan", body: "What changes next time and why - or an honest statement that nothing should change, which is sometimes the correct answer." },
      ],
    },

    cost: {
      heading: "Failed IVF Review Cost in Surat",
      blurb: "The investigation charges, the same as at our other centres. Treatment arising from the findings is quoted separately.",
      bands: FAILURE_BANDS,
      bandsNote:
        "Identical to Ahmedabad and Mumbai. Endometrial infection screening by DICE and GeneXpert forms part of the work-up where indicated, and hysteroscopy is charged only where the cavity needs inspecting. A further IVF cycle, if recommended, is ₹1,93,000 to ₹2,41,000 by age with medicines and ICSI included.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The routes a review most often opens up.",
      items: siblingsFor("surat", "Surat", "ivf-failure"),
    },

    faqHeading: "Failed IVF in Surat - Common Questions",
    faqs: [
      { q: "What does the review cost in Surat?", a: "₹15,000 to ₹18,000 for the female work-up and ₹5,000 to ₹12,000 for the male work-up at Lal Darwaja - the same as our Ahmedabad and Mumbai centres. A hysteroscopy, if the cavity needs direct inspection, is ₹32,000 to ₹42,000. Endometrial infection screening is part of the work-up where indicated." },
      { q: "Our cycle was done in Ahmedabad. Can you review it here?", a: "Yes. Bring the full file - stimulation chart, embryology report and transfer note rather than a discharge summary. Reviewing it in Surat saves you three more trips at exactly the point when you are least inclined to make them." },
      { q: "How soon after a failed cycle should we come?", a: "There is no need to wait months. The records are complete as soon as the cycle ends, and most investigations can be done in the following cycle. If a hysteroscopy is needed it is timed to your cycle, which may add a few weeks." },
      { q: "What if the previous clinic will not give us the embryology report?", a: "You are entitled to your records. If you are having difficulty, ask specifically for the embryology report and the stimulation chart in writing. We can tell you which documents matter most so the request is precise." },
      { q: "Does a failed cycle mean IVF will never work for us?", a: "No. A single failed cycle is common and often means very little on its own. It becomes meaningful when the same thing happens twice, or when something specific went wrong - fertilisation failure, arrested embryos, an unexplained poor yield. That is what the review is for." },
      { q: "Will you just recommend another cycle?", a: "Not unless the review supports it. The point is to change something first - the protocol, a laboratory technique, a uterine problem that needs treating - or to establish that nothing needs changing. Repeating an identical cycle without reading the last one is how couples spend a great deal of money slowly." },
    ],

    cta: {
      heading: "Bring your records to Lal Darwaja",
      subtitle: "Whichever clinic ran the cycle. The embryology report is the document that matters most.",
    },

    layout: {
      hero: "gradient", why: "splitList", areas: "chips", centres: "mapCards", doctors: "rows",
      eligibility: "checklist", process: "cards", cost: "panel", siblings: "cards",
      order: ["intro", "centres", "eligibility", "process", "why", "cost", "doctors", "areas", "siblings", "blogs", "calculators", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
