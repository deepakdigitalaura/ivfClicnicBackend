/* =====================================================================
 * IMSI city pages - Ahmedabad, Mumbai, Surat.
 * ---------------------------------------------------------------------
 * Cost sheet (18 Dec 2026): "10000 + IVF" at every centre. IMSI selects
 * sperm by structure at very high magnification; PICSI selects by binding
 * ability. The pages are written to keep that distinction clear, because
 * couples are routinely sold one while being told about the other.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const IMSI_BANDS = [{ label: "IMSI", price: "₹10,000" }];

export function imsiAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "imsi-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "IMSI",

    keywordTargets: [
      { term: "imsi treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "imsi cost in ahmedabad", volume: 0 },
      { term: "high magnification icsi ahmedabad", volume: 0 },
      { term: "poor sperm morphology treatment ahmedabad", volume: 0, note: "The report finding that leads here." },
    ],

    meta: {
      title: "IMSI Treatment in Ahmedabad | IMSI Cost | Bavishi",
      description:
        "IMSI in Ahmedabad - sperm examined at very high magnification before injection. ₹10,000 on top of IVF at Paldi, Sindhu Bhavan Road and Nikol.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "IMSI - High-Magnification Sperm Selection in",
      h1Em: "Ahmedabad",
      lead:
        "Standard ICSI examines sperm at around 400 times magnification. IMSI raises that several-fold, so defects inside the sperm head that are simply invisible at routine magnification can be avoided.",
      badges: ["₹10,000 on top of IVF", "Paldi embryology laboratory", "For severe morphology defects", "Offered on the report"],
    },

    introHeading: "IMSI Treatment in Ahmedabad - What the Higher Magnification Shows",
    intro: [
      "At the magnification used for routine ICSI, a sperm either looks normal or it does not. What that view cannot resolve are small vacuoles - fluid-filled gaps within the sperm head - which have been linked to poorer embryo development and higher miscarriage rates. A sperm carrying them can look entirely acceptable at 400x.",
      "IMSI, intracytoplasmic morphologically selected sperm injection, examines the prepared sample at very high magnification using differential interference optics before anything is injected. The embryologist grades the heads in real time and chooses sperm without significant vacuolation. The injection that follows is ordinary ICSI; only the selection has changed. Related reading: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "It is slow, exacting work and it is not worth doing for everyone. We offer IMSI at our **Ahmedabad** centres where the morphology is severely abnormal on strict criteria, where previous cycles produced poor embryos despite adequate fertilisation, or alongside recurrent loss with no female explanation. The charge is ₹10,000 in addition to the [IVF cycle](/treatments/ivf), and the work is done in the [Paldi](/locations/ahmedabad/paldi) embryology laboratory. Full detail sits on our [IMSI](/treatments/imsi) page. Addresses and timings for all our centres are on the [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "IMSI for Patients Across Ahmedabad",
      blurb: "You can be seen and monitored at Paldi, Sindhu Bhavan Road or Nikol; the high-magnification selection is performed at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why Have IMSI Done at Bavishi Fertility Institute",
      cards: [
        { title: "A real indication, or we say no", body: "IMSI adds laboratory time and cost. Where the morphology is normal and previous embryos were good, it is very unlikely to change your outcome, and we will tell you that rather than take the ₹10,000." },
        { title: "The optics are only half of it", body: "High-magnification selection depends on an embryologist who can grade heads quickly and consistently while the eggs wait. That is experience, not equipment, and ours sits in a unit running since 1998." },
        { title: "Clear about IMSI versus PICSI", body: "IMSI judges structure; [PICSI](/treatments/picsi) tests binding ability as a proxy for DNA integrity. They are different answers to different findings, and we match the technique to your report rather than offering a package." },
        { title: "Inside a Class 1000 laboratory", body: "Extended time out of the incubator is the trade-off IMSI makes. A tightly controlled laboratory environment is what keeps that trade-off acceptable." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "IMSI and Fertility Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "Your consultant decides whether high-magnification selection is justified by the semen morphology and by what previous cycles produced.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "IMSI"),

    eligibility: {
      heading: "When IMSI Is Worth Adding",
      intro: "IMSI is indicated where sperm structure, specifically the head, is the suspected problem:",
      items: [
        "Severe teratozoospermia - very low normal forms on strict criteria",
        "Large or multiple vacuoles reported on a detailed morphology assessment",
        "Poor embryo development after adequate fertilisation in a previous ICSI cycle",
        "Recurrent miscarriage where the female investigation is clear",
        "Repeated implantation failure with good-looking embryos",
        "Globozoospermia and other specific structural abnormalities",
      ],
    },

    process: {
      heading: "The IMSI Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "IMSI lengthens the selection step on the day of egg collection. The rest of your cycle runs to the usual timetable.",
      steps: [
        { title: "Decision from the morphology report", body: "Strict-criteria morphology and previous cycle outcomes are reviewed, and IMSI is added to the plan in writing with its cost." },
        { title: "Sample preparation", body: "The semen sample is washed and concentrated on the morning of egg collection, as for any [ICSI](/treatments/icsi) cycle." },
        { title: "High-magnification assessment", body: "The prepared sperm are examined under very high magnification optics, and the embryologist grades the heads for vacuoles and shape in real time." },
        { title: "Selection and injection", body: "The best-graded sperm are injected, one into each mature egg, on the micromanipulation rig." },
        { title: "Fertilisation and culture", body: "Fertilisation is confirmed the next morning and embryo culture proceeds exactly as it otherwise would." },
      ],
    },

    cost: {
      heading: "IMSI Cost in Ahmedabad",
      blurb: "An addition to the IVF cycle - the figure below is not a standalone treatment price.",
      bands: IMSI_BANDS,
      bandsNote:
        "₹10,000 on top of the IVF cycle at Paldi, Sindhu Bhavan Road and Nikol. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and standard ICSI is already inside it. If PICSI is also indicated it carries its own ₹15,000.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The other selection techniques and the investigations that decide between them.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "imsi"),
    },

    faqHeading: "IMSI in Ahmedabad - Common Questions",
    faqs: [
      { q: "How much does IMSI cost in Ahmedabad?", a: "₹10,000 in addition to the IVF cycle at all three Ahmedabad centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 including medicines, with standard ICSI already included in that figure." },
      { q: "What is the difference between IMSI and ICSI?", a: "The injection is the same. IMSI changes the magnification at which the sperm is chosen - from the roughly 400x used in routine ICSI to a very much higher magnification that resolves vacuoles and fine detail in the sperm head. It is a selection technique layered onto ICSI, not a different procedure." },
      { q: "Should we choose IMSI or PICSI?", a: "They answer different questions. IMSI is for structural defects in the sperm head, picked up on strict-criteria morphology. PICSI is for suspected DNA fragmentation, picked up on a DNA fragmentation test. The reports decide, and sometimes neither is indicated. We will not sell you both as a bundle." },
      { q: "Does IMSI improve success rates?", a: "In men with severe morphological abnormality, there is evidence for better embryo quality and lower miscarriage. In men with normal morphology, the benefit has not been demonstrated. That is why the strict-criteria report matters more than the marketing." },
      { q: "Is IMSI available at all three Ahmedabad centres?", a: "Consultation and monitoring run at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol). The high-magnification selection itself is performed in the Paldi embryology laboratory, where our micromanipulation equipment and the experienced embryologists are based." },
      { q: "Does the longer selection harm the eggs?", a: "IMSI takes longer than routine selection, which means the eggs spend more time outside the incubator - that is the genuine trade-off and we do not pretend otherwise. It is managed with controlled warm stages and a tightly regulated laboratory environment, and it is one reason we only use IMSI where there is a reason to." },
    ],

    cta: {
      heading: "Ask whether IMSI is justified in your case",
      subtitle: "Bring a strict-criteria morphology report and the summary of any previous cycle.",
    },

    layout: {
      hero: "centred", why: "band", areas: "chips", centres: "feature", doctors: "grid",
      eligibility: "checklist", process: "cards", cost: "panel", siblings: "cards",
      order: ["intro", "eligibility", "cost", "centres", "process", "why", "doctors", "areas", "siblings", "blogs", "calculators", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function imsiMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "imsi-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "IMSI",

    keywordTargets: [
      { term: "imsi treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "imsi cost in mumbai", volume: 0 },
      { term: "imsi vs icsi", volume: 0, note: "Comparison intent; the page answers it directly." },
      { term: "teratozoospermia treatment mumbai", volume: 0 },
    ],

    meta: {
      title: "IMSI in Mumbai | IMSI Cost & High-Magnification ICSI",
      description:
        "IMSI in Mumbai - sperm graded under very high magnification before injection. ₹10,000 above the IVF charge. Performed at our Ghatkopar embryology laboratory.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "IMSI, Explained Honestly, in",
      h1Em: "Mumbai",
      lead:
        "A higher-magnification look at each sperm before it is injected - valuable when the morphology report is genuinely poor, and of little use when it is not.",
      badges: ["₹10,000 above IVF", "Ghatkopar laboratory", "Not a routine add-on", "5 centres for consultation"],
    },

    introHeading: "IMSI in Mumbai - Who It Helps and Who It Does Not",
    intro: [
      "IMSI is one of the techniques couples are most often offered without being told what it is for. The simple version: routine ICSI selection happens at a magnification where a sperm head is a smooth oval shape, and IMSI raises that magnification until the structure inside the head becomes visible, including vacuoles that have been associated with poorer embryo development.",
      "That extra information is worth paying for when the morphology is severely abnormal, or when the last cycle fertilised normally and then produced disappointing embryos for no reason anyone could identify. It is worth considerably less when the strict-criteria report is adequate - in that case most of the sperm being examined would have passed anyway. We cover this in more depth here: [IMSI technique for IVF: Advanced sperm selection for better success](/blogs/imsi-technique-for-ivf-advanced-sperm-selection-for-better-success).",
      "At our **Mumbai** centres IMSI is ₹10,000 on top of the [IVF cycle](/treatments/ivf), and like all our micromanipulation it is performed at the [Ghatkopar](/locations/mumbai/ghatkopar) embryology laboratory. Consultations and monitoring continue at whichever of Ghatkopar, [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi) suits you. See our [IMSI](/treatments/imsi) page for the full picture. Every Bavishi centre in the city is listed on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "IMSI Consultations Across Mumbai and Navi Mumbai",
      blurb: "Scans and reviews near home; the high-magnification work is centralised at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why Mumbai Couples Trust Our IMSI Advice",
      cards: [
        { title: "We quote the indication, not the technology", body: "If your morphology report does not support IMSI, we say so. The technique is only as useful as the finding that prompted it." },
        { title: "Performed by embryologists who do it often", body: "High-magnification grading is a skill that degrades without practice. Centralising it at Ghatkopar keeps it in the hands of the same experienced team." },
        { title: "No bundling", body: "IMSI at ₹10,000 and [PICSI](/treatments/picsi) at ₹15,000 are separate decisions driven by separate reports. You will not be offered them as one premium package." },
        { title: "The trade-off is stated", body: "IMSI means longer out-of-incubator time for the eggs. We tell you that, because a technique with no downside usually means somebody is not describing it fully." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "IMSI Specialists and Fertility Doctors at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Your consultant weighs the morphology report, the previous cycle and the laboratory's view of the sample before recommending high-magnification selection.",
    doctors: doctorsFor("mumbai", "Mumbai", "IMSI"),

    eligibility: {
      heading: "Does Your Report Support IMSI?",
      intro: "These are the findings that make high-magnification selection worth its cost and its laboratory time:",
      items: [
        "Severely low normal forms on a strict-criteria morphology report",
        "Vacuolated sperm heads noted on detailed assessment",
        "Good fertilisation but poor embryo development in a previous ICSI cycle",
        "Repeated implantation failure with no female cause identified",
        "Recurrent early pregnancy loss with normal karyotypes",
        "Specific structural abnormalities such as globozoospermia",
      ],
    },

    process: {
      heading: "The IMSI Process at Bavishi Fertility Institute, Mumbai",
      blurb: "The difference IMSI makes is confined to the laboratory, in the hours between collection and injection.",
      steps: [
        { title: "Agreed before stimulation", body: "The plan, including whether IMSI is being used and what it costs, is settled before the cycle starts." },
        { title: "Eggs collected, sample prepared", body: "Collection under sedation at Ghatkopar; the semen sample is washed and concentrated the same morning." },
        { title: "Grading at high magnification", body: "The embryologist examines the prepared sperm under very high magnification and grades the heads as they move." },
        { title: "Injection of selected sperm", body: "One graded sperm is injected into each mature egg. The injection technique is standard ICSI." },
        { title: "Normal culture onward", body: "Fertilisation reported the following morning; the embryos are cultured, transferred or frozen to the existing plan." },
      ],
    },

    cost: {
      heading: "IMSI Cost in Mumbai",
      blurb: "Additional to the IVF cycle at all five Mumbai centres.",
      bands: IMSI_BANDS,
      bandsNote:
        "₹10,000 above the IVF charge of ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines. Standard ICSI is already included in the IVF figure. Spindle-view ICSI, if separately indicated, is also ₹10,000; PICSI is ₹15,000.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The alternatives and companions to high-magnification selection.",
      items: siblingsFor("mumbai", "Mumbai", "imsi"),
    },

    faqHeading: "IMSI in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "What does IMSI cost in Mumbai?", a: "₹10,000 on top of the IVF cycle at Ghatkopar, Thane, Vile Parle, Borivali and Vashi. The IVF charge of ₹1,93,000 to ₹2,41,000 by age already includes standard ICSI, so IMSI is a single additional line." },
      { q: "Is IMSI better than ICSI?", a: "It is ICSI with a more demanding selection step, so the comparison is not quite like for like. In men with severely abnormal morphology it can improve embryo quality and reduce miscarriage. In men whose morphology is adequate, the published evidence does not support routine use, and we do not recommend it in those cases." },
      { q: "IMSI or PICSI - which should we take?", a: "Whichever your reports point to. Severe morphological abnormality points to IMSI; raised DNA fragmentation points to PICSI. If neither test is abnormal, the honest answer is often neither technique. They cost ₹10,000 and ₹15,000 respectively, so this is worth getting right rather than taking both." },
      { q: "How long does IMSI add to the procedure?", a: "It extends the selection step substantially, because each sperm has to be assessed individually at high magnification. That is time the eggs spend outside the incubator, which is why it is done in a controlled environment and only where indicated." },
      { q: "Can IMSI be done on frozen sperm?", a: "Yes, including on surgically retrieved samples, although what the technique can achieve depends on how many motile sperm survive the thaw. The embryologist will tell you after the sample is prepared whether high-magnification selection is practical in your case." },
      { q: "Where is IMSI performed?", a: "At the Ghatkopar embryology laboratory. All our Mumbai micromanipulation - ICSI, IMSI, PICSI, spindle view and biopsy - is done there, by the team that performs it daily." },
    ],

    cta: {
      heading: "Get an honest view on IMSI",
      subtitle: "Bring the strict-criteria morphology report. We will tell you whether this technique is likely to change anything for you.",
    },

    layout: {
      hero: "gradient", why: "cards", areas: "grouped", centres: "mapCards", doctors: "tiles",
      eligibility: "split", process: "timeline", cost: "table", siblings: "list",
      order: ["intro", "why", "eligibility", "process", "centres", "cost", "doctors", "areas", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function imsiSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "imsi-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "IMSI",

    keywordTargets: [
      { term: "imsi treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "imsi cost in surat", volume: 0 },
      { term: "abnormal sperm morphology surat", volume: 0 },
      { term: "advanced icsi surat", volume: 0 },
    ],

    meta: {
      title: "IMSI in Surat | IMSI Cost at Lal Darwaja | Bavishi",
      description:
        "IMSI at our Surat centre - high-magnification sperm selection added to ICSI. ₹10,000 on top of IVF, the same figure as our Ahmedabad and Mumbai centres.",
    },

    hero: {
      eyebrow: "IMSI at Lal Darwaja",
      h1: "High-Magnification Sperm Selection in",
      h1Em: "Surat",
      lead:
        "When a morphology report comes back severely abnormal, choosing sperm at routine magnification is guesswork. IMSI replaces that with a far closer look before anything is injected.",
      badges: ["₹10,000 above IVF", "Same price as Ahmedabad", "Lal Darwaja centre", "Indication-led"],
    },

    introHeading: "IMSI at Our Surat Fertility Centre",
    intro: [
      "A semen report that reads 1 or 2 per cent normal forms on strict criteria unsettles most couples more than a low count does, and reasonably so. It means that almost every sperm in the sample has something structurally wrong with it, and that the embryologist choosing one for injection has very little to choose between.",
      "IMSI exists for exactly that situation. The prepared sample is examined at a magnification high enough to show detail inside the sperm head - particularly vacuoles, which are associated with weaker embryo development - and the sperm with the cleanest structure are selected. The injection itself is unchanged; it is the quality of the choice that improves. If you want to read further: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "At Lal Darwaja the charge is ₹10,000 on top of the [IVF cycle](/treatments/ivf), identical to our Ahmedabad and Mumbai centres. We would rather order a proper strict-criteria morphology assessment first than add the technique speculatively, and if the report does not justify it, we will say so. We explain it in full on our [IMSI](/treatments/imsi) page. You can see each centre, with maps, on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "The consultation, the andrology work-up and the cycle all run at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "IMSI in Surat - What We Will and Will Not Do",
      cards: [
        { title: "No premium for the city", body: "₹10,000 above IVF at Lal Darwaja, the same as Paldi and Ghatkopar. Travelling to a larger city for this buys nothing but fares." },
        { title: "The report comes first", body: "A strict-criteria morphology assessment tells us whether IMSI is worth adding. Without it we would be charging you for a technique on a hunch." },
        { title: "We check what caused the morphology", body: "Severe morphological abnormality can follow [varicocele](/treatments/varicocele), infection, heat exposure or certain medications. Where a cause is treatable, treating it helps every future sample." },
        { title: "One technique, chosen deliberately", body: "IMSI, [PICSI](/treatments/picsi) and spindle-view [ICSI](/treatments/icsi) answer different findings. We pick the one your reports support instead of adding all three to the estimate." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fertility and Andrology Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja team assesses the male factor fully before recommending a selection technique, with institute embryology support on difficult samples.",
    doctors: doctorsFor("surat", "Surat", "IMSI"),

    eligibility: {
      heading: "When IMSI Makes Sense",
      intro: "The indication is structural, and it should be documented before the cycle:",
      items: [
        "Very low normal forms on strict-criteria morphology",
        "Vacuolation reported in the sperm heads",
        "Previous ICSI with normal fertilisation but poor embryos",
        "Recurrent miscarriage with the female investigation clear",
        "Globozoospermia or another defined structural defect",
      ],
    },

    process: {
      heading: "The IMSI Process at Bavishi Fertility Institute, Surat",
      blurb: "One longer laboratory step on the day of egg collection; the rest of the cycle is unchanged.",
      steps: [
        { title: "Morphology assessed properly", body: "A strict-criteria report is obtained and reviewed with any previous cycle summaries before IMSI is agreed." },
        { title: "Collection and preparation", body: "Eggs are collected under sedation; the semen sample is washed and concentrated the same morning at Lal Darwaja." },
        { title: "High-magnification grading", body: "Sperm are examined under very high magnification and graded on head structure and vacuolation." },
        { title: "Injection", body: "The best-graded sperm are injected individually into each mature egg." },
        { title: "Fertilisation and culture", body: "Checked the next morning, then cultured, transferred or vitrified to plan." },
      ],
    },

    cost: {
      heading: "IMSI Cost in Surat",
      blurb: "On top of the IVF cycle, and the same figure at every Bavishi centre.",
      bands: IMSI_BANDS,
      bandsNote:
        "₹10,000 in addition to the IVF cycle at Lal Darwaja. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and standard ICSI is already inside it. Your written estimate lists both lines before the cycle starts.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The other techniques we would weigh against IMSI, depending on what the reports show.",
      items: siblingsFor("surat", "Surat", "imsi"),
    },

    faqHeading: "IMSI in Surat - Common Questions",
    faqs: [
      { q: "How much is IMSI in Surat?", a: "₹10,000 on top of the IVF cycle at Lal Darwaja - the same as our Ahmedabad and Mumbai centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 including medicines, with standard ICSI already included." },
      { q: "Our morphology is 2 per cent. Does that mean IMSI?", a: "It is the kind of report that makes IMSI worth discussing, yes. But we would also want to know why the morphology is that low, whether anything treatable is behind it, and what a previous cycle produced. The decision is made on the whole picture, not one number." },
      { q: "Do we need to travel to Ahmedabad for IMSI?", a: "No. The charge is identical and the protocol is the institute's own. Since an IVF cycle requires repeated visits timed to your scans, doing it locally saves real money and time without any clinical compromise." },
      { q: "What is the difference between IMSI and PICSI?", a: "IMSI looks harder at the sperm's structure; PICSI tests whether the sperm can bind hyaluronan, which reflects maturity and DNA integrity. A poor morphology report points to IMSI; a raised DNA fragmentation index points to PICSI. They are ₹10,000 and ₹15,000 respectively and are not meant to be taken together by default." },
      { q: "Will IMSI guarantee better embryos?", a: "No technique guarantees that. Where the morphology is severely abnormal, selecting structurally better sperm has been associated with better embryo development and fewer miscarriages. Egg quality, which IMSI does not touch, remains just as important to the outcome." },
      { q: "Is IMSI done at Lal Darwaja or elsewhere?", a: "The cycle, the andrology preparation and the selection are run at Lal Darwaja under institute protocols. Only genuinely exceptional cases would involve the Ahmedabad unit, and we would explain why rather than refer as a matter of routine." },
    ],

    cta: {
      heading: "Discuss IMSI at our Surat centre",
      subtitle: "Bring a strict-criteria morphology report and any previous cycle summary.",
    },

    layout: {
      hero: "split", why: "splitList", areas: "chips", centres: "rows", doctors: "rows",
      eligibility: "checklist", process: "stepper", cost: "cards", siblings: "cards",
      order: ["intro", "centres", "eligibility", "why", "process", "cost", "areas", "doctors", "siblings", "calculators", "proof", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
