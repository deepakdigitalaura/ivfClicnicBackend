/* =====================================================================
 * MACS (Magnetic-Activated Cell Sorting) city pages. The clinic's cost
 * sheet lists MACS as "NA", so on the client's instruction
 * (19 Dec 2026) these pages carry no cost section at all.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function macsAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "macs-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "MACS Sperm Selection",

    keywordTargets: [
      { term: "macs treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "magnetic activated cell sorting sperm", volume: 0 },
      { term: "sperm dna fragmentation treatment ahmedabad", volume: 0 },
      { term: "macs sperm selection ivf", volume: 0 },
    ],

    meta: {
      title: "MACS Sperm Selection in Ahmedabad | DNA Fragmentation",
      description:
        "MACS sperm selection in Ahmedabad for raised DNA fragmentation and recurrent IVF failure. Used where the test supports it, not routinely on every cycle.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "MACS Sperm Selection in",
      h1Em: "Ahmedabad",
      lead:
        "MACS removes the sperm that are already dying before ICSI selects one. It is a useful tool for a specific problem - raised DNA fragmentation - and it is not something every cycle needs.",
      badges: ["For raised DNA fragmentation", "Added to an ICSI cycle", "Paldi embryology laboratory", "Used selectively"],
    },

    introHeading: "MACS Sperm Selection in Ahmedabad - What It Does",
    intro: [
      "MACS stands for magnetic-activated cell sorting. It addresses a problem that an ordinary semen report cannot see. Count, motility and morphology tell you how many sperm there are, how well they swim and what shape they are - but none of those reveal whether the DNA inside is intact. A sperm can look and swim perfectly while carrying fragmented genetic material, and that fragmentation is one of the explanations for embryos that arrest, fail to implant, or miscarry.",
      "The technique works on a biological marker. When a cell begins the process of programmed death, apoptosis, it exposes a molecule called phosphatidylserine on its outer surface long before it stops moving. MACS uses magnetic beads coated with annexin V, which binds specifically to that molecule. The prepared sample is passed through a magnetic column: sperm that have begun to die are held back, and those that have not pass through. The embryologist then performs ICSI from a population with a meaningfully lower proportion of apoptotic cells. If you want to read further: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "We are deliberate about when to offer it. The evidence is reasonable but not overwhelming, and it is strongest in the men it was designed for - those with documented high DNA fragmentation, or a history of good eggs producing poor embryos. Offering MACS to every couple regardless of their test results would be selling a sorting step to men whose sperm do not need sorting. At [Paldi](/locations/ahmedabad/paldi) it is added to an [ICSI](/treatments/icsi) cycle when the fragmentation index, or the pattern of previous cycles, supports it. We explain it in full on our [MACS](/treatments/macs) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Available to Couples Across Ahmedabad",
      blurb: "DNA fragmentation testing and MACS-assisted ICSI run in the Paldi embryology laboratory, with consultations at Paldi, Sindhu Bhavan Road or Nikol.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "How We Decide to Use MACS",
      cards: [
        { title: "The fragmentation test comes first", body: "A DNA fragmentation index is measured before MACS is recommended. Without that number there is no basis for choosing it over standard preparation." },
        { title: "The cycle history matters", body: "Good-quality eggs producing consistently poor embryos, or repeated early pregnancy loss, is the clinical pattern that points towards a sperm DNA problem." },
        { title: "It is an addition, not a replacement", body: "MACS improves the population ICSI selects from. It does not replace ICSI, and it cannot repair DNA that is already fragmented." },
        { title: "We will say when it is not needed", body: "A normal fragmentation index with no adverse cycle history is a reason to skip it. We do not add steps for their own sake." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Embryology and Andrology Team at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The decision to use MACS is made jointly by the clinician and the embryologist, on the fragmentation result and the cycle history.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "MACS Sperm Selection"),

    eligibility: {
      heading: "Who MACS Is For",
      intro: "The indications are specific, and at least one should be clearly present:",
      items: [
        "A raised [sperm DNA fragmentation](/treatments/male-infertility) index on testing",
        "Good-quality eggs producing consistently poor-quality embryos",
        "Two or more failed ICSI cycles without a female explanation",
        "Recurrent early pregnancy loss with a male factor suspected",
        "Advanced paternal age, where fragmentation rises",
        "Significant [varicocele](/treatments/varicocele), smoking or occupational heat exposure alongside poor embryo quality",
        "Normal count and motility but repeatedly poor fertilisation or development",
      ],
    },

    process: {
      heading: "The MACS Sperm Selection Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Test, decide, sort, inject - the sorting step sits between preparation and ICSI.",
      steps: [
        { title: "DNA fragmentation testing", body: "The index is measured on a fresh sample. This is the test that justifies the technique, and it is done before the cycle rather than during it." },
        { title: "Sample preparation on the day", body: "The sample is produced and prepared by density gradient or swim-up, exactly as it would be for a standard ICSI cycle." },
        { title: "Annexin V binding", body: "The prepared sperm are incubated with magnetic microbeads coated in annexin V, which binds the phosphatidylserine exposed by apoptotic cells." },
        { title: "Magnetic separation", body: "The suspension passes through a column in a magnetic field. Bead-bound apoptotic sperm are retained; the rest pass through and are collected." },
        { title: "ICSI from the sorted fraction", body: "The embryologist selects and injects from the filtered population. Fertilisation and embryo development are then followed in the usual way." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The other laboratory techniques used alongside or instead of MACS.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "macs"),
    },

    faqHeading: "MACS in Ahmedabad - Common Questions",
    faqs: [
      { q: "What does MACS actually remove?", a: "Sperm that have begun apoptosis - programmed cell death. These expose phosphatidylserine on their surface, and the annexin V beads bind to it, so they are held in the magnetic column. The point is that these sperm often still swim normally and look normal, so neither a semen analysis nor the embryologist's eye under the microscope can exclude them." },
      { q: "Do I need a DNA fragmentation test first?", a: "Yes, in almost every case. The index is what tells us whether this is your problem. Recommending MACS without it means guessing, and if your fragmentation is normal there is no reason to expect benefit. The only exception is a cycle history so clearly suggestive - good eggs, repeatedly poor embryos - that we would test and proceed together." },
      { q: "Does it guarantee a better embryo?", a: "No, and we will not claim it. It improves the pool the embryologist chooses from, which in appropriately selected men is associated with better fertilisation and embryo development. The egg contributes at least as much as the sperm to embryo quality, and MACS does nothing about the egg." },
      { q: "Is it the same as PICSI?", a: "No, though both are sperm selection steps. PICSI selects sperm that bind to hyaluronan, a sign of maturity. MACS removes sperm that have begun to die. They test different things and are sometimes used together, depending on what the testing shows." },
      { q: "Can MACS repair damaged DNA?", a: "It cannot. Nothing in the laboratory repairs fragmented DNA. MACS avoids the affected sperm; it does not fix them. That is why we also address the causes of fragmentation - varicocele, infection, smoking, heat exposure, long abstinence - rather than relying on the sorting step alone." },
      { q: "Where is it done in Ahmedabad?", a: "In the Paldi embryology laboratory, which is where our Ahmedabad ICSI cycles run. You can be consulted and monitored at [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) or [Nikol](/locations/ahmedabad/nikol); the laboratory work itself happens at Paldi." },
    ],

    cta: {
      heading: "Find out whether MACS applies to you",
      subtitle: "Start with a DNA fragmentation test. The result, not the marketing, decides whether this technique helps.",
    },

    layout: {
      hero: "centred", why: "cards", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "checklist", process: "stepper", cost: "table", siblings: "cards",
      order: ["intro", "eligibility", "process", "why", "centres", "doctors", "areas", "siblings", "blogs", "proof", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function macsMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "macs-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "MACS Sperm Selection",

    keywordTargets: [
      { term: "macs treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "macs sperm sorting mumbai", volume: 0 },
      { term: "sperm dna fragmentation test mumbai", volume: 0 },
      { term: "advanced sperm selection ivf mumbai", volume: 0 },
    ],

    meta: {
      title: "MACS Sperm Selection in Mumbai | Advanced ICSI Add-On",
      description:
        "MACS sperm selection in Mumbai for raised DNA fragmentation and repeated IVF failure. Offered on the test result, not added to every cycle as an upsell.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "MACS Sperm Selection for IVF in",
      h1Em: "Mumbai",
      lead:
        "MACS filters out the sperm that have already started dying - the ones that still swim well enough to fool both the semen report and the embryologist. Worth doing when the DNA fragmentation test says so.",
      badges: ["Based on a fragmentation index", "Ghatkopar embryology laboratory", "Not a routine add-on", "Discussed honestly"],
    },

    introHeading: "MACS in Mumbai - An Add-On We Use Selectively",
    intro: [
      "Advanced sperm selection techniques are among the most heavily sold items in Indian IVF, and MACS is one of them. That is unfortunate, because it is a genuinely useful technique for a specific group of men - and bundling it into every cycle as standard both wastes money and undermines the credibility of the evidence behind it.",
      "What it does is precise. A conventional semen analysis measures count, motility and morphology, none of which say anything about whether the DNA inside the sperm is intact. Fragmented DNA is one of the recognised reasons that embryos arrest, fail to implant or miscarry despite good eggs. MACS targets this by exploiting a marker of early cell death: sperm entering apoptosis expose phosphatidylserine on their surface before they lose motility. Magnetic beads coated with annexin V bind to it, and a magnetic column holds those sperm back while the others pass through. Related reading: [When is MACS most useful? Indications, Ideal candidates & Limitations](/blogs/when-is-macs-most-useful-indications-ideal-candidates-limitations).",
      "The result is that the embryologist performing [ICSI](/treatments/icsi) is choosing from a population with fewer apoptotic sperm. The published evidence for improved outcomes is reasonable rather than conclusive, and it is strongest where fragmentation is genuinely raised. So at [Ghatkopar](/locations/mumbai/ghatkopar), where our **Mumbai** embryology laboratory sits, MACS is offered on the basis of a DNA fragmentation index or a cycle history that clearly points to a sperm DNA problem - and declined where neither is present. We would rather tell you it does not apply than add it to the invoice. Full detail sits on our [MACS](/treatments/macs) page. Addresses and timings for all our centres are on the [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Serving Couples Across Mumbai and Thane",
      blurb: "Consultation and monitoring at Ghatkopar, Thane, Vile Parle, Borivali or Vashi; fragmentation testing and MACS-assisted ICSI at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why We Do Not Offer It to Everyone",
      cards: [
        { title: "The evidence is conditional", body: "Benefit is seen mainly in men with raised DNA fragmentation. Applied indiscriminately, the effect disappears - which tells you the selection criteria are doing the work." },
        { title: "Test, then decide", body: "A fragmentation index is measured before we recommend it. A number, not a sales conversation, is what should justify an added laboratory step." },
        { title: "The egg matters more than the add-on", body: "Embryo quality is driven largely by the oocyte. Where the limiting factor is [ovarian reserve](/treatments/ovarian-reserve) or egg quality, no sperm sorting technique will change the outcome." },
        { title: "Causes are addressed too", body: "Varicocele, infection, smoking, heat exposure and long abstinence all raise fragmentation. Treating those is more durable than filtering around them." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Embryology and Male Fertility Team at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "The clinician and the embryologist decide together whether MACS is justified for your cycle, on the fragmentation result and the history.",
    doctors: doctorsFor("mumbai", "Mumbai", "MACS Sperm Selection"),

    eligibility: {
      heading: "When MACS Is Justified",
      intro: "At least one of these should be clearly established:",
      items: [
        "A raised DNA fragmentation index on a properly performed test",
        "Repeated poor embryo development despite good-quality eggs",
        "Two or more failed ICSI cycles without a female explanation",
        "Recurrent miscarriage with a suspected male contribution",
        "Advanced paternal age with poor embryo quality",
        "Normal conventional parameters but persistently poor blastocyst formation",
      ],
    },

    process: {
      heading: "The MACS Sperm Selection Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Where the sorting sits in an ICSI cycle, and what happens at each stage.",
      steps: [
        { title: "Fragmentation index measured", body: "Tested on a fresh sample ahead of the cycle, so the decision is made on data rather than during the egg collection." },
        { title: "Standard preparation", body: "On the day, the sample is prepared by density gradient centrifugation or swim-up, as for any ICSI cycle." },
        { title: "Incubation with annexin V beads", body: "The prepared sperm are mixed with magnetic microbeads that bind phosphatidylserine - the surface marker exposed by apoptotic cells." },
        { title: "Passage through the magnetic column", body: "Bead-bound apoptotic sperm are retained in the field. The remaining fraction is collected for injection." },
        { title: "ICSI and embryo culture", body: "Injection proceeds from the sorted fraction, and fertilisation, cleavage and [blastocyst](/treatments/blastocyst-transfer) formation are tracked as normal." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The other sperm selection and embryology techniques we use.",
      items: siblingsFor("mumbai", "Mumbai", "macs"),
    },

    faqHeading: "MACS in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "Another clinic included MACS in every package. Is that normal?", a: "It is common and it is not good practice. The benefit is concentrated in men with raised DNA fragmentation; in men with a normal index there is no evidence of improvement. Including it as standard means some couples pay for a step their biology does not need. We offer it on the test result." },
      { q: "What is a DNA fragmentation test and do I need one?", a: "It measures the proportion of sperm carrying broken DNA - something the ordinary semen report cannot see. If you have had repeated failed cycles, poor embryo development with good eggs, or recurrent miscarriage, yes, it is worth doing. It is the test that tells us whether MACS or any other DNA-directed intervention has a rationale." },
      { q: "Will MACS improve our chances?", a: "Where fragmentation is genuinely raised, there is reasonable evidence for better fertilisation and embryo development, and some for better pregnancy rates. The evidence is not conclusive, and we will not present it as more certain than it is. Where fragmentation is normal, we would not expect benefit and would advise against paying for it." },
      { q: "How is it different from PICSI?", a: "PICSI selects sperm that bind hyaluronan, which indicates maturity and correlates with DNA integrity. MACS removes sperm that have begun apoptosis. They address different features, and in some cases we use both - but only where the testing supports each one." },
      { q: "Can we fix the fragmentation instead of filtering it?", a: "Often partly, and it is worth trying. Varicocele treatment, clearing genital tract infection, stopping smoking, reducing heat exposure and shortening a long abstinence interval can all lower the index over three to four months. Where your partner's ovarian reserve allows that time, treating the cause first is better than working around it." },
      { q: "Which centre performs it?", a: "The embryology laboratory for Mumbai is at Ghatkopar, so MACS, ICSI and embryo culture happen there. Consultations, scans and blood tests can be done at Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi), closer to home." },
    ],

    cta: {
      heading: "Test first, then decide on MACS",
      subtitle: "A DNA fragmentation index, an honest reading of your cycle history, and no add-on you do not need.",
    },

    layout: {
      hero: "split", why: "splitList", areas: "grouped", centres: "mapCards", doctors: "grid",
      eligibility: "split", process: "timeline", cost: "table", siblings: "list",
      order: ["intro", "why", "eligibility", "centres", "process", "doctors", "areas", "siblings", "calculators", "proof", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function macsSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "macs-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "MACS Sperm Selection",

    keywordTargets: [
      { term: "macs treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "sperm dna fragmentation surat", volume: 0 },
      { term: "macs sperm selection", volume: 0 },
      { term: "advanced icsi techniques surat", volume: 0 },
    ],

    meta: {
      title: "MACS Sperm Selection in Surat | Bavishi Fertility",
      description:
        "MACS sperm selection for couples in Surat. Used where DNA fragmentation testing or cycle history supports it, with laboratory work at our institute centres.",
    },

    hero: {
      eyebrow: "MACS Sperm Selection at Lal Darwaja",
      h1: "MACS Sperm Selection for Couples in",
      h1Em: "Surat",
      lead:
        "A sperm can swim well, look normal and still carry broken DNA. MACS filters out the ones that have begun to die - when the fragmentation test shows that is your problem.",
      badges: ["Fragmentation tested first", "Added to ICSI where indicated", "Lal Darwaja consultation", "Causes treated too"],
    },

    introHeading: "MACS Sperm Selection for Surat Patients",
    intro: [
      "Couples arrive at Lal Darwaja having been offered a list of laboratory add-ons elsewhere, usually without anybody explaining which of them applies to their particular problem. MACS is a real technique with a real indication, and it is worth understanding what that indication is before agreeing to it.",
      "The problem MACS addresses is invisible to a standard semen report. Count, motility and morphology describe how many sperm there are, how well they move and what they look like. None of them say whether the DNA inside is intact. Fragmented sperm DNA is one of the recognised explanations for embryos that arrest, fail to implant or miscarry when the eggs are good - and a sperm with fragmented DNA often swims and looks entirely normal, which is why neither the report nor the embryologist's microscope can exclude it. We cover this in more depth here: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "MACS works by catching a marker of early cell death. Sperm entering apoptosis expose phosphatidylserine on their surface before motility fails. Magnetic beads coated with annexin V bind to it, and a magnetic column holds those sperm back while the rest pass through, so [ICSI](/treatments/icsi) is performed from a cleaner population. We decide on it from a DNA fragmentation index, or from a cycle history that points clearly at a sperm DNA problem - and alongside it we look for the treatable causes of fragmentation, because industrial heat exposure, tobacco and untreated [varicocele](/treatments/varicocele) are common in the men we see here and all of them raise the index. See our [MACS](/treatments/macs) page for the full picture. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Consultation, semen analysis and DNA fragmentation testing at Lal Darwaja, with MACS-assisted ICSI at our institute embryology laboratories.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "How We Use It in Surat",
      cards: [
        { title: "We test before recommending", body: "A DNA fragmentation index is the basis for the decision. No number, no rationale - and if the index is normal, we will tell you to skip it." },
        { title: "Heat and tobacco raise fragmentation", body: "Long shifts in hot industrial settings and regular tobacco use both damage sperm DNA. Addressing those can lower the index without any laboratory step." },
        { title: "Varicocele is checked for", body: "An untreated varicocele is one of the commonest reversible causes of raised fragmentation, and it is often never examined for." },
        { title: "It filters, it does not repair", body: "MACS avoids sperm with damaged DNA. Nothing in any laboratory repairs the damage, which is why treating the cause matters more." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fertility and Andrology Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja team assesses the fragmentation result with institute embryology input before MACS is added to a cycle.",
    doctors: doctorsFor("surat", "Surat", "MACS Sperm Selection"),

    eligibility: {
      heading: "Who Should Consider MACS",
      intro: "At least one of these should be clearly present:",
      items: [
        "A raised DNA fragmentation index",
        "Good eggs producing repeatedly poor embryos",
        "Two or more failed ICSI cycles with no female explanation",
        "Recurrent miscarriage with a suspected sperm DNA contribution",
        "Sustained occupational heat exposure with poor embryo quality",
        "Advanced paternal age alongside poor blastocyst formation",
      ],
    },

    process: {
      heading: "The MACS Sperm Selection Process at Bavishi Fertility Institute, Surat",
      blurb: "The sorting step sits between sample preparation and the injection itself.",
      steps: [
        { title: "DNA fragmentation testing", body: "Measured on a fresh sample before the cycle, so the decision rests on a result rather than on the day's convenience." },
        { title: "Causes reviewed", body: "Varicocele, tobacco, occupational heat and abstinence interval assessed - some of these can be improved in three to four months." },
        { title: "Sample preparation", body: "Density gradient or swim-up preparation on the day of egg collection, exactly as for a standard ICSI cycle." },
        { title: "Magnetic sorting", body: "Incubation with annexin V-coated beads, then passage through the magnetic column, which retains the apoptotic fraction." },
        { title: "ICSI and culture", body: "The embryologist injects from the sorted fraction, and embryo development is followed in the usual way to [blastocyst](/treatments/blastocyst-transfer)." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What else is considered when sperm DNA is the suspected problem.",
      items: siblingsFor("surat", "Surat", "macs"),
    },

    faqHeading: "MACS in Surat - Common Questions",
    faqs: [
      { q: "My semen report is normal. Could sperm DNA still be the problem?", a: "Yes, and this is the central point. Count, motility and morphology can all be normal while a high proportion of sperm carry fragmented DNA. That combination - normal report, poor embryos from good eggs - is exactly when a DNA fragmentation test is worth doing." },
      { q: "Do I need MACS?", a: "Only if the fragmentation index is raised, or your cycle history strongly suggests a sperm DNA problem. If the index is normal, the evidence does not support benefit and we will advise against it. We would rather you spend the money on the cycle than on an add-on you do not need." },
      { q: "I work long shifts in a hot unit. Does that matter?", a: "It matters a great deal. Sperm production is temperature-sensitive and sustained heat exposure raises DNA fragmentation. We see it often in Surat. Reducing exposure where you can, and allowing three to four months for a full cycle of sperm production, can lower the index measurably - which is a better outcome than filtering around it every cycle." },
      { q: "Can MACS repair the damage?", a: "No. Nothing available repairs fragmented DNA. MACS removes sperm that have begun apoptosis so the embryologist selects from a cleaner population. That is useful, and it is not the same as fixing the underlying problem - which is why we look for varicocele, infection, tobacco and heat exposure at the same time." },
      { q: "Is it different from PICSI?", a: "Yes. [PICSI](/treatments/picsi) picks sperm that bind hyaluronan, a marker of maturity. MACS removes sperm that are already dying. They look at different things and are occasionally combined, but each needs its own justification from the testing." },
      { q: "Where is the laboratory work done?", a: "Consultation, semen analysis and DNA fragmentation testing are all at Lal Darwaja. MACS-assisted ICSI is performed in our institute embryology laboratories, and your treating doctor will tell you exactly which centre and on which day before the cycle starts." },
    ],

    cta: {
      heading: "Start with the fragmentation test",
      subtitle: "The index decides whether MACS helps - and it often points to a cause worth treating first.",
    },

    layout: {
      hero: "gradient", why: "band", areas: "chips", centres: "rows", doctors: "tiles",
      eligibility: "checklist", process: "cards", cost: "table", siblings: "cards",
      order: ["intro", "centres", "process", "eligibility", "why", "doctors", "areas", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
