/* =====================================================================
 * Blastocyst transfer city pages - Ahmedabad, Mumbai, Surat.
 * Cost sheet (18 Dec 2026): "20,000 - 30,000 + IVF" at every centre.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const BLASTO_BANDS = [{ label: "Blastocyst culture & transfer", price: "₹20,000 – ₹30,000" }];

export function blastoAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "blastocyst-transfer-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Blastocyst Transfer",

    keywordTargets: [
      { term: "blastocyst transfer in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "blastocyst transfer cost in ahmedabad", volume: 0 },
      { term: "day 5 embryo transfer ahmedabad", volume: 0, note: "The phrase most patients actually use." },
      { term: "ivf success rate blastocyst ahmedabad", volume: 0 },
    ],

    meta: {
      title: "Blastocyst Transfer in Ahmedabad | Day 5 Transfer Cost",
      description:
        "Blastocyst transfer in Ahmedabad - embryos grown to day 5 before transfer. ₹20,000-30,000 on top of IVF at Paldi, Sindhu Bhavan Road and Nikol.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Blastocyst (Day 5) Transfer in",
      h1Em: "Ahmedabad",
      lead:
        "Growing embryos two days longer lets the laboratory see which ones keep developing - but it only helps if enough embryos survive the extra days, and that is a judgement, not a default.",
      badges: ["₹20,000-30,000 above IVF", "Day 5 culture", "Class 1000 laboratory", "Single-embryo transfer"],
    },

    introHeading: "Blastocyst Transfer in Ahmedabad - Why Day 5 Instead of Day 3",
    intro: [
      "A day-3 embryo has around eight cells and, honestly, looks much like its neighbours. A blastocyst - day 5 or 6 - has differentiated into an inner cell mass that becomes the baby and a trophectoderm that becomes the placenta, with a fluid cavity between them. Two more days of culture is two more days of information, and the embryos that stall in between were never going to implant.",
      "That self-selection is the real argument for blastocyst transfer. It allows a single embryo to be transferred with confidence, which is how a twin pregnancy - the commonest serious complication of IVF - is avoided. It also matches the natural timing: an embryo conceived in the body reaches the uterus at about day 5, not day 3. If you want to read further: [Who should consider a blastocyst transfer in IVF?](/blogs/who-should-consider-a-blastocyst-transfer-in-ivf).",
      "The argument against is equally plain and we make it where it applies. If you have three embryos, culturing them to day 5 may leave you with one, or none, and transferring on day 3 would have given you a chance. At our **Ahmedabad** centres blastocyst culture and transfer is ₹20,000 to ₹30,000 on top of the [IVF cycle](/treatments/ivf), and the decision is made on day 3 with your actual embryo numbers in front of us. We explain it in full on our [Blastocyst Transfer](/treatments/blastocyst-transfer) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Blastocyst Transfer Across Ahmedabad",
      blurb: "Monitoring at Paldi, Sindhu Bhavan Road or Nikol; extended culture takes place in the Paldi embryology laboratory.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why Choose Bavishi Fertility Institute for Blastocyst Culture",
      cards: [
        { title: "Extended culture is a laboratory test", body: "Embryos only survive to day 5 in stable conditions - air quality, temperature, pH, media. A laboratory that cannot hold those conditions loses embryos it should not. Ours runs to Class 1000." },
        { title: "The decision waits for the data", body: "We do not promise day 5 before we know how many embryos you have and how they are developing. The call is made on day 3." },
        { title: "It enables single-embryo transfer", body: "The point of better selection is transferring one embryo instead of two. Twin pregnancies carry real risk for mother and babies, and avoiding them is a clinical goal, not a limitation." },
        { title: "Honest about who it suits", body: "With few embryos, extended culture can leave you with nothing to transfer. Where that is the risk, we will say so and recommend day 3." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "IVF Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "Your consultant and the Paldi embryology team review embryo development together on day 3 before committing to extended culture.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Blastocyst Transfer"),

    eligibility: {
      heading: "When Blastocyst Transfer Is the Right Plan",
      intro: "Extended culture suits cycles with enough embryos to select between:",
      items: [
        "A good number of fertilised eggs developing well on day 3",
        "Previous failed transfers of day-3 embryos",
        "A wish to transfer a single embryo and avoid twins",
        "Cycles where embryos will be biopsied for [PGT](/treatments/pgt), which requires blastocyst stage",
        "Planned freeze-all cycles, where vitrification at blastocyst works well",
        "Younger patients with good embryo cohorts",
      ],
    },

    process: {
      heading: "The Blastocyst Transfer Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The extra two days happen entirely in the laboratory; nothing changes for you except the transfer date.",
      steps: [
        { title: "Fertilisation check, day 1", body: "The morning after collection, the embryologist confirms how many eggs fertilised normally." },
        { title: "Day 3 assessment and decision", body: "Cell number and quality are reviewed. With enough good embryos, culture continues; with few, we transfer now rather than risk having none." },
        { title: "Day 4 - the quiet day", body: "The embryo compacts into a morula. Little is visible from outside, and this is when weaker embryos usually stop." },
        { title: "Day 5 or 6 - blastocyst", body: "The embryo forms its cavity and the two cell lines separate. It is graded on expansion, inner cell mass and trophectoderm." },
        { title: "Transfer or vitrification", body: "One blastocyst is transferred; surviving surplus blastocysts are vitrified for a later cycle." },
      ],
    },

    cost: {
      heading: "Blastocyst Transfer Cost in Ahmedabad",
      blurb: "Charged on top of the IVF cycle, as a range rather than a single figure because the culture requirement varies.",
      bands: BLASTO_BANDS,
      bandsNote:
        "₹20,000 to ₹30,000 in addition to the IVF cycle at all three Ahmedabad centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, ICSI included. Vitrification of surplus blastocysts is charged separately at ₹17,000 per device for six months.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What usually sits alongside a decision about day-5 transfer.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "blastocyst-transfer"),
    },

    faqHeading: "Blastocyst Transfer in Ahmedabad - Common Questions",
    faqs: [
      { q: "How much does blastocyst transfer cost in Ahmedabad?", a: "₹20,000 to ₹30,000 on top of the IVF cycle at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol). The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines and [ICSI](/treatments/icsi) included. Freezing any surplus blastocysts is ₹17,000 per device for six months." },
      { q: "Is day 5 always better than day 3?", a: "No. It is better when you have enough embryos for selection to mean something. With two or three embryos, extended culture can leave you with nothing to transfer, and a day-3 transfer would have given you a chance. We decide on day 3 with your real numbers rather than promising day 5 in advance." },
      { q: "What proportion of embryos reach blastocyst?", a: "Typically a minority - it varies with egg quality and age, and we will give you a realistic expectation for your situation rather than an average. Embryos that stop between day 3 and day 5 would almost certainly not have implanted, so this is selection rather than loss, but it is still upsetting to watch and we prepare couples for it." },
      { q: "Does blastocyst transfer improve success rates?", a: "Per transfer, yes, because a better-selected embryo is being transferred. Per cycle started the advantage is smaller, since some cycles end with no blastocyst to transfer. That distinction is often blurred in advertising and we would rather state it." },
      { q: "Can we transfer two blastocysts?", a: "We strongly advise against it. The reason for growing to blastocyst is that a single well-selected embryo gives a good chance without the risks a twin pregnancy carries - prematurity, low birth weight, and higher maternal complications. If two were needed, blastocyst selection was not doing its job." },
      { q: "Is blastocyst needed for PGT?", a: "Yes. Genetic testing requires a trophectoderm biopsy, which can only be taken at blastocyst stage. So any PGT cycle includes extended culture by definition, and the PGT charge of ₹90,000 or ₹1,30,000 sits on top of this one." },
    ],

    cta: {
      heading: "Discuss whether day 5 is right for your cycle",
      subtitle: "The honest answer depends on how many embryos you have - which is why we decide on day 3.",
    },

    layout: {
      hero: "centred", why: "splitList", areas: "chips", centres: "mapCards", doctors: "tiles",
      eligibility: "checklist", process: "timeline", cost: "panel", siblings: "cards",
      order: ["intro", "process", "eligibility", "why", "cost", "centres", "doctors", "areas", "siblings", "calculators", "proof", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function blastoMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "blastocyst-transfer-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Blastocyst Transfer",

    keywordTargets: [
      { term: "blastocyst transfer in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "blastocyst transfer cost mumbai", volume: 0 },
      { term: "day 5 embryo transfer mumbai", volume: 0 },
      { term: "single embryo transfer mumbai", volume: 0, note: "The clinical goal blastocyst culture serves." },
    ],

    meta: {
      title: "Blastocyst Transfer in Mumbai | Day 5 Transfer Cost | Bavishi",
      description:
        "Blastocyst transfer in Mumbai - day 5 embryo culture and single-embryo transfer. ₹20,000-30,000 above the IVF charge. Laboratory at Ghatkopar.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Day 5 Blastocyst Transfer in",
      h1Em: "Mumbai",
      lead:
        "Two extra days in the incubator separate the embryos that keep developing from those that stop - which is what makes transferring one embryo, rather than two, a safe decision.",
      badges: ["₹20,000-30,000 above IVF", "Ghatkopar embryology lab", "One embryo, not two", "Decision made on day 3"],
    },

    introHeading: "Blastocyst Transfer in Mumbai - Selection, and Avoiding Twins",
    intro: [
      "For years the way to improve IVF odds was to transfer more embryos. It worked, and it produced a generation of twin pregnancies with all that they carry - prematurity, low birth weight, neonatal intensive care, higher maternal risk. Blastocyst culture is the main reason that trade-off is no longer necessary.",
      "By day 5 an embryo has either formed a blastocyst - a fluid cavity, an inner cell mass, an outer trophectoderm - or it has stopped. The ones that stop between day 3 and day 5 would not have implanted. So what looks like losing embryos is largely the laboratory revealing information you would otherwise have learnt two weeks later, through a negative test. Related reading: [The journey to blastocyst stage and Implantation: Understanding your chances and How Bavishi Fertility Institutes can help?](/blogs/the-journey-to-blastocyst-stage-and-implantation-understanding-your-chances-and-how-bavishi-fertility-institutes-can-help).",
      "In **Mumbai** all embryo culture happens at our [Ghatkopar](/locations/mumbai/ghatkopar) laboratory, with monitoring at whichever of the five centres you use. Blastocyst culture and transfer is ₹20,000 to ₹30,000 on top of the [IVF cycle](/treatments/ivf). The decision is taken on day 3, when we know how many embryos you actually have - we will not promise day 5 before that. Full detail sits on our [Blastocyst Transfer](/treatments/blastocyst-transfer) page. Addresses and timings for all our centres are on the [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Patients From Across Mumbai and Navi Mumbai",
      blurb: "Scans and reviews near home; embryo culture, grading and transfer happen at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why Our Laboratory Matters Here",
      cards: [
        { title: "Day 5 exposes a weak laboratory", body: "Embryos that would have been transferred on day 3 and never questioned simply die in poor culture conditions. Extended culture is as much a test of the unit as of the embryo." },
        { title: "Single-embryo transfer is the point", body: "We use blastocyst selection to put back one embryo. Twin pregnancies are the most common serious complication of IVF and we treat avoiding them as a clinical objective." },
        { title: "Vitrification that actually works", body: "Surplus blastocysts are only worth having if they survive the thaw. Our vitrification is the institute's own protocol, used across all centres." },
        { title: "We will advise day 3 where appropriate", body: "Few embryos, or a cohort already struggling on day 3, means extended culture may leave you with nothing. In that case we transfer earlier and say why." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "IVF Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Your consultant reviews the day-3 embryology report with the laboratory before the extended-culture decision is made.",
    doctors: doctorsFor("mumbai", "Mumbai", "Blastocyst Transfer"),

    eligibility: {
      heading: "Is Day 5 Right for You?",
      intro: "Extended culture rewards cycles with a reasonable cohort of embryos and penalises those without:",
      items: [
        "Several good-quality embryos still developing on day 3",
        "A previous unsuccessful day-3 transfer",
        "A clear wish to avoid a twin pregnancy",
        "Any cycle involving [PGT](/treatments/pgt), where blastocyst biopsy is required",
        "Freeze-all plans, including where OHSS risk means no fresh transfer",
        "Younger patients whose embryos typically tolerate extended culture",
      ],
    },

    process: {
      heading: "The Blastocyst Transfer Process at Bavishi Fertility Institute, Mumbai",
      blurb: "You will hear from the laboratory on day 1, day 3 and day 5 - those are the decision points.",
      steps: [
        { title: "Day 1 - fertilisation", body: "The number of normally fertilised eggs is confirmed the morning after collection." },
        { title: "Day 3 - the decision point", body: "Embryo numbers and quality are reviewed. We either continue to day 5 or transfer now, and we tell you which and why." },
        { title: "Day 4 - compaction", body: "The embryo compacts into a morula. Outwardly uninformative, and the stage at which weaker embryos usually arrest." },
        { title: "Day 5 or 6 - blastocyst grading", body: "Expansion, inner cell mass and trophectoderm are graded, and the best blastocyst is identified." },
        { title: "Transfer and vitrification", body: "One blastocyst is transferred; any further blastocysts are vitrified for later use." },
      ],
    },

    cost: {
      heading: "Blastocyst Transfer Cost in Mumbai",
      blurb: "A range, on top of the IVF cycle, at all five Mumbai centres.",
      bands: BLASTO_BANDS,
      bandsNote:
        "₹20,000 to ₹30,000 above the IVF charge of ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines and ICSI included. Vitrifying surplus blastocysts is ₹17,000 per device for six months, charged separately.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The decisions that usually accompany extended culture.",
      items: siblingsFor("mumbai", "Mumbai", "blastocyst-transfer"),
    },

    faqHeading: "Blastocyst Transfer in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "What does blastocyst transfer cost in Mumbai?", a: "₹20,000 to ₹30,000 on top of the IVF cycle at all five Mumbai centres. The IVF charge is ₹1,93,000 to ₹2,41,000 depending on age, with medicines and ICSI included. Freezing surplus blastocysts is a further ₹17,000 per device for six months." },
      { q: "We lost embryos between day 3 and day 5. Would they have worked?", a: "Almost certainly not. An embryo that cannot reach blastocyst in good culture conditions does not have the developmental capacity to implant and continue. It is genuinely distressing to watch, and we try to prepare couples for the attrition - but the information arrived two weeks earlier than a negative test would have given it." },
      { q: "Why do you only transfer one blastocyst?", a: "Because the selection has already been done. Transferring two roughly doubles the twin risk without doubling the chance of a baby, and a twin pregnancy carries materially higher risks of prematurity and complications for mother and babies. Where we have a good blastocyst, one is the right number." },
      { q: "Is a fresh day-5 transfer better than a frozen one?", a: "Not necessarily. In many cycles, particularly where the stimulation has made the uterine lining less receptive or there is OHSS risk, vitrifying all blastocysts and transferring in a later natural or prepared cycle gives a better result. We decide that on your response, not on a fixed policy." },
      { q: "Where are the embryos cultured?", a: "At the Ghatkopar embryology laboratory, where all our Mumbai embryology is centralised. Your scans and consultations can be at Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi); the embryos stay in one controlled unit throughout." },
      { q: "Can we decide day 5 in advance?", a: "We plan for it, but we do not commit before day 3. Committing in advance would mean continuing extended culture in a cycle where it is clearly the wrong choice, and that is how couples end up with nothing to transfer." },
    ],

    cta: {
      heading: "Book an IVF consultation in Mumbai",
      subtitle: "We will explain how the day-3 decision is made and what it would mean for your cycle.",
    },

    layout: {
      hero: "split", why: "cards", areas: "grouped", centres: "rows", doctors: "grid",
      eligibility: "split", process: "stepper", cost: "table", siblings: "list",
      order: ["intro", "why", "process", "centres", "eligibility", "cost", "areas", "doctors", "siblings", "blogs", "calculators", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function blastoSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "blastocyst-transfer-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Blastocyst Transfer",

    keywordTargets: [
      { term: "blastocyst transfer in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "blastocyst transfer cost surat", volume: 0 },
      { term: "day 5 transfer surat", volume: 0 },
      { term: "ivf success rate surat", volume: 0 },
    ],

    meta: {
      title: "Blastocyst Transfer in Surat | Day 5 Transfer Cost | Bavishi",
      description:
        "Blastocyst transfer at our Surat centre - embryos grown to day 5 before transfer. ₹20,000-30,000 on top of IVF, the same as our other centres.",
    },

    hero: {
      eyebrow: "Blastocyst Transfer at Lal Darwaja",
      h1: "Day 5 Blastocyst Transfer in",
      h1Em: "Surat",
      lead:
        "Two more days of culture tell you which embryo is still developing. Whether that is the right choice for you depends entirely on how many embryos you have - and we decide that on day 3.",
      badges: ["₹20,000-30,000 above IVF", "Same price as Ahmedabad", "Decision on day 3", "Single-embryo transfer"],
    },

    introHeading: "Blastocyst Transfer at Our Surat Centre",
    intro: [
      "The question we are asked in **Surat** is rarely about the biology. It is about whether a day-5 transfer is something that has to be done in a bigger city. It does not: extended culture is a function of incubators, media and a stable laboratory environment, and Lal Darwaja runs the institute's own protocols for all three. The charge, ₹20,000 to ₹30,000 on top of the IVF cycle, is identical to Ahmedabad and Mumbai.",
      "What a [blastocyst](/treatments/blastocyst-transfer) gives you is information. By day 5 an embryo has either organised itself into an inner cell mass, a trophectoderm and a fluid cavity, or it has stopped. The ones that stop were not going to implant. So the choice between day 3 and day 5 is really a choice between transferring with less information and transferring with more - as long as you have enough embryos for the extra information to be worth having. We cover this in more depth here: [The journey to blastocyst stage and Implantation: Understanding your chances and How Bavishi Fertility Institutes can help?](/blogs/the-journey-to-blastocyst-stage-and-implantation-understanding-your-chances-and-how-bavishi-fertility-institutes-can-help).",
      "That caveat is the whole of it. With two or three embryos, extended culture risks leaving nothing to transfer, and a day-3 transfer would have given you a real chance. We make the decision on day 3, with your embryology report in front of us, and we will recommend the earlier transfer when that is the honest call. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Stimulation, collection, culture and transfer all run at Lal Darwaja - no travel at any stage of the cycle.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Day 5 in Surat, Without Travelling",
      cards: [
        { title: "Identical price, identical protocol", body: "₹20,000 to ₹30,000 above [IVF](/treatments/ivf) at Lal Darwaja, exactly as at Paldi and Ghatkopar - with the institute's own culture media and conditions." },
        { title: "Embryos should not travel", body: "Extended culture needs uninterrupted, stable conditions. Running the whole cycle in one unit is better for the embryos than splitting it across cities." },
        { title: "The day-3 call is made honestly", body: "If your cohort is small, we will recommend transferring on day 3 rather than risk reaching day 5 with nothing - even though the earlier transfer costs us the extra charge." },
        { title: "One embryo, deliberately", body: "Where a good blastocyst is available we transfer one. Twins are not a bonus outcome; they are the main serious complication of IVF." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "IVF Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja consultants review the day-3 embryology with you before extended culture is continued or the transfer is brought forward.",
    doctors: doctorsFor("surat", "Surat", "Blastocyst Transfer"),

    eligibility: {
      heading: "When We Would Go to Day 5",
      intro: "The decision depends on your embryo cohort rather than on a preference stated in advance:",
      items: [
        "Several embryos developing well at the day-3 assessment",
        "A previous day-3 transfer that did not succeed",
        "A plan to transfer a single embryo",
        "Any cycle that includes [PGT](/treatments/pgt), where blastocyst biopsy is required",
        "Freeze-all cycles, including where OHSS risk rules out a fresh transfer",
      ],
    },

    process: {
      heading: "The Blastocyst Transfer Process at Bavishi Fertility Institute, Surat",
      blurb: "Five days in the laboratory, with you informed at each decision point.",
      steps: [
        { title: "Day 1 - fertilisation confirmed", body: "You are told how many eggs fertilised normally." },
        { title: "Day 3 - continue or transfer", body: "The embryologist and your consultant review quality and numbers, and the decision is explained to you." },
        { title: "Day 4 - compaction", body: "The embryo compacts; this is the stage at which weaker embryos commonly arrest." },
        { title: "Day 5 or 6 - grading", body: "Blastocysts are graded on expansion, inner cell mass and trophectoderm quality." },
        { title: "Transfer, then vitrification", body: "One blastocyst is transferred and any surplus blastocysts are vitrified." },
      ],
    },

    cost: {
      heading: "Blastocyst Transfer Cost in Surat",
      blurb: "On top of the IVF cycle, and the same figure as our other centres.",
      bands: BLASTO_BANDS,
      bandsNote:
        "₹20,000 to ₹30,000 in addition to the IVF cycle at Lal Darwaja. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines and ICSI included. Vitrifying surplus blastocysts is ₹17,000 per device for six months.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The choices that go with a day-5 plan.",
      items: siblingsFor("surat", "Surat", "blastocyst-transfer"),
    },

    faqHeading: "Blastocyst Transfer in Surat - Common Questions",
    faqs: [
      { q: "What does blastocyst transfer cost in Surat?", a: "₹20,000 to ₹30,000 on top of the IVF cycle at Lal Darwaja - the same as our Ahmedabad and Mumbai centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines and [ICSI](/treatments/icsi) included." },
      { q: "Can day 5 transfer be done in Surat, or do we go to Ahmedabad?", a: "It is done here. Extended culture depends on incubators, media and a stable laboratory environment, all of which run to the institute's protocol at Lal Darwaja. Moving a cycle between cities is worse for embryos, not better, and the price is identical." },
      { q: "We only have three embryos. Should we wait for day 5?", a: "Probably not, and we would say so plainly. With a small cohort, extended culture carries a real chance of reaching day 5 with nothing to transfer. A day-3 transfer gives you a chance now. We make that call on day 3 with the actual report, not on a general policy." },
      { q: "Why did our embryos stop before day 5?", a: "Because they lacked the developmental capacity to continue - most often a chromosomal problem in the embryo itself, which becomes limiting at exactly this stage. It is not a sign that the culture failed. It is painful, and we would rather explain it properly than leave you to guess." },
      { q: "Is one blastocyst enough to transfer?", a: "Where a good-quality blastocyst is available, yes. That is the whole purpose of selecting at day 5. Transferring two increases the twin rate far more than it increases your chance of a baby, and twin pregnancies carry significant risks for both mother and babies." },
      { q: "What happens to the extra blastocysts?", a: "They are vitrified for a later transfer, at ₹17,000 per device for six months - one device holds up to three blastocysts. A frozen transfer later is a much simpler cycle than a fresh one, with no stimulation and no egg collection." },
    ],

    cta: {
      heading: "Talk to us about your transfer plan",
      subtitle: "Day 3 or day 5 is a decision we make with your embryology report, not before the cycle.",
    },

    layout: {
      hero: "gradient", why: "band", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "checklist", process: "cards", cost: "cards", siblings: "cards",
      order: ["intro", "centres", "process", "eligibility", "cost", "why", "doctors", "areas", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
