/* =====================================================================
 * Surgical sperm retrieval city pages (PESA / TESA / TESE / micro-TESE).
 * Cost sheet (18 Dec 2026): PESA / TESA / TESE 25,000; micro-TESE 80,000,
 * identical at every centre.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const SSR_BANDS = [
  { label: "PESA / TESA / TESE", price: "₹25,000" },
  { label: "Micro-TESE", price: "₹80,000" },
];

export function ssrAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "surgical-sperm-retrieval-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Surgical Sperm Retrieval",

    keywordTargets: [
      { term: "tesa pesa treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "micro tese in ahmedabad", volume: 0 },
      { term: "sperm retrieval cost in ahmedabad", volume: 0 },
      { term: "azoospermia treatment ahmedabad", volume: 0, note: "The diagnosis that leads here." },
    ],

    meta: {
      title: "PESA, TESA & TESE in Ahmedabad | Sperm Retrieval Cost",
      description:
        "Surgical sperm retrieval in Ahmedabad - PESA, TESA and TESE ₹25,000, micro-TESE ₹80,000. For azoospermia, with ICSI in the same cycle.",
    },

    hero: {
      eyebrow: "Sperm Retrieval in Ahmedabad",
      h1: "PESA, TESA, TESE and Micro-TESE in",
      h1Em: "Ahmedabad",
      lead:
        "When no sperm appears in the semen, that is very often not the end of the matter. Sperm can frequently be recovered directly from the epididymis or the testis and used for ICSI the same day.",
      badges: ["PESA / TESA / TESE ₹25,000", "Micro-TESE ₹80,000", "Done with ICSI", "Paldi laboratory"],
    },

    introHeading: "Surgical Sperm Retrieval in Ahmedabad - PESA, TESA, TESE and Micro-TESE",
    intro: [
      "Azoospermia - no sperm in the ejaculate - affects around one in a hundred men, and the first thing worth saying is that it does not automatically mean no biological children. In a large proportion of cases sperm is still being produced, or is present in the epididymis, and simply cannot get out. Retrieving it surgically and injecting it directly into an egg is now routine work.",
      "Which procedure is right depends on why the sperm is absent. In obstructive azoospermia - a blockage, a previous vasectomy, absent vas deferens - sperm is usually present in good numbers just behind the obstruction, and PESA, a needle aspiration from the epididymis, or TESA, an aspiration from the testis, will recover it. In non-obstructive azoospermia, where production itself is impaired, the search is harder: TESE takes a small tissue sample, and micro-TESE uses an operating microscope to find the few seminiferous tubules still producing sperm. We cover this in more depth here: [TESE vs PESA vs Testicular Biopsy: Sperm Retrieval Compared](/blogs/tese-vs-pesa-vs-testicular-biopsy).",
      "At our **Ahmedabad** centres PESA, TESA and TESE are ₹25,000, and micro-TESE is ₹80,000. The retrieval is coordinated with your partner's egg collection so that whatever is recovered can be injected the same day, and surplus sperm can be frozen for later cycles at ₹3,000 per device. See our [surgical sperm retrieval](/treatments/surgical-sperm-retrieval) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Sperm Retrieval for Patients Across Ahmedabad",
      blurb: "Consultation at Paldi, Sindhu Bhavan Road or Nikol; the retrieval and the ICSI that follows are performed at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why This Work Needs an Experienced Unit",
      cards: [
        { title: "The diagnosis comes before the procedure", body: "Obstructive and non-obstructive [azoospermia](/treatments/azoospermia) need different operations and carry very different odds. Hormone profile, examination, volume and genetic testing settle that first." },
        { title: "Retrieval and ICSI are coordinated", body: "Recovered sperm is often few and barely motile. It has to reach a waiting egg quickly, which means the andrology and embryology teams working to one timetable." },
        { title: "Micro-TESE is a microscope operation", body: "Finding isolated productive tubules in a testis that is largely not producing is painstaking work and the single biggest determinant of success in non-obstructive cases." },
        { title: "Freezing what is spare", body: "Where enough sperm is recovered, freezing it at ₹3,000 per device means a second cycle may not need another operation." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Andrology and Male Infertility Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The retrieval, the embryology and your partner's cycle are planned by one team, because the timing between them is what makes the day work.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Surgical Sperm Retrieval"),

    eligibility: {
      heading: "Who Needs Surgical Sperm Retrieval",
      intro: "The indication is the absence of usable sperm in the ejaculate, from any cause:",
      items: [
        "Obstructive azoospermia - blockage, absent vas deferens, or previous surgery",
        "Previous vasectomy, where reversal is not being pursued",
        "Non-obstructive azoospermia, where production is impaired",
        "Failed ejaculation or retrograde ejaculation not correctable medically",
        "Extremely low counts where an ejaculated sample yields nothing usable",
        "Anejaculation following spinal injury or certain surgery",
      ],
    },

    process: {
      heading: "The Surgical Sperm Retrieval Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "A short day procedure, timed to your partner's egg collection.",
      steps: [
        { title: "Diagnosis first", body: "Repeat semen analysis, hormone profile, examination and, where indicated, karyotype and Y-chromosome microdeletion testing. These determine which procedure is appropriate." },
        { title: "Planning with the IVF cycle", body: "The retrieval is scheduled for the day of egg collection, so sperm and eggs meet without delay." },
        { title: "The retrieval", body: "PESA or TESA by needle aspiration under local anaesthesia or sedation; TESE as a small open biopsy; micro-TESE under an operating microscope, which takes longer." },
        { title: "Laboratory search and ICSI", body: "The sample is searched for usable sperm under the microscope, and each viable sperm found is injected into a mature egg." },
        { title: "Freezing and recovery", body: "Surplus sperm is vitrified for future cycles. Most men are home the same day, with a few days of restricted activity." },
      ],
    },

    cost: {
      heading: "Sperm Retrieval Cost in Ahmedabad",
      blurb: "The charge depends on which procedure your diagnosis calls for.",
      bands: SSR_BANDS,
      bandsNote:
        "PESA, TESA and TESE ₹25,000; micro-TESE ₹80,000 - the same at Paldi, Sindhu Bhavan Road and Nikol. These are separate from the IVF cycle, which is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines and ICSI included. Freezing recovered sperm is ₹3,000 per device.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What goes alongside a retrieval, before and after.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "surgical-sperm-retrieval"),
    },

    faqHeading: "Sperm Retrieval in Ahmedabad - Common Questions",
    faqs: [
      { q: "What does sperm retrieval cost in Ahmedabad?", a: "PESA, TESA and TESE are ₹25,000 and micro-TESE is ₹80,000 at all three Ahmedabad centres. These are in addition to the IVF cycle, which is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines and [ICSI](/treatments/icsi) included. Freezing any surplus sperm is ₹3,000 per device." },
      { q: "What is the difference between PESA, TESA, TESE and micro-TESE?", a: "PESA aspirates sperm from the epididymis with a fine needle and TESA from the testis - both are quick needle procedures suited to obstruction. TESE takes a small piece of testicular tissue. Micro-TESE uses an operating microscope to search the testis systematically for the few tubules still producing sperm, and is reserved for non-obstructive azoospermia where the simpler methods would usually fail." },
      { q: "What are the chances of finding sperm?", a: "In obstructive azoospermia, very high - the sperm is there and the problem is plumbing. In non-obstructive azoospermia it is considerably lower and depends on the cause, the hormone profile, testicular volume and genetic findings. We will give you a realistic figure for your own situation after the work-up rather than a general number." },
      { q: "Is the procedure painful?", a: "PESA and TESA are done under local anaesthesia or light sedation and most men describe soreness rather than pain afterwards. TESE and micro-TESE are more involved and are done under anaesthesia, with a few days of restricted activity. Nearly everyone goes home the same day." },
      { q: "Can the sperm be frozen for later?", a: "Yes, where enough is recovered - at ₹3,000 per device. It is worth doing: it may spare you a second operation if a further cycle is needed. In non-obstructive cases the yield is sometimes too small to freeze, and we will tell you on the day." },
      { q: "Do we need genetic testing first?", a: "In non-obstructive azoospermia, usually yes. A karyotype and Y-chromosome microdeletion testing can explain the cause, predict whether retrieval is likely to succeed, and identify findings that should be discussed before conceiving a son. Congenital absence of the vas deferens also warrants cystic fibrosis gene testing in both partners." },
    ],

    cta: {
      heading: "Get a proper azoospermia work-up first",
      subtitle: "The diagnosis decides which procedure is right - and whether it is likely to succeed.",
    },

    layout: {
      hero: "centred", why: "cards", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "checklist", process: "stepper", cost: "cards", siblings: "list",
      order: ["intro", "eligibility", "process", "cost", "centres", "why", "doctors", "areas", "siblings", "blogs", "proof", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function ssrMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "surgical-sperm-retrieval-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Surgical Sperm Retrieval",

    keywordTargets: [
      { term: "tesa pesa treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "micro tese in mumbai", volume: 0 },
      { term: "sperm retrieval cost mumbai", volume: 0 },
      { term: "vasectomy reversal alternative mumbai", volume: 0, note: "PESA with ICSI is the usual alternative." },
    ],

    meta: {
      title: "PESA, TESA & TESE in Mumbai | Sperm Retrieval Cost | Bavishi",
      description:
        "Surgical sperm retrieval in Mumbai - PESA, TESA and TESE ₹25,000, micro-TESE ₹80,000. Retrieval and ICSI coordinated at our Ghatkopar unit.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Surgical Sperm Retrieval in",
      h1Em: "Mumbai",
      lead:
        "A zero count on a semen report is not a verdict. In obstruction the sperm is usually there and simply blocked; even where production is impaired, micro-TESE finds sperm in a meaningful proportion of men.",
      badges: ["PESA / TESA / TESE ₹25,000", "Micro-TESE ₹80,000", "Ghatkopar operating unit", "Timed to egg collection"],
    },

    introHeading: "Sperm Retrieval in Mumbai - Which Procedure, and Why It Matters",
    intro: [
      "The single most important thing after a diagnosis of azoospermia is working out which kind it is, because the two kinds have almost nothing in common except the report. Obstructive azoospermia means sperm is being made normally and cannot get out - a blockage, a previous vasectomy, or congenitally absent vas deferens. Non-obstructive azoospermia means the testis is producing little or nothing.",
      "In obstruction, retrieval is straightforward and the yield is usually good: PESA takes sperm from the epididymis with a fine needle, TESA from the testis. Both are short procedures and the sperm recovered is generally plentiful enough to freeze. In non-obstruction the position is harder - TESE samples tissue, and micro-TESE uses an operating microscope to search the testis tubule by tubule for the small pockets where production continues. If you want to read further: [TESE vs PESA vs Testicular Biopsy: Sperm Retrieval Compared](/blogs/tese-vs-pesa-vs-testicular-biopsy).",
      "At our **Mumbai** centres PESA, TESA and TESE are ₹25,000 and micro-TESE is ₹80,000. All retrievals are performed at [Ghatkopar](/locations/mumbai/ghatkopar) and timed to your partner's egg collection, so sperm recovered in the morning is injected into eggs the same day. Where enough is found, freezing it at ₹3,000 per device can spare a second operation later. We explain it in full on our [surgical sperm retrieval](/treatments/surgical-sperm-retrieval) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Patients From Across Mumbai and Navi Mumbai",
      blurb: "Consultation and work-up at any of five centres; the retrieval and the ICSI are performed at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why the Unit Matters More Than the Technique",
      cards: [
        { title: "Diagnosis dictates the operation", body: "Doing a TESA where a micro-TESE was needed wastes a procedure and, worse, the cycle built around it. Hormone profile, examination and genetics come first." },
        { title: "One timetable for sperm and eggs", body: "Retrieved sperm is often scarce and poorly motile. Coordinating the operating list with the egg collection is the difference between usable and wasted." },
        { title: "Micro-TESE takes time and patience", body: "Systematically searching a non-productive testis under magnification is slow, and rushing it is the commonest reason sperm is not found when it was there." },
        { title: "Freezing changes the arithmetic", body: "A good yield frozen at ₹3,000 per device means a future cycle may need no operation at all." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Andrology and Male Infertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Andrology, embryology and your partner's clinical team plan the day together, because everything here depends on timing.",
    doctors: doctorsFor("mumbai", "Mumbai", "Surgical Sperm Retrieval"),

    eligibility: {
      heading: "When Retrieval Is the Right Route",
      intro: "Retrieval is indicated when no usable sperm can be obtained from the ejaculate:",
      items: [
        "Obstructive [azoospermia](/treatments/azoospermia) from any cause",
        "Previous vasectomy where reversal is not planned",
        "Congenital absence of the vas deferens",
        "Non-obstructive azoospermia after full endocrine and genetic work-up",
        "Retrograde or absent ejaculation not correctable medically",
        "Severe [oligospermia](/treatments/oligospermia) where the ejaculated sample yields nothing usable on the day",
      ],
    },

    process: {
      heading: "The Surgical Sperm Retrieval Process at Bavishi Fertility Institute, Mumbai",
      blurb: "A short procedure at Ghatkopar, scheduled alongside your partner's egg collection.",
      steps: [
        { title: "Work-up and classification", body: "Repeat semen analysis, FSH, testosterone, examination, scrotal ultrasound and, in non-obstructive cases, karyotype and Y-microdeletion testing." },
        { title: "Scheduling with the IVF cycle", body: "The retrieval list is set to the egg collection date so that nothing waits." },
        { title: "Retrieval", body: "PESA or TESA by needle under local anaesthesia or sedation; TESE as a small biopsy; micro-TESE under an operating microscope with anaesthesia." },
        { title: "Searching and injecting", body: "The embryology team searches the sample and injects each viable sperm found into a mature egg." },
        { title: "Freezing, then home", body: "Surplus sperm is frozen; most men are discharged the same day with a few days of restricted activity." },
      ],
    },

    cost: {
      heading: "Sperm Retrieval Cost in Mumbai",
      blurb: "Which figure applies depends on the diagnosis, not on preference.",
      bands: SSR_BANDS,
      bandsNote:
        "PESA, TESA and TESE ₹25,000; micro-TESE ₹80,000 at all five Mumbai centres. Separate from the IVF cycle of ₹1,93,000 to ₹2,41,000 by age, which includes medicines and ICSI. Freezing recovered sperm is ₹3,000 per device.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The investigations and treatments that sit either side of a retrieval.",
      items: siblingsFor("mumbai", "Mumbai", "surgical-sperm-retrieval"),
    },

    faqHeading: "Sperm Retrieval in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "How much does PESA, TESA or micro-TESE cost in Mumbai?", a: "PESA, TESA and TESE are ₹25,000 and micro-TESE is ₹80,000, the same at all five Mumbai centres. These are separate from the IVF cycle charge of ₹1,93,000 to ₹2,41,000 by age, which includes medicines and ICSI. Freezing recovered sperm costs ₹3,000 per device." },
      { q: "My husband had a vasectomy. Is retrieval better than a reversal?", a: "Both are reasonable and the answer depends on circumstances. A reversal can restore natural conception and avoid IVF altogether, but it is a bigger operation with a success rate that falls with the years since the vasectomy, and the female partner's age matters too. PESA with ICSI is quicker and more predictable. We will go through both rather than assume IVF." },
      { q: "Will sperm definitely be found?", a: "In obstructive azoospermia, almost always. In non-obstructive azoospermia, no - and we will not pretend otherwise. The chance depends on the cause, the FSH level, testicular volume and genetic findings, and micro-TESE in experienced hands gives the best chance of the available options. You will get a realistic estimate before the procedure." },
      { q: "What if nothing is found on the day?", a: "This is discussed in advance, because it changes what happens to your partner's eggs. The options are freezing the eggs unfertilised, or using donor sperm if that has been agreed and consented beforehand. We plan for it rather than face it unprepared on the day." },
      { q: "Is the procedure done at all five centres?", a: "Consultation and the work-up can be at Ghatkopar, Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi). The retrieval itself and the [ICSI](/treatments/icsi) that follows are performed at Ghatkopar, where the operating facilities and the embryology laboratory are." },
      { q: "How long is the recovery?", a: "PESA and TESA need a day or two of taking it easy. TESE and micro-TESE involve a small incision and a few days of restricted activity, with some scrotal swelling and discomfort. Nearly all men go home the same day." },
    ],

    cta: {
      heading: "Start with a proper azoospermia work-up",
      subtitle: "The classification decides the procedure, the odds and the price - so it comes first.",
    },

    layout: {
      hero: "split", why: "band", areas: "grouped", centres: "rows", doctors: "tiles",
      eligibility: "split", process: "timeline", cost: "table", siblings: "cards",
      order: ["intro", "why", "eligibility", "cost", "process", "centres", "doctors", "areas", "siblings", "calculators", "blogs", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function ssrSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "surgical-sperm-retrieval-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Surgical Sperm Retrieval",

    keywordTargets: [
      { term: "tesa pesa treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "micro tese surat", volume: 0 },
      { term: "azoospermia treatment in surat", volume: 0 },
      { term: "male infertility surgery surat", volume: 0 },
    ],

    meta: {
      title: "PESA, TESA & TESE in Surat | Sperm Retrieval Cost | Bavishi",
      description:
        "Surgical sperm retrieval at our Surat centre - PESA, TESA and TESE ₹25,000, micro-TESE ₹80,000, the same as our Ahmedabad and Mumbai centres.",
    },

    hero: {
      eyebrow: "Sperm Retrieval at Lal Darwaja",
      h1: "PESA, TESA and TESE in",
      h1Em: "Surat",
      lead:
        "A report reading nil sperm is frightening and, very often, not final. The work-up tells us whether the sperm is blocked or not being made - and that distinction decides everything that follows.",
      badges: ["PESA / TESA / TESE ₹25,000", "Micro-TESE ₹80,000", "Same price as Ahmedabad", "Work-up at Lal Darwaja"],
    },

    introHeading: "Surgical Sperm Retrieval for Couples in Surat",
    intro: [
      "Men usually arrive at this page the week they received a semen report saying no sperm were seen. The first thing worth knowing is that the report itself is only the beginning: azoospermia needs confirming on a second, properly centrifuged sample, and then classifying, because obstructive and non-obstructive azoospermia are effectively different conditions.",
      "If the cause is obstruction - a blockage, a previous vasectomy, absent vas deferens - sperm is being made normally and is waiting behind the obstruction. A needle aspiration from the epididymis (PESA) or the testis (TESA) usually recovers plenty, and the outlook is good. If production itself is impaired, the search is harder, and micro-TESE under an operating microscope is the procedure that gives the best chance of finding the pockets where sperm is still being made. Related reading: [TESE vs PESA vs Testicular Biopsy: Sperm Retrieval Compared](/blogs/tese-vs-pesa-vs-testicular-biopsy).",
      "The work-up - repeat analysis, hormone profile, examination, scrotal ultrasound and, where indicated, genetic testing - is done at Lal Darwaja. PESA, TESA and TESE are ₹25,000 and micro-TESE is ₹80,000, the same as our Ahmedabad and Mumbai centres, and the retrieval is coordinated with your partner's egg collection. Full detail sits on our [surgical sperm retrieval](/treatments/surgical-sperm-retrieval) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Consultation, work-up and the IVF cycle all run at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Why Begin the Work-Up in Surat",
      cards: [
        { title: "The classification is the important step", body: "Obstructive and non-obstructive [azoospermia](/treatments/azoospermia) need different operations and carry very different odds. That assessment can and should be done locally, before anyone travels anywhere." },
        { title: "Identical charges", body: "₹25,000 for PESA, TESA and TESE, ₹80,000 for micro-TESE - the same at Lal Darwaja, Paldi and Ghatkopar." },
        { title: "Genetics discussed properly", body: "Non-obstructive azoospermia warrants karyotype and Y-microdeletion testing, which affects both the odds and what you would want to know before conceiving a son." },
        { title: "Honest odds before you spend", body: "In non-obstructive cases, sperm is not always found. You will be given a realistic estimate and a plan for what happens if the day does not go well." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Male Infertility and Andrology Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja team runs the work-up and the cycle, with the institute's andrology and embryology seniors involved in complex retrievals.",
    doctors: doctorsFor("surat", "Surat", "Surgical Sperm Retrieval"),

    eligibility: {
      heading: "When Retrieval Is Indicated",
      intro: "Where no usable sperm can be obtained from the ejaculate, after proper confirmation:",
      items: [
        "Confirmed obstructive azoospermia",
        "Previous vasectomy, where reversal is not being pursued",
        "Congenital absence of the vas deferens",
        "Non-obstructive azoospermia after endocrine and genetic assessment",
        "Ejaculatory failure not correctable medically",
      ],
    },

    process: {
      heading: "The Surgical Sperm Retrieval Process at Bavishi Fertility Institute, Surat",
      blurb: "The assessment matters more than the operation, and it comes first.",
      steps: [
        { title: "Confirm the azoospermia", body: "A repeat sample, properly centrifuged and examined, before anything else is planned." },
        { title: "Classify it", body: "FSH, testosterone, examination, testicular volume, scrotal ultrasound, and karyotype with Y-microdeletion testing where production is in question." },
        { title: "Choose the procedure", body: "PESA or TESA for obstruction; TESE or micro-TESE where production is impaired. The diagnosis decides, not the price." },
        { title: "Retrieval with egg collection", body: "Timed to your partner's cycle so sperm recovered can be injected the same day." },
        { title: "Freeze what is spare", body: "Surplus sperm is frozen at ₹3,000 per device, which may avoid a second operation for a future cycle." },
      ],
    },

    cost: {
      heading: "Sperm Retrieval Cost in Surat",
      blurb: "The same figures as our other centres; which applies depends on the diagnosis.",
      bands: SSR_BANDS,
      bandsNote:
        "PESA, TESA and TESE ₹25,000; micro-TESE ₹80,000 at Lal Darwaja. Separate from the IVF cycle of ₹1,93,000 to ₹2,41,000 by age, which includes medicines and ICSI. Freezing recovered sperm is ₹3,000 per device.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What comes before and after a retrieval, depending on the diagnosis.",
      items: siblingsFor("surat", "Surat", "surgical-sperm-retrieval"),
    },

    faqHeading: "Sperm Retrieval in Surat - Common Questions",
    faqs: [
      { q: "What does sperm retrieval cost in Surat?", a: "PESA, TESA and TESE are ₹25,000 and micro-TESE ₹80,000 at Lal Darwaja - the same as our Ahmedabad and Mumbai centres. These are separate from the IVF cycle of ₹1,93,000 to ₹2,41,000 by age, which includes medicines and [ICSI](/treatments/icsi). Freezing recovered sperm is ₹3,000 per device." },
      { q: "The report says no sperm. Is that definitely azoospermia?", a: "Not until it is confirmed. A single report can be misleading if the sample was incomplete, the abstinence period was wrong, or the laboratory did not centrifuge and examine the pellet properly. We repeat it before building any plan around the result." },
      { q: "Do we have to go to Ahmedabad for micro-TESE?", a: "The work-up and the classification are done here, and that is the part that decides everything. For micro-TESE specifically - which needs an operating microscope and a surgeon who performs it regularly - we will tell you honestly where it is best done and why, rather than referring by default or keeping it locally out of pride." },
      { q: "Will they find sperm?", a: "In obstruction, almost certainly. In non-obstructive azoospermia, not always - the chance depends on the cause, FSH, testicular volume and genetic findings. You will get a realistic estimate for your own case, and we agree in advance what happens to your partner's eggs if nothing is found." },
      { q: "Is genetic testing really necessary?", a: "In non-obstructive azoospermia, yes. Karyotype and Y-chromosome microdeletion testing can identify the cause, predict the likely yield, and reveal findings that would be passed to a son conceived by ICSI. Where the vas deferens is absent, cystic fibrosis gene testing for both partners matters too." },
      { q: "How soon can this be done?", a: "The work-up takes a couple of weeks. The retrieval itself is then scheduled to your partner's egg collection, so the timing follows her cycle rather than ours." },
    ],

    cta: {
      heading: "Begin with the azoospermia work-up at Lal Darwaja",
      subtitle: "Confirm, classify, then decide. The order matters more than the speed.",
    },

    layout: {
      hero: "gradient", why: "splitList", areas: "chips", centres: "mapCards", doctors: "grid",
      eligibility: "checklist", process: "cards", cost: "panel", siblings: "list",
      order: ["intro", "process", "centres", "eligibility", "why", "cost", "areas", "doctors", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
