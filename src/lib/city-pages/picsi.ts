/* =====================================================================
 * PICSI city pages - Ahmedabad, Mumbai, Surat.
 * ---------------------------------------------------------------------
 * Cost sheet (18 Dec 2026): "15000 + IVF" at every centre. PICSI is a
 * refinement of sperm selection inside an ICSI cycle, never a standalone
 * treatment, so each page is explicit that the figure is additional.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const PICSI_BANDS = [{ label: "PICSI", price: "₹15,000" }];

export function picsiAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "picsi-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "PICSI",

    keywordTargets: [
      { term: "picsi treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "picsi cost in ahmedabad", volume: 0 },
      { term: "physiological icsi ahmedabad", volume: 0, note: "The full name, used by better-informed searchers." },
      { term: "sperm dna fragmentation treatment ahmedabad", volume: 0, note: "The clinical route into PICSI." },
    ],

    meta: {
      title: "PICSI Treatment in Ahmedabad | PICSI Cost | Bavishi",
      description:
        "PICSI in Ahmedabad - physiological sperm selection added to an ICSI cycle. ₹15,000 on top of IVF. Offered where DNA fragmentation or failed cycles justify it.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "PICSI - Physiological Sperm Selection in",
      h1Em: "Ahmedabad",
      lead:
        "Instead of selecting sperm by appearance alone, PICSI lets the sperm select themselves - by their ability to bind hyaluronan, the substance that surrounds a real egg.",
      badges: ["₹15,000 on top of IVF", "Paldi embryology laboratory", "For high DNA fragmentation", "Not sold as an upgrade"],
    },

    introHeading: "PICSI Treatment in Ahmedabad - What It Adds to ICSI",
    intro: [
      "In a standard ICSI cycle the embryologist picks each sperm by eye: how it moves, how it is shaped, how it behaves under high magnification. That judgement is good, but it is a judgement about the outside of a cell whose most important contents - its DNA - cannot be seen.",
      "PICSI, physiological ICSI, adds a biological test to that choice. The prepared sperm are placed on a dish coated with hyaluronan, the same molecule that surrounds an egg in the body. Mature sperm with intact DNA bind to it; immature sperm and those with fragmented DNA largely do not. The embryologist then injects the sperm that bound, so the selection is made by the sperm's own biology rather than by appearance. Related reading: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "We offer it where there is a reason - raised DNA fragmentation, poor fertilisation or poor embryo quality in a previous cycle, or unexplained recurrent loss - and not as a routine upgrade. At our **Ahmedabad** centres the charge is ₹15,000 in addition to the [IVF cycle](/treatments/ivf), and the selection itself is performed in the [Paldi](/locations/ahmedabad/paldi) embryology laboratory. Full detail sits on our [PICSI](/treatments/picsi) page. Addresses and timings for all our centres are on the [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "PICSI for Patients Across Ahmedabad",
      blurb: "Consultations at Paldi, Sindhu Bhavan Road or Nikol; the selection and injection happen in the Paldi laboratory.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why PICSI Here",
      cards: [
        { title: "Offered on evidence, not by default", body: "PICSI is worth its cost in specific situations. Where your reports do not point to a sperm DNA problem, we will tell you it is unlikely to change your result." },
        { title: "The decision is made with the sample in hand", body: "Whether enough sperm bind to make PICSI useful is something the laboratory sees on the day. We plan for it in advance and confirm it at the bench." },
        { title: "Part of an established ICSI programme", body: "PICSI is a refinement of a technique our embryologists perform daily, in a Class 1000 laboratory the institute has run since 1998." },
        { title: "The male side is investigated first", body: "High DNA fragmentation often has a cause - [varicocele](/treatments/varicocele), infection, heat, smoking, long abstinence. Treating that can improve the sample itself, which is better than selecting around it." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Fertility and Andrology Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "Your consultant decides whether PICSI belongs in the plan, working from the DNA fragmentation report and your previous cycle history.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "PICSI"),

    eligibility: {
      heading: "When PICSI Is Worth Adding",
      intro: "We suggest PICSI where the problem is likely to be sperm DNA rather than sperm numbers:",
      items: [
        "High [sperm DNA fragmentation](/treatments/male-infertility) index on a specialised test",
        "Poor fertilisation despite adequate counts in a previous ICSI cycle",
        "Repeatedly poor embryo quality with no female explanation",
        "Recurrent pregnancy loss where the male factor has not been excluded",
        "Repeated implantation failure after good-looking embryos were transferred",
        "A high proportion of immature sperm on the prepared sample",
      ],
    },

    process: {
      heading: "The PICSI Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "PICSI changes one hour of the ICSI day. Nothing else about your cycle moves.",
      steps: [
        { title: "Decision before the cycle", body: "The DNA fragmentation result and the history of previous cycles are reviewed, and PICSI is added to the plan in writing with its cost." },
        { title: "Sample preparation", body: "The semen sample is washed and concentrated on the morning of egg collection, exactly as for standard [ICSI](/treatments/icsi)." },
        { title: "Hyaluronan binding", body: "The prepared sperm are placed on a hyaluronan-coated dish. Mature, DNA-intact sperm bind; the rest do not." },
        { title: "Selection and injection", body: "The embryologist picks bound sperm and injects one into each mature egg on the micromanipulation rig." },
        { title: "Fertilisation and culture", body: "Fertilisation is checked the next morning and embryos are cultured onward as in any ICSI cycle." },
      ],
    },

    cost: {
      heading: "PICSI Cost in Ahmedabad",
      blurb: "An addition to the IVF cycle, not a replacement for it - so read this figure alongside the IVF charge.",
      bands: PICSI_BANDS,
      bandsNote:
        "₹15,000 in addition to the IVF cycle at Paldi, Sindhu Bhavan Road and Nikol. The IVF cycle itself is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and ICSI is already included in that. PICSI is the only extra line here.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The other selection techniques and investigations that come up in the same conversation.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "picsi"),
    },

    faqHeading: "PICSI in Ahmedabad - Common Questions",
    faqs: [
      { q: "How much does PICSI cost in Ahmedabad?", a: "₹15,000 on top of the IVF cycle at all three Ahmedabad centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 including medicines, and standard ICSI is already inside that figure - PICSI is the only addition." },
      { q: "What is the difference between ICSI and PICSI?", a: "The injection is identical. What differs is how the sperm is chosen. In ICSI the embryologist selects by movement and shape; in PICSI the sperm are first offered hyaluronan, and only those that bind - which correlates with maturity and intact DNA - are used. PICSI is therefore a selection step added to ICSI, not an alternative to it." },
      { q: "Will PICSI improve our chances?", a: "Where sperm DNA fragmentation is the limiting factor, there is reasonable evidence it improves embryo quality and reduces miscarriage. Where the sperm DNA is normal, the published data do not show a benefit, and we would rather you kept the ₹15,000. The DNA fragmentation test is what makes that decision for us." },
      { q: "Do we need a DNA fragmentation test first?", a: "It is the most useful single test for this decision, and we usually recommend it before committing to PICSI. The alternative basis is a clear history - failed fertilisation, repeatedly poor embryos or recurrent loss with no female cause - which can justify it on its own." },
      { q: "What if very few sperm bind to the dish?", a: "That is itself a finding, and it tells us the sample is largely immature or DNA-damaged. The embryologist will use the best of what binds and, if there is not enough, will proceed with the usual high-magnification selection. We tell you what happened rather than leave it on the invoice." },
      { q: "Can PICSI and IMSI be used together?", a: "They answer different questions - [IMSI](/treatments/imsi) looks at sperm structure at very high magnification, PICSI tests binding ability - and in selected cases both are used. Each carries its own charge, PICSI at ₹15,000 and IMSI at ₹10,000 on top of IVF, so we would only combine them where there is a clear reason." },
    ],

    cta: {
      heading: "Ask whether PICSI belongs in your cycle",
      subtitle: "Bring the semen analysis, any DNA fragmentation report and details of previous cycles.",
    },

    layout: {
      hero: "gradient", why: "cards", areas: "grouped", centres: "mapCards", doctors: "rows",
      eligibility: "split", process: "stepper", cost: "cards", siblings: "list",
      order: ["intro", "eligibility", "process", "centres", "cost", "why", "doctors", "areas", "siblings", "proof", "blogs", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function picsiMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "picsi-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "PICSI",

    keywordTargets: [
      { term: "picsi treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "picsi cost in mumbai", volume: 0 },
      { term: "sperm dna fragmentation test mumbai", volume: 0, note: "The investigation that leads here." },
      { term: "recurrent miscarriage male factor mumbai", volume: 0 },
    ],

    meta: {
      title: "PICSI in Mumbai | Physiological ICSI Cost | Bavishi",
      description:
        "PICSI in Mumbai - sperm selected by hyaluronan binding rather than appearance. ₹15,000 on top of IVF. Performed in our Ghatkopar embryology laboratory.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "PICSI Sperm Selection in",
      h1Em: "Mumbai",
      lead:
        "A biological test built into the ICSI step: sperm that can bind hyaluronan are the ones injected. Used where DNA fragmentation or a difficult cycle history makes appearance alone unreliable.",
      badges: ["₹15,000 above the IVF charge", "Ghatkopar laboratory", "Evidence-led, not routine", "5 centres for consultation"],
    },

    introHeading: "PICSI in Mumbai - When Choosing Sperm by Eye Is Not Enough",
    intro: [
      "A sperm that swims well and looks right can still carry fragmented DNA. That is the uncomfortable fact behind a particular pattern couples describe to us: eggs fertilise, embryos form, and then everything stalls - poor blastocyst development, failed transfers, or an early loss that keeps repeating. The female investigation comes back normal each time.",
      "PICSI addresses that specific pattern. Hyaluronan is the substance surrounding an egg in the body, and only mature sperm with largely intact DNA carry the receptor needed to bind it. By offering the prepared sample a hyaluronan-coated surface first, the laboratory lets the sperm demonstrate a property that cannot be judged visually, and injects only those that pass. We cover this in more depth here: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "In **Mumbai** the selection is performed at our [Ghatkopar](/locations/mumbai/ghatkopar) embryology laboratory, where all our micromanipulation is centralised; consultations and monitoring run at Ghatkopar, [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi). The charge is ₹15,000 above the [IVF cycle](/treatments/ivf). We recommend it on the strength of a DNA fragmentation result or a clear cycle history, and we will say plainly when neither supports it. See our [PICSI](/treatments/picsi) page for the full picture. Every Bavishi centre in the city is listed on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "PICSI Consultations Across Mumbai",
      blurb: "Monitoring near home at any of five centres; the hyaluronan selection and the injection are done at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why Mumbai Couples Add PICSI",
      cards: [
        { title: "It answers a question no scan can", body: "Repeated good embryos that do not implant, or losses with a normal female work-up, often point at sperm DNA. PICSI is a direct response to that, not a general upgrade." },
        { title: "One laboratory does every case", body: "Centralising micromanipulation at Ghatkopar means the embryologists performing hyaluronan selection do it regularly rather than occasionally." },
        { title: "Priced plainly and separately", body: "₹15,000 above the IVF charge, stated before the cycle. You will not find it appearing on an invoice you did not agree to." },
        { title: "We look for a treatable cause first", body: "Fragmentation is often driven by a [varicocele](/treatments/varicocele), an infection, heat exposure or smoking. Fixing the cause improves the sample for every future cycle; PICSI only works around it in this one." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "PICSI and Male Fertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "The consultant who holds your cycle history decides whether PICSI is justified, with the Ghatkopar embryology team advising on what the sample will support.",
    doctors: doctorsFor("mumbai", "Mumbai", "PICSI"),

    eligibility: {
      heading: "Who Should Consider PICSI",
      intro: "PICSI is for couples whose difficulty sits in sperm quality rather than sperm quantity:",
      items: [
        "A raised DNA fragmentation index",
        "Embryos that fertilise but consistently arrest before blastocyst",
        "Recurrent miscarriage with a normal female work-up",
        "Repeated implantation failure after good embryo transfers",
        "Previous ICSI with unexpectedly low fertilisation",
        "Older paternal age, where fragmentation rises",
      ],
    },

    process: {
      heading: "The PICSI Process at Bavishi Fertility Institute, Mumbai",
      blurb: "One additional laboratory step, inserted between sample preparation and injection.",
      steps: [
        { title: "Planned in advance", body: "PICSI is agreed before stimulation begins, with its cost set out, so nothing is decided under pressure on the morning of collection." },
        { title: "Standard preparation", body: "The sample is washed and concentrated as usual once the eggs are collected." },
        { title: "The binding step", body: "Prepared sperm meet a hyaluronan-coated dish. Those that bind are the mature, DNA-intact population." },
        { title: "Injection of bound sperm", body: "Each mature egg receives one selected, bound sperm, injected on the micromanipulator." },
        { title: "The cycle continues unchanged", body: "Fertilisation check the next morning, then culture, transfer or freezing exactly as planned." },
      ],
    },

    cost: {
      heading: "PICSI Cost in Mumbai",
      blurb: "Read this with the IVF figure, not instead of it.",
      bands: PICSI_BANDS,
      bandsNote:
        "₹15,000 in addition to the IVF cycle at all five Mumbai centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, with standard ICSI already included. PICSI is an addition to that, and the only one unless another technique is also indicated.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The other ways we address a difficult sperm sample, and the tests that guide the choice.",
      items: siblingsFor("mumbai", "Mumbai", "picsi"),
    },

    faqHeading: "PICSI in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "What does PICSI cost in Mumbai?", a: "₹15,000 above the IVF cycle, at Ghatkopar, Thane, Vile Parle, Borivali and Vashi. The IVF charge of ₹1,93,000 to ₹2,41,000 depending on age already includes standard ICSI, so PICSI is a single added line rather than part of a tier." },
      { q: "Is PICSI better than normal ICSI?", a: "Only where sperm DNA is the problem. PICSI does not inject more skilfully or produce better eggs; it changes which sperm is chosen. In couples with normal fragmentation and no adverse history, studies have not shown it to improve live birth, which is why we do not apply it routinely." },
      { q: "How do we know if we need it?", a: "A sperm DNA fragmentation test is the clearest guide. Failing that, a history of poor embryo development, failed fertilisation or recurrent loss with normal female investigations is a reasonable basis. We would rather test than guess, because the test is far cheaper than the technique." },
      { q: "Where is PICSI actually performed?", a: "At the Ghatkopar embryology laboratory. You can be monitored at whichever of our five Mumbai centres suits you, but all micromanipulation - ICSI, PICSI, IMSI, biopsy - is done at Ghatkopar by the same team." },
      { q: "Can PICSI fix a very low count?", a: "No. PICSI selects from what is there; it does not increase the number of usable sperm. For very low counts the relevant techniques are ICSI itself and, where no sperm appear in the ejaculate, surgical retrieval. PICSI is about quality, not quantity." },
      { q: "Does PICSI delay the cycle?", a: "No. It adds a laboratory step of under an hour on the day of egg collection. Your stimulation, collection, transfer and the timing of everything else are unchanged." },
    ],

    cta: {
      heading: "Discuss PICSI with our Mumbai team",
      subtitle: "Bring the semen analysis, the DNA fragmentation report if you have one, and any previous cycle summaries.",
    },

    layout: {
      hero: "centred", why: "splitList", areas: "chips", centres: "rows", doctors: "tiles",
      eligibility: "checklist", process: "timeline", cost: "panel", siblings: "cards",
      order: ["intro", "why", "centres", "eligibility", "cost", "doctors", "process", "areas", "siblings", "calculators", "blogs", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function picsiSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "picsi-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "PICSI",

    keywordTargets: [
      { term: "picsi treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "picsi cost in surat", volume: 0 },
      { term: "sperm dna fragmentation surat", volume: 0 },
      { term: "male infertility specialist in surat", volume: 0 },
    ],

    meta: {
      title: "PICSI in Surat | Physiological ICSI Cost | Bavishi",
      description:
        "PICSI at our Surat centre - sperm chosen by hyaluronan binding, not appearance. ₹15,000 on top of IVF, the same price as our Ahmedabad and Mumbai centres.",
    },

    hero: {
      eyebrow: "PICSI at Lal Darwaja",
      h1: "PICSI Sperm Selection in",
      h1Em: "Surat",
      lead:
        "Where the semen looks acceptable but the cycles keep failing, the problem is often DNA that no microscope can see. PICSI puts that judgement to a biological test instead.",
      badges: ["₹15,000 above IVF", "Same price as Ahmedabad", "Lal Darwaja centre", "Only where indicated"],
    },

    introHeading: "PICSI at Our Surat Centre",
    intro: [
      "Most couples hear about PICSI after a cycle that did not behave as expected. The count was reasonable, fertilisation happened, and then the embryos were disappointing - or a pregnancy started and did not continue. When the female investigations come back clear twice over, attention turns to what is inside the sperm rather than how it looks.",
      "PICSI uses hyaluronan, the substance that surrounds an egg naturally. Sperm that are mature and carry largely undamaged DNA can bind to it; immature and damaged sperm mostly cannot. The embryologist injects only the sperm that bound, so the selection reflects a property of the cell rather than an impression of it. If you want to read further: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "At Lal Darwaja the charge is ₹15,000 on top of the [IVF cycle](/treatments/ivf) - exactly what our Ahmedabad and Mumbai centres publish. We will recommend it where a DNA fragmentation report or a clear cycle history supports it, and we will tell you when it would be money spent for no likely gain. We explain it in full on our [PICSI](/treatments/picsi) page. You can see each centre, with maps, on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Consultation, work-up and the cycle itself run at Lal Darwaja, reachable from across the city and the districts around it.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "PICSI in Surat Without Travelling for It",
      cards: [
        { title: "The same ₹15,000 as Ahmedabad", body: "No local premium and no saving from travelling - only fares and days off work added to an identical charge." },
        { title: "The test comes before the technique", body: "We would rather order a DNA fragmentation test than add ₹15,000 to a cycle on a hunch. The test costs a fraction of the technique." },
        { title: "The cause is worth chasing", body: "In South Gujarat's industrial workforce, heat exposure and long shifts are real contributors to fragmentation, alongside [varicocele](/treatments/varicocele) and infection. Some of that is treatable." },
        { title: "Institute embryology protocol", body: "Lal Darwaja follows the institute's own micromanipulation protocols, under ART registration GJ/ST/ART/I.2/2024/28." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fertility and Male Infertility Doctors at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja consultants assess the male side properly before adding a selection technique, with the institute's embryology team advising on the sample.",
    doctors: doctorsFor("surat", "Surat", "PICSI"),

    eligibility: {
      heading: "When We Would Recommend PICSI",
      intro: "The indication is sperm DNA quality, which is a different question from count and motility:",
      items: [
        "A high DNA fragmentation index on testing",
        "Embryos that fertilise but stop developing well",
        "Recurrent miscarriage with the female work-up clear",
        "Previous ICSI cycles with unexpectedly poor results",
        "Occupational heat exposure or a long-standing varicocele alongside the above",
      ],
    },

    process: {
      heading: "The PICSI Process at Bavishi Fertility Institute, Surat",
      blurb: "An extra hour in the laboratory on the day of egg collection - nothing else about the cycle changes.",
      steps: [
        { title: "Testing and the decision", body: "DNA fragmentation and the previous cycle history are reviewed, and PICSI is agreed in writing with its cost before stimulation." },
        { title: "Sample washed and prepared", body: "On the morning of collection, the sample is processed in the andrology laboratory as it would be for any [ICSI](/treatments/icsi) cycle." },
        { title: "Hyaluronan binding", body: "The prepared sperm are offered a hyaluronan-coated dish; the mature, DNA-intact population binds." },
        { title: "Injection", body: "Bound sperm are selected and injected one per mature egg under the micromanipulator." },
        { title: "Onward as normal", body: "Fertilisation is confirmed the next morning, and culture and transfer follow the cycle plan." },
      ],
    },

    cost: {
      heading: "PICSI Cost in Surat",
      blurb: "The figure below is additional to the IVF cycle, and is the same at every Bavishi centre.",
      bands: PICSI_BANDS,
      bandsNote:
        "₹15,000 on top of the IVF cycle at Lal Darwaja. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 including medicines, with standard ICSI already inside it. Your written itemised estimate sets out both lines before the cycle begins.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What else we would consider for a difficult sperm sample, and the investigations behind the choice.",
      items: siblingsFor("surat", "Surat", "picsi"),
    },

    faqHeading: "PICSI in Surat - Common Questions",
    faqs: [
      { q: "What is the cost of PICSI in Surat?", a: "₹15,000 in addition to the IVF cycle at Lal Darwaja - the same figure our Ahmedabad and Mumbai centres publish. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and standard ICSI is already included in it." },
      { q: "Do we have to go to Ahmedabad for PICSI?", a: "No. The charge is identical, the protocol is the institute's own, and the decision rests on your reports rather than your city. Travelling for an IVF cycle means repeated trips timed to your scans, which adds real cost for no clinical gain." },
      { q: "How is PICSI different from ICSI?", a: "Only in how the sperm is chosen. ICSI selects by movement and appearance; PICSI first tests whether the sperm can bind hyaluronan, which reflects maturity and DNA integrity, and injects only those that can. The injection itself is the same procedure." },
      { q: "My husband works long shifts in a hot environment. Is that relevant?", a: "It can be. Sustained heat exposure is one of the recognised contributors to [sperm DNA fragmentation](/treatments/male-infertility), along with varicocele, infection, smoking and very long abstinence. Where a cause like that is found, addressing it can improve the sample itself - which helps every future cycle, not just this one." },
      { q: "Is a DNA fragmentation test necessary before PICSI?", a: "We strongly prefer it. The test is far cheaper than the technique and tells us whether the technique is likely to help. Without it we are relying on cycle history alone, which is sometimes enough but is weaker evidence." },
      { q: "Does PICSI improve the chance of a live birth?", a: "In couples with raised fragmentation, the evidence points to better embryo quality and a lower miscarriage rate. In couples with normal fragmentation, it has not been shown to help. We will give you the version that applies to your reports rather than the general claim." },
    ],

    cta: {
      heading: "Talk to us about PICSI at Lal Darwaja",
      subtitle: "Bring the semen analysis and any previous cycle reports. We will tell you whether the test, the technique, or neither is the right next step.",
    },

    layout: {
      hero: "split", why: "band", areas: "grouped", centres: "feature", doctors: "grid",
      eligibility: "split", process: "cards", cost: "table", siblings: "list",
      order: ["intro", "centres", "why", "eligibility", "process", "cost", "doctors", "areas", "siblings", "blogs", "proof", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
