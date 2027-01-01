/* =====================================================================
 * Spindle View ICSI city pages - Ahmedabad, Mumbai, Surat.
 * ---------------------------------------------------------------------
 * Cost sheet (18 Dec 2026): "10000 + IVF" at every centre.
 * The important distinction these pages carry: PICSI and IMSI are about
 * choosing the SPERM. Spindle view is about the EGG - locating the
 * meiotic spindle under polarised light so the needle does not go
 * through it. Couples are rarely told that, so each page leads with it.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const SPINDLE_BANDS = [{ label: "Spindle View ICSI", price: "₹10,000" }];

export function spindleAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "spindle-view-icsi-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Spindle View ICSI",

    keywordTargets: [
      { term: "spindle view icsi in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "spindle view icsi cost", volume: 0 },
      { term: "polscope icsi ahmedabad", volume: 0, note: "The equipment name, used by informed searchers." },
      { term: "advanced icsi techniques ahmedabad", volume: 0 },
    ],

    meta: {
      title: "Spindle View ICSI in Ahmedabad | Cost & Technique | Bavishi",
      description:
        "Spindle view ICSI in Ahmedabad - the egg's spindle located under polarised light before injection. ₹10,000 on top of IVF at our three centres.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Spindle View ICSI in",
      h1Em: "Ahmedabad",
      lead:
        "PICSI and IMSI refine which sperm goes in. Spindle view is about the egg - finding its meiotic spindle under polarised light so the injection needle avoids the one structure that must not be damaged.",
      badges: ["₹10,000 on top of IVF", "Protects the egg's spindle", "Paldi embryology laboratory", "For few or precious eggs"],
    },

    introHeading: "Spindle View ICSI in Ahmedabad - Protecting the Egg, Not Selecting the Sperm",
    intro: [
      "Every mature egg contains a meiotic spindle: the fine scaffold of fibres holding its chromosomes in order, ready to complete division once fertilisation happens. It is invisible under an ordinary microscope. In conventional ICSI the embryologist positions the egg by the polar body and injects away from it, on the assumption that the spindle sits nearby - an assumption that is right most of the time and wrong often enough to matter.",
      "Polarised light optics make the spindle directly visible. The embryologist can see exactly where it lies, rotate the egg, and inject at a point that cannot disturb it. The same view also shows whether a spindle is present and well formed at all, which says something about the egg's maturity that appearance alone does not. We cover this in more depth here: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "This matters most when eggs are few or hard-won - a poor responder with three eggs, a woman whose reserve is already low, or a cycle after previous unexplained fertilisation failure. At our **Ahmedabad** centres the charge is ₹10,000 on top of the [IVF cycle](/treatments/ivf), and the work is done in the [Paldi](/locations/ahmedabad/paldi) embryology laboratory. See our [Spindle View ICSI](/treatments/spindle-view-icsi) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Spindle View ICSI Across Ahmedabad",
      blurb: "Consultation and monitoring at Paldi, Sindhu Bhavan Road or Nikol; the polarised-light work is done at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why This Technique, and When",
      cards: [
        { title: "It protects what cannot be replaced", body: "A damaged spindle can mean an egg that fertilises abnormally or not at all. When you have three eggs rather than fifteen, avoiding that is worth far more than it is in a high-yield cycle." },
        { title: "It tells us about egg maturity", body: "An egg with no visible spindle, or a disorganised one, is telling the embryologist something that shape and size cannot. That information shapes how the rest of the cycle is handled." },
        { title: "Different question from PICSI and IMSI", body: "Those two choose between sperm. This one changes how the egg is handled. Where the problem has been fertilisation failure with apparently good sperm, this is the relevant technique." },
        { title: "Only where it earns its cost", body: "In a cycle with plenty of good eggs and normal previous fertilisation, routine [ICSI](/treatments/icsi) does the job. We will say so rather than add ₹10,000." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Fertility Specialists and Embryology Team at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "Your consultant and the Paldi embryology team decide together whether spindle imaging is justified by your reserve and your cycle history.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Spindle View ICSI"),

    eligibility: {
      heading: "When Spindle View Is Worth Using",
      intro: "This is an egg-side technique, so the indications come from the female side of the cycle:",
      items: [
        "Poor ovarian response, where only a few eggs are collected",
        "Low AMH or otherwise diminished [ovarian reserve](/treatments/ovarian-reserve)",
        "Unexplained fertilisation failure in a previous ICSI cycle, with adequate sperm",
        "Advanced maternal age, where spindle abnormalities are more common",
        "Cycles using thawed eggs, where handling precision matters more",
        "Any cycle where the number of mature eggs is very small",
      ],
    },

    process: {
      heading: "The Spindle View ICSI Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The difference is confined to the minutes before each egg is injected.",
      steps: [
        { title: "Agreed in the cycle plan", body: "Spindle view is decided in advance, on the basis of reserve, age and previous fertilisation, and the cost is set out in your estimate." },
        { title: "Eggs collected and assessed", body: "Eggs are collected under sedation and the mature ones are identified in the laboratory." },
        { title: "Spindle located under polarised light", body: "Each egg is viewed with polarised optics. The spindle's position is identified, and its presence and organisation noted." },
        { title: "Egg oriented, then injected", body: "The egg is rotated so the needle enters well away from the spindle, and one selected sperm is injected." },
        { title: "Fertilisation and culture", body: "Fertilisation is confirmed the next morning and the cycle continues to plan." },
      ],
    },

    cost: {
      heading: "Spindle View ICSI Cost in Ahmedabad",
      blurb: "Charged in addition to the IVF cycle, like our other laboratory refinements.",
      bands: SPINDLE_BANDS,
      bandsNote:
        "₹10,000 on top of the IVF cycle at Paldi, Sindhu Bhavan Road and Nikol. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and standard ICSI is already included in it. IMSI is also ₹10,000 and PICSI ₹15,000 where separately indicated.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The techniques most often weighed alongside spindle imaging.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "spindle-view-icsi"),
    },

    faqHeading: "Spindle View ICSI in Ahmedabad - Common Questions",
    faqs: [
      { q: "How much does spindle view ICSI cost in Ahmedabad?", a: "₹10,000 in addition to the IVF cycle at all three Ahmedabad centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 including medicines, with standard ICSI already inside that figure." },
      { q: "What exactly is the spindle?", a: "It is the structure inside a mature egg that holds the chromosomes in position and completes cell division after fertilisation. It is invisible under normal light. Damaging it during injection can cause fertilisation to fail or to proceed abnormally, which is what this technique is designed to avoid." },
      { q: "Is this the same as PICSI or IMSI?", a: "No, and the difference is the point. [PICSI](/treatments/picsi) and [IMSI](/treatments/imsi) are ways of choosing which sperm to inject. Spindle view changes how the egg is handled during that injection. If your difficulty has been fertilisation failure despite reasonable sperm, this is the technique that addresses it." },
      { q: "Who benefits most from it?", a: "Women with few eggs - poor responders, low reserve, older patients - where losing one egg to a damaged spindle is a meaningful proportion of the cycle. In a cycle producing many good eggs with normal previous fertilisation, the gain is small and we would not usually recommend it." },
      { q: "Does viewing the spindle harm the egg?", a: "Polarised-light imaging is non-invasive: nothing touches or stains the egg, and no dye or additional chemical is used. The egg does spend slightly longer under the microscope, which is managed with heated stages and a controlled laboratory environment." },
      { q: "What if no spindle is visible in my eggs?", a: "That is useful information rather than a failure of the technique. It may mean the egg is not fully mature or that its quality is poor. The embryologist records it, adjusts the handling, and your consultant takes it into account when planning anything that follows." },
    ],

    cta: {
      heading: "Ask whether spindle view belongs in your cycle",
      subtitle: "Particularly worth discussing if your reserve is low or a previous cycle fertilised poorly.",
    },

    layout: {
      hero: "split", why: "cards", areas: "chips", centres: "rows", doctors: "grid",
      eligibility: "checklist", process: "timeline", cost: "table", siblings: "list",
      order: ["intro", "why", "eligibility", "process", "cost", "centres", "doctors", "areas", "siblings", "blogs", "proof", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function spindleMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "spindle-view-icsi-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Spindle View ICSI",

    keywordTargets: [
      { term: "spindle view icsi in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "spindle view icsi cost mumbai", volume: 0 },
      { term: "poor ovarian response treatment mumbai", volume: 0, note: "The clinical situation this technique serves." },
      { term: "low amh ivf mumbai", volume: 0 },
    ],

    meta: {
      title: "Spindle View ICSI in Mumbai | Cost & When It Helps | Bavishi",
      description:
        "Spindle view ICSI in Mumbai - polarised light locates the egg's spindle before injection. ₹10,000 above the IVF charge. Performed at our Ghatkopar laboratory.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Spindle View ICSI for Low-Yield Cycles in",
      h1Em: "Mumbai",
      lead:
        "When a cycle produces four eggs rather than fourteen, every one of them has to survive the injection intact. Spindle imaging is how the embryologist makes sure the needle misses what matters.",
      badges: ["₹10,000 above IVF", "For poor responders", "Ghatkopar laboratory", "Non-invasive imaging"],
    },

    introHeading: "Spindle View ICSI in Mumbai - A Technique for Precious Eggs",
    intro: [
      "The value of this technique scales inversely with how many eggs you have. In a cycle yielding fifteen mature eggs, losing one to an unlucky needle placement is an irritation. In a cycle yielding three, it is a quarter of everything you have, and it may be the difference between an embryo to transfer and nothing at all.",
      "What polarised-light optics add is simple to state. The meiotic spindle - the apparatus holding the egg's chromosomes - becomes visible, so the embryologist knows precisely where it is instead of inferring it from the polar body. The egg is turned, the needle enters somewhere safe, and the spindle is left undisturbed. Nothing is injected into the egg that would not have been injected anyway. If you want to read further: [IVF vs ICSI: Why We Use ICSI for All Patients — and the Male Partner's Role](/blogs/ivf-vs-icsi-why-we-use-icsi-and-the-male-partners-role).",
      "We recommend it in **Mumbai** mainly for poor responders, women with low AMH, older patients and anyone whose previous cycle had unexplained fertilisation failure despite a reasonable sperm sample. It is ₹10,000 above the [IVF cycle](/treatments/ivf) and is performed at our [Ghatkopar](/locations/mumbai/ghatkopar) embryology laboratory, where all our micromanipulation is centralised. We explain it in full on our [Spindle View ICSI](/treatments/spindle-view-icsi) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Our Mumbai Catchment",
      blurb: "Monitoring at any of five centres across the MMR; the imaging and injection happen at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why We Offer It Selectively",
      cards: [
        { title: "Most cycles do not need it", body: "With a good egg yield and normal previous fertilisation, routine [ICSI](/treatments/icsi) performs just as well. Adding ₹10,000 to every cycle would be easy and dishonest." },
        { title: "It shines where eggs are scarce", body: "Poor responders and low-AMH patients get the clearest benefit, because protecting each individual egg matters proportionally more." },
        { title: "It answers unexplained fertilisation failure", body: "Where sperm were adequate and eggs still did not fertilise, spindle position and quality are among the few remaining explanations worth testing." },
        { title: "Centralised micromanipulation", body: "Polarised-light assessment is a skill that needs regular use. Keeping all injection work at Ghatkopar keeps it with embryologists who use it often." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Fertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "The consultant who knows your response history decides this with the embryology team, usually at the point the stimulation plan is written.",
    doctors: doctorsFor("mumbai", "Mumbai", "Spindle View ICSI"),

    eligibility: {
      heading: "Who We Would Suggest It For",
      intro: "The indications sit on the egg side of the cycle, not the sperm side:",
      items: [
        "Poor ovarian response - a small number of mature eggs expected",
        "Low AMH or a low antral follicle count",
        "Maternal age in the late thirties or beyond",
        "Previous unexplained fertilisation failure with adequate sperm",
        "Cycles using vitrified and thawed eggs",
        "Any cycle where a single egg loss would materially change the outcome",
      ],
    },

    process: {
      heading: "The Spindle View ICSI Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Everything below happens at Ghatkopar on the day your eggs are collected.",
      steps: [
        { title: "Planned with the stimulation protocol", body: "If your reserve or history suggests a small yield, spindle view is written into the plan with its cost before the cycle starts." },
        { title: "Collection and maturity check", body: "Eggs are collected under sedation and the mature ones identified in the laboratory." },
        { title: "Polarised-light imaging", body: "Each mature egg is viewed under polarised optics. The spindle's position, presence and organisation are recorded." },
        { title: "Safe-angle injection", body: "The egg is rotated so the injection point is clear of the spindle, and one sperm is injected." },
        { title: "The rest is standard", body: "Fertilisation checked the next morning, then culture, transfer or vitrification as planned." },
      ],
    },

    cost: {
      heading: "Spindle View ICSI Cost in Mumbai",
      blurb: "An addition to the IVF charge at all five Mumbai centres.",
      bands: SPINDLE_BANDS,
      bandsNote:
        "₹10,000 above the IVF cycle of ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines. Standard ICSI is already included in the IVF figure. IMSI is also ₹10,000, PICSI ₹15,000 - each decided on its own indication, not bundled.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "What else is considered when a cycle produces very few eggs.",
      items: siblingsFor("mumbai", "Mumbai", "spindle-view-icsi"),
    },

    faqHeading: "Spindle View ICSI in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "What does spindle view ICSI cost in Mumbai?", a: "₹10,000 on top of the IVF cycle at Ghatkopar, Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi). The IVF charge of ₹1,93,000 to ₹2,41,000 by age already includes standard ICSI." },
      { q: "My AMH is very low. Is this worth adding?", a: "It is one of the clearest indications, yes. With a small expected yield, the arithmetic changes - protecting each egg is worth proportionally more. We would discuss it alongside the stimulation protocol itself, which matters at least as much." },
      { q: "How is this different from IMSI?", a: "[IMSI](/treatments/imsi) examines the sperm at high magnification. Spindle view examines the egg under polarised light. One is about what you inject, the other about where you inject it. Couples are often offered them interchangeably, which is simply wrong." },
      { q: "Is it safe for the egg?", a: "The imaging is non-invasive - no dye, no contact, no chemical. The only cost is a little more time under the microscope, which is handled with heated stages and controlled conditions. Set against the risk of striking a spindle blind, in a low-yield cycle the balance favours looking." },
      { q: "Will it increase our chance of a baby?", a: "In low-yield cycles it reduces one specific avoidable loss. It does not improve egg quality, which is usually the larger factor in poor responders - and we would rather be straight about that than let the technique carry hopes it cannot meet." },
      { q: "Can I have it at the Thane or Vashi centre?", a: "Your consultations, scans and monitoring can run at any of the five centres. The egg collection and all laboratory work, including spindle imaging, take place at Ghatkopar." },
    ],

    cta: {
      heading: "Discuss spindle view ICSI with our Mumbai team",
      subtitle: "Most relevant if your AMH is low, your response has been poor, or a previous cycle fertilised unexpectedly badly.",
    },

    layout: {
      hero: "centred", why: "band", areas: "grouped", centres: "feature", doctors: "rows",
      eligibility: "split", process: "cards", cost: "panel", siblings: "cards",
      order: ["intro", "eligibility", "centres", "why", "process", "cost", "doctors", "areas", "siblings", "calculators", "blogs", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function spindleSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "spindle-view-icsi-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Spindle View ICSI",

    keywordTargets: [
      { term: "spindle view icsi in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "spindle view icsi cost surat", volume: 0 },
      { term: "low egg count treatment in surat", volume: 0 },
      { term: "advanced ivf techniques surat", volume: 0 },
    ],

    meta: {
      title: "Spindle View ICSI in Surat | Cost at Lal Darwaja | Bavishi",
      description:
        "Spindle view ICSI at our Surat centre - the egg's spindle located before injection. ₹10,000 on top of IVF, the same as our Ahmedabad and Mumbai centres.",
    },

    hero: {
      eyebrow: "Spindle View ICSI at Lal Darwaja",
      h1: "Spindle View ICSI in",
      h1Em: "Surat",
      lead:
        "An egg-side refinement rather than a sperm-side one: the spindle is located under polarised light, and the needle is placed where it cannot do harm.",
      badges: ["₹10,000 above IVF", "Same price as Ahmedabad", "Lal Darwaja centre", "For small egg yields"],
    },

    introHeading: "Spindle View ICSI at Our Surat Centre",
    intro: [
      "Couples arriving at this page have usually been given a difficult number: an AMH in the low range, an antral follicle count in single figures, or a previous cycle that produced three eggs. The question that follows is always the same - with so few eggs, what is being done to make sure none of them is wasted?",
      "Spindle view is one specific answer. Inside each mature egg sits the meiotic spindle, holding the chromosomes ready for division. It cannot be seen under ordinary light, so conventional ICSI injects at an angle calculated from the polar body's position - a reasonable estimate that is not always correct. Polarised-light optics show the spindle itself, so the egg can be turned and the needle placed with certainty. Related reading: [ICSI vs IVF: Do you actually need ICSI or is it being upsold to you?](/blogs/icsi-vs-ivf-do-you-actually-need-icsi-or-is-it-being-upsold-to-you).",
      "At Lal Darwaja this is ₹10,000 on top of the [IVF cycle](/treatments/ivf), the same as our Ahmedabad and Mumbai centres publish. We suggest it where the expected egg yield is small or where a previous cycle fertilised poorly for no clear reason, and we will tell you when a good yield makes it unnecessary. Full detail sits on our [Spindle View ICSI](/treatments/spindle-view-icsi) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Consultation, stimulation, collection and laboratory work all run at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "When We Would Use It in Surat",
      cards: [
        { title: "The fewer the eggs, the more it matters", body: "With three or four mature eggs, one avoidable loss changes the whole cycle. That is the situation this technique was designed for." },
        { title: "Same ₹10,000 as the other centres", body: "No premium here and no saving by travelling. An IVF cycle needs you present on specific days, so local treatment is the cheaper route overall." },
        { title: "It explains some fertilisation failures", body: "Where sperm were adequate and the eggs still did not fertilise, spindle presence and position are among the few remaining things worth examining." },
        { title: "We would rather fix the stimulation first", body: "If the yield is poor, the protocol itself deserves review before any laboratory refinement. More good eggs beats better handling of too few." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja consultants plan the stimulation and decide, with the embryology team, whether spindle imaging is justified for your cycle.",
    doctors: doctorsFor("surat", "Surat", "Spindle View ICSI"),

    eligibility: {
      heading: "Who It Suits",
      intro: "The decision rests on how many eggs you are likely to get, and on what happened last time:",
      items: [
        "Low AMH or a low antral follicle count",
        "A history of poor ovarian response",
        "Maternal age in the late thirties or beyond",
        "Previous unexplained fertilisation failure with adequate sperm",
        "Cycles involving thawed eggs",
      ],
    },

    process: {
      heading: "The Spindle View ICSI Process at Bavishi Fertility Institute, Surat",
      blurb: "A short additional step between egg collection and injection, inside the same day.",
      steps: [
        { title: "Decided with the protocol", body: "If a small yield is expected, spindle view is agreed and costed before stimulation begins." },
        { title: "Eggs collected", body: "Collection under sedation at Lal Darwaja, followed by identification of the mature eggs." },
        { title: "Spindle located", body: "Each mature egg is viewed under polarised light and the spindle's position and quality are recorded." },
        { title: "Injection at a safe angle", body: "The egg is oriented so the needle enters clear of the spindle, and one sperm is injected." },
        { title: "Culture as planned", body: "Fertilisation is confirmed the next morning; the cycle proceeds to transfer or freezing." },
      ],
    },

    cost: {
      heading: "Spindle View ICSI Cost in Surat",
      blurb: "In addition to the IVF cycle, and identical at every Bavishi centre.",
      bands: SPINDLE_BANDS,
      bandsNote:
        "₹10,000 on top of the IVF cycle at Lal Darwaja. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, with standard ICSI already included. Your itemised estimate sets out every line before the cycle starts.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The options we weigh when the expected egg yield is small.",
      items: siblingsFor("surat", "Surat", "spindle-view-icsi"),
    },

    faqHeading: "Spindle View ICSI in Surat - Common Questions",
    faqs: [
      { q: "What is the cost in Surat?", a: "₹10,000 on top of the IVF cycle at Lal Darwaja - the same as our Ahmedabad and Mumbai centres. The IVF charge is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and standard ICSI is already inside that." },
      { q: "We only expect three or four eggs. Should we add it?", a: "That is the situation where it is most defensible. With a small yield, each egg carries a large share of the cycle's chance, and avoiding one needle-related loss is worth more than it would be in a high-yield cycle. We would also review whether the stimulation protocol itself can be improved." },
      { q: "Is this about the sperm or the egg?", a: "The egg. [PICSI](/treatments/picsi) and [IMSI](/treatments/imsi) are about which sperm is selected; spindle view is about where the needle enters the egg. If you were told they are variations of the same thing, that was not accurate." },
      { q: "Does the imaging damage the egg?", a: "No dye, no contact and no chemical are involved - the polarised light simply reveals a structure that is already there. The egg spends a little longer under the microscope, which is managed with heated stages and controlled conditions." },
      { q: "Do we need to go to Ahmedabad for it?", a: "No. The charge is the same, the protocol is the institute's own, and an IVF cycle requires you at the centre on specific days - so travelling adds cost and disruption without any clinical advantage." },
      { q: "What if the spindle cannot be seen?", a: "It usually means the egg is not fully mature or its quality is poor. That is worth knowing: the embryologist adjusts handling accordingly and your consultant takes it into account in planning the next step." },
    ],

    cta: {
      heading: "Ask about spindle view ICSI at Lal Darwaja",
      subtitle: "Bring your AMH, antral follicle count and any previous cycle summary.",
    },

    layout: {
      hero: "gradient", why: "splitList", areas: "chips", centres: "mapCards", doctors: "tiles",
      eligibility: "split", process: "stepper", cost: "cards", siblings: "list",
      order: ["intro", "centres", "eligibility", "cost", "why", "process", "doctors", "areas", "siblings", "proof", "blogs", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
