/* =====================================================================
 * Laser hatching city pages - Ahmedabad, Mumbai, Surat.
 * Cost sheet (18 Dec 2026): "15,000 - 20,000" at every centre. Unlike
 * blastocyst culture the sheet does not write "+ IVF" against it, but
 * hatching only ever happens inside a transfer cycle, so the pages say
 * it is charged in addition rather than implying it stands alone.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const LASER_BANDS = [{ label: "Laser assisted hatching", price: "₹15,000 – ₹20,000" }];

export function laserAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "laser-hatching-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Laser Hatching",

    keywordTargets: [
      { term: "laser hatching in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "laser assisted hatching cost in ahmedabad", volume: 0 },
      { term: "assisted hatching ivf ahmedabad", volume: 0 },
      { term: "frozen embryo transfer ahmedabad", volume: 0, note: "Hatching is most often discussed in FET cycles." },
    ],

    meta: {
      title: "Laser Hatching in Ahmedabad | Assisted Hatching Cost",
      description:
        "Laser assisted hatching in Ahmedabad - a precise opening in the embryo's shell before transfer. ₹15,000-20,000 at Paldi, Sindhu Bhavan Road and Nikol.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Laser Assisted Hatching in",
      h1Em: "Ahmedabad",
      lead:
        "An embryo must break out of its shell before it can implant. Where that shell is thickened or hardened - often after freezing, or with maternal age - a laser makes a precise opening to help.",
      badges: ["₹15,000-20,000", "Used in FET cycles", "Paldi embryology laboratory", "Non-contact laser"],
    },

    introHeading: "Laser Assisted Hatching in Ahmedabad - What It Does",
    intro: [
      "Every embryo develops inside the zona pellucida, a glycoprotein shell. To implant it must thin that shell, expand, and escape it - a process called hatching. If the zona is unusually thick or has hardened, the embryo can be entirely healthy and still fail to get out, and nothing about the transfer itself would reveal that.",
      "Assisted hatching uses a short, precisely targeted laser pulse to thin or open the zona just before transfer. It is non-contact: the laser is delivered through the microscope optics and nothing touches the embryo. The opening is a few microns across, placed well away from the inner cell mass. Related reading: [Cracking opens the possibilities: How laser assisted hatching is changing the game for IVF patients?](/blogs/cracking-opens-the-possibilities-how-laser-assisted-hatching-is-changing-the-game-for-ivf-patients).",
      "The honest position is that this helps a defined minority. Hardening is more common after vitrification and thawing, with advancing maternal age, and in embryos whose zona is visibly thick. In a young patient having a fresh transfer of a good embryo with a normal zona, there is no good evidence it adds anything. We charge ₹15,000 to ₹20,000 for it at our **Ahmedabad** centres and we recommend it where the embryo gives us a reason to. Full detail sits on our [Laser Hatching](/treatments/laser-hatching) page. Addresses and timings for all our centres are on the [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Laser Hatching Across Ahmedabad",
      blurb: "Monitoring and transfer scheduling at Paldi, Sindhu Bhavan Road or Nikol; the hatching is done in the Paldi laboratory immediately before transfer.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why We Use It Selectively",
      cards: [
        { title: "The embryologist looks before deciding", body: "Zona thickness is assessed on the embryo in front of us. That is a better basis for the decision than a policy applied to every transfer." },
        { title: "Most useful after freezing", body: "Vitrification and thawing can harden the zona. Frozen embryo transfers are where assisted hatching most often earns its place." },
        { title: "A laser, not an acid or a needle", body: "Older methods used acidified medium or mechanical opening. A non-contact laser pulse is faster, more precise and leaves the embryo undisturbed." },
        { title: "We will tell you when it is not needed", body: "Young patient, fresh transfer, normal-looking zona - that is a case where we would rather not add ₹15,000 to your bill for a marginal theoretical gain." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "IVF Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The decision is taken by your consultant with the embryologist, on the embryo's appearance and your transfer history.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Laser Hatching"),

    eligibility: {
      heading: "When Assisted Hatching Is Indicated",
      intro: "The indications come from the embryo's shell and from your transfer history:",
      items: [
        "Frozen embryo transfers, where thawing can harden the zona",
        "A visibly thick zona pellucida on the embryo being transferred",
        "Maternal age over 37, where zona hardening is more common",
        "Previous failed transfers of good-quality embryos",
        "A raised basal FSH or other marker of reduced [ovarian reserve](/treatments/ovarian-reserve)",
        "Embryos that have been biopsied for [PGT](/treatments/pgt), where the zona is already breached",
      ],
    },

    process: {
      heading: "The Laser Hatching Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "A matter of seconds in the laboratory, immediately before your transfer.",
      steps: [
        { title: "Assessment of the embryo", body: "The embryologist examines the zona thickness and uniformity of the embryo selected for transfer." },
        { title: "Decision and consent", body: "If hatching is indicated it is explained and agreed, with its cost, before the transfer is performed." },
        { title: "The laser pulse", body: "A short pulse is delivered through the microscope objective, creating a small opening or thinning the zona at a chosen point away from the inner cell mass." },
        { title: "Immediate transfer", body: "The embryo is loaded into the catheter and transferred without delay, so time out of the incubator stays minimal." },
        { title: "The usual luteal support", body: "Progesterone support continues as planned, with the pregnancy test about two weeks later." },
      ],
    },

    cost: {
      heading: "Laser Hatching Cost in Ahmedabad",
      blurb: "Charged for the procedure itself, in addition to the cycle it sits inside.",
      bands: LASER_BANDS,
      bandsNote:
        "₹15,000 to ₹20,000 at Paldi, Sindhu Bhavan Road and Nikol. Hatching only ever happens within an embryo transfer, so it is in addition to the cost of the IVF cycle or the frozen transfer cycle it forms part of. Your itemised estimate shows each line separately.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What else is considered around the transfer itself.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "laser-hatching"),
    },

    faqHeading: "Laser Hatching in Ahmedabad - Common Questions",
    faqs: [
      { q: "How much does laser hatching cost in Ahmedabad?", a: "₹15,000 to ₹20,000 at all three Ahmedabad centres. It is performed inside an embryo transfer, so it is additional to the [IVF cycle](/treatments/ivf) charge of ₹1,93,000 to ₹2,41,000 by age, or to the cost of a frozen embryo transfer cycle." },
      { q: "Does assisted hatching improve the chance of pregnancy?", a: "In selected situations - frozen transfers, thick zona, older patients, previous failed transfers - there is reasonable evidence of benefit. Applied to every transfer regardless, the evidence does not support it. We would rather assess your embryo and tell you which group you are in." },
      { q: "Is the laser safe for the embryo?", a: "The pulse is very short, targeted at the zona rather than the cells, and delivered without anything touching the embryo. Performed by a trained embryologist on suitable equipment, it is considered safe. The risk comes from poor technique - an opening placed carelessly - which is why who does it matters." },
      { q: "Is hatching needed for every frozen transfer?", a: "Not automatically, although frozen transfers are where it is most often indicated, because vitrification and warming can harden the zona. The embryologist looks at the thawed embryo and decides. We do not add it to every FET as a matter of routine." },
      { q: "Does hatching increase the chance of identical twins?", a: "It has been raised as a theoretical concern, since splitting the inner cell mass could in principle be influenced by the opening. The absolute risk remains very low. It is one more reason to use hatching where there is an indication rather than everywhere." },
      { q: "Can it be done on a PGT-tested embryo?", a: "Those embryos have already had the zona breached for the biopsy, so additional hatching is often unnecessary. The embryologist assesses it case by case rather than charging for a step the biopsy has already accomplished." },
    ],

    cta: {
      heading: "Ask whether hatching is indicated for your transfer",
      subtitle: "Most relevant for frozen transfers, older patients and previous failed transfers of good embryos.",
    },

    layout: {
      hero: "split", why: "band", areas: "grouped", centres: "rows", doctors: "tiles",
      eligibility: "split", process: "cards", cost: "table", siblings: "cards",
      order: ["intro", "eligibility", "why", "process", "cost", "centres", "areas", "doctors", "siblings", "calculators", "blogs", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function laserMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "laser-hatching-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Laser Hatching",

    keywordTargets: [
      { term: "laser hatching in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "laser assisted hatching cost mumbai", volume: 0 },
      { term: "implantation failure treatment mumbai", volume: 0, note: "The history that brings couples to this page." },
      { term: "frozen embryo transfer mumbai", volume: 0 },
    ],

    meta: {
      title: "Laser Hatching in Mumbai | Assisted Hatching Cost | Bavishi",
      description:
        "Laser assisted hatching in Mumbai - a precise opening in the embryo's shell before transfer. ₹15,000-20,000. Performed at our Ghatkopar laboratory.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Laser Assisted Hatching in",
      h1Em: "Mumbai",
      lead:
        "Good embryos that do not implant are the hardest cycles to explain. Where the embryo's shell has hardened, assisted hatching removes one specific obstacle - and we will tell you when that is not your obstacle.",
      badges: ["₹15,000-20,000", "Ghatkopar laboratory", "Mainly for frozen transfers", "Assessed embryo by embryo"],
    },

    introHeading: "Laser Hatching in Mumbai - One Obstacle Among Several",
    intro: [
      "An embryo cannot implant while it is still inside its shell. The zona pellucida has to thin and split so the blastocyst can expand out of it and attach to the endometrium, and that step happens around day 6 or 7 - usually after the embryo has been transferred, inside the uterus, where nobody can observe it.",
      "Where the zona is thickened or hardened, assisted hatching makes the escape easier. A laser pulse delivered through the microscope creates a small opening or thins a chosen point, without touching the embryo. It takes seconds and happens immediately before the transfer. We cover this in more depth here: [Risks and Benefits of laser assisted hatching in IVF](/blogs/risks-and-benefits-of-laser-assisted-hatching-in-ivf).",
      "Where it genuinely helps is narrower than it is usually sold. Frozen embryos whose zona has hardened during vitrification and warming, older patients, embryos with a visibly thick zona, and couples whose good-quality embryos have repeatedly failed to implant. Outside those groups, it adds ₹15,000 to ₹20,000 to the bill for a benefit the evidence does not support. In **Mumbai** the procedure is performed at our [Ghatkopar](/locations/mumbai/ghatkopar) laboratory, where all our embryology is based. See our [Laser Hatching](/treatments/laser-hatching) page for the full picture. Every Bavishi centre in the city is listed on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Transfers for Patients Across Mumbai",
      blurb: "Preparation and monitoring at any of the five centres; the embryo work and transfer happen at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "How We Decide",
      cards: [
        { title: "The embryo is examined, not the protocol", body: "The embryologist looks at the zona of the actual embryo being transferred. A blanket policy on hatching serves the invoice rather than the patient." },
        { title: "Frozen transfers are the main case", body: "Vitrification and warming can harden the zona, which is why most of our assisted hatching is in FET cycles rather than fresh ones." },
        { title: "A non-contact laser", body: "Nothing touches the embryo; the pulse is delivered optically and placed well away from the inner cell mass. It replaces older acid and mechanical methods entirely." },
        { title: "We look for the real reason first", body: "Repeated implantation failure can be endometrial, immunological, anatomical or embryonic. Hatching addresses one possibility. We investigate the others rather than assume." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "IVF Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Your consultant and the Ghatkopar embryologists decide on hatching together, from the embryo's appearance and your transfer history.",
    doctors: doctorsFor("mumbai", "Mumbai", "Laser Hatching"),

    eligibility: {
      heading: "Who Benefits From Assisted Hatching",
      intro: "A defined group rather than everybody having a transfer:",
      items: [
        "Frozen-thawed embryo transfers",
        "A thick or irregular zona pellucida on inspection",
        "Women over 37",
        "Two or more failed transfers of good-quality embryos",
        "Reduced [ovarian reserve](/treatments/ovarian-reserve) with a raised basal FSH",
        "Embryos cultured in conditions known to harden the zona",
      ],
    },

    process: {
      heading: "The Laser Hatching Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Hatching adds seconds, not days. Your transfer appointment runs as normal.",
      steps: [
        { title: "Embryo selected and assessed", body: "The embryo for transfer is chosen and its zona examined for thickness and uniformity." },
        { title: "Indication confirmed", body: "If hatching is indicated, it is explained with its cost and agreed before the procedure." },
        { title: "Laser pulse applied", body: "A targeted pulse thins or opens the zona at a point away from the inner cell mass, with no contact with the embryo." },
        { title: "Transfer", body: "The embryo is loaded and transferred straight away under ultrasound guidance." },
        { title: "Luteal support and test", body: "Progesterone support continues; the blood pregnancy test follows about two weeks later." },
      ],
    },

    cost: {
      heading: "Laser Hatching Cost in Mumbai",
      blurb: "The charge for the hatching itself, additional to the cycle it is performed within.",
      bands: LASER_BANDS,
      bandsNote:
        "₹15,000 to ₹20,000 at all five Mumbai centres. Because hatching is performed at the point of transfer, it is additional to the IVF cycle charge of ₹1,93,000 to ₹2,41,000 by age, or to the charge for a frozen embryo transfer cycle.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The other things we examine when good embryos do not implant.",
      items: siblingsFor("mumbai", "Mumbai", "laser-hatching"),
    },

    faqHeading: "Laser Hatching in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "What does laser hatching cost in Mumbai?", a: "₹15,000 to ₹20,000 at Ghatkopar, Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi). It is performed during an embryo transfer, so it is in addition to the [IVF cycle](/treatments/ivf) charge or the cost of a frozen transfer cycle." },
      { q: "Our embryos were good but did not implant. Will hatching fix it?", a: "It might, if a hardened zona was the obstacle - but that is one possible cause among several. Endometrial receptivity, an undiagnosed polyp or adhesion, hydrosalpinx, and embryo genetics all cause the same picture. We would rather investigate properly than add a technique and hope." },
      { q: "Is hatching done on fresh or frozen transfers?", a: "Both are possible, but the indication is much stronger in frozen cycles because the zona can harden during vitrification and warming. Most of our assisted hatching is therefore in FET cycles." },
      { q: "Does the laser damage the embryo?", a: "Used correctly, no. The pulse is extremely brief, aimed at the shell rather than the cells, and the laser does not touch the embryo. The technique depends on the embryologist placing the opening correctly, which is why all our hatching is done by the Ghatkopar team." },
      { q: "Should we just add it to be safe?", a: "We would not advise that. In young patients having a fresh transfer with a normal zona, the published evidence does not show a benefit, and there is a small theoretical increase in monozygotic twinning. Adding ₹15,000 to ₹20,000 for an unindicated step is not a safe default - it is just an expensive one." },
      { q: "Where is the procedure done?", a: "At the Ghatkopar embryology laboratory, immediately before your transfer. All embryo handling for our Mumbai centres is carried out there." },
    ],

    cta: {
      heading: "Review your transfer plan with us",
      subtitle: "Particularly if good embryos have failed to implant more than once.",
    },

    layout: {
      hero: "centred", why: "cards", areas: "chips", centres: "feature", doctors: "grid",
      eligibility: "checklist", process: "timeline", cost: "cards", siblings: "list",
      order: ["intro", "why", "centres", "process", "eligibility", "cost", "doctors", "areas", "siblings", "blogs", "proof", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function laserSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "laser-hatching-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Laser Hatching",

    keywordTargets: [
      { term: "laser hatching in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "laser hatching cost surat", volume: 0 },
      { term: "assisted hatching surat", volume: 0 },
      { term: "failed embryo transfer surat", volume: 0 },
    ],

    meta: {
      title: "Laser Hatching in Surat | Assisted Hatching Cost | Bavishi",
      description:
        "Laser assisted hatching at our Surat centre - the embryo's shell thinned before transfer. ₹15,000-20,000, the same as our Ahmedabad and Mumbai centres.",
    },

    hero: {
      eyebrow: "Laser Hatching at Lal Darwaja",
      h1: "Laser Assisted Hatching in",
      h1Em: "Surat",
      lead:
        "A few seconds of precisely aimed laser, used where the embryo's shell is likely to be the thing standing in its way - and left out where it is not.",
      badges: ["₹15,000-20,000", "Same price as Ahmedabad", "Mostly in frozen transfers", "Lal Darwaja laboratory"],
    },

    introHeading: "Laser Assisted Hatching at Our Surat Centre",
    intro: [
      "The last thing an embryo does before implanting is leave its shell. The zona pellucida thins, splits, and the blastocyst expands out of it to meet the endometrium. When the zona is thicker or tougher than usual, a perfectly capable embryo can be held inside it, and the cycle simply reads as a negative test with no explanation attached.",
      "Laser assisted hatching intervenes at that one point. Immediately before transfer, the embryologist aims a brief pulse through the microscope at a chosen spot on the shell, thinning it or making a small opening. Nothing touches the embryo and nothing is added to it. The transfer then proceeds as it otherwise would. If you want to read further: [Cracking opens the possibilities: How laser assisted hatching is changing the game for IVF patients?](/blogs/cracking-opens-the-possibilities-how-laser-assisted-hatching-is-changing-the-game-for-ivf-patients).",
      "We use it where there is a reason - a frozen-thawed embryo, a visibly thick zona, maternal age over 37, or previous good embryos that failed to implant. At Lal Darwaja it is ₹15,000 to ₹20,000, the same as our other centres. For a young patient having a fresh transfer with a normal-looking zona, we would advise against paying for it. We explain it in full on our [Laser Hatching](/treatments/laser-hatching) page. You can see each centre, with maps, on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "The whole transfer cycle - preparation, embryology and transfer - runs at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Our Approach in Surat",
      cards: [
        { title: "Same price, locally delivered", body: "₹15,000 to ₹20,000 at Lal Darwaja, exactly as at Paldi and Ghatkopar. No premium for the city and no saving from travelling." },
        { title: "The embryo decides, not the price list", body: "The embryologist examines the zona of the embryo actually being transferred. That is the only sound basis for the decision." },
        { title: "Most relevant in frozen transfers", body: "Vitrification and warming can harden the shell, which is where hatching most often has something to contribute." },
        { title: "We investigate failure properly", body: "Repeated implantation failure deserves a hysteroscopy, an endometrial assessment and a look at embryo genetics - not just a laser at the next transfer." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "IVF Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja consultants and embryology team review the embryo and your history before adding assisted hatching to a transfer.",
    doctors: doctorsFor("surat", "Surat", "Laser Hatching"),

    eligibility: {
      heading: "When It Is Worth Doing",
      intro: "The indications are specific, and they should be documented before you are charged for it:",
      items: [
        "A frozen-thawed embryo transfer",
        "A thick or hardened zona pellucida on inspection",
        "Maternal age over 37",
        "Previous failed transfers of good-quality embryos",
        "Markers of reduced [ovarian reserve](/treatments/ovarian-reserve)",
      ],
    },

    process: {
      heading: "The Laser Hatching Process at Bavishi Fertility Institute, Surat",
      blurb: "Hatching happens in the laboratory minutes before the embryo is transferred.",
      steps: [
        { title: "The embryo is assessed", body: "After thawing or on the day of a fresh transfer, the zona is examined for thickness." },
        { title: "Agreed with you", body: "If indicated, the step and its cost are confirmed before anything is done." },
        { title: "A single laser pulse", body: "Delivered optically at a point away from the inner cell mass; the embryo is not touched." },
        { title: "Transfer under ultrasound", body: "The embryo is loaded and transferred immediately, keeping handling time short." },
        { title: "Support and the test", body: "Progesterone support continues and the blood test follows about two weeks later." },
      ],
    },

    cost: {
      heading: "Laser Hatching Cost in Surat",
      blurb: "For the hatching itself; it is performed inside a transfer cycle and charged in addition to it.",
      bands: LASER_BANDS,
      bandsNote:
        "₹15,000 to ₹20,000 at Lal Darwaja - the same as our Ahmedabad and Mumbai centres. It is additional to the IVF cycle charge of ₹1,93,000 to ₹2,41,000 by age, or to a frozen embryo transfer cycle. Your itemised estimate lists it separately.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What else we look at when transfers have not worked.",
      items: siblingsFor("surat", "Surat", "laser-hatching"),
    },

    faqHeading: "Laser Hatching in Surat - Common Questions",
    faqs: [
      { q: "What does laser hatching cost in Surat?", a: "₹15,000 to ₹20,000 at Lal Darwaja, the same as our Ahmedabad and Mumbai centres. Because it is performed at the point of transfer, it is additional to the [IVF cycle](/treatments/ivf) or frozen transfer cycle it forms part of." },
      { q: "Is laser hatching available in Surat?", a: "Yes, at Lal Darwaja, using the institute's own equipment and protocol. There is no clinical or financial reason to travel for it - and the whole transfer cycle runs here anyway." },
      { q: "Will it help us after two failed transfers?", a: "It may, if the embryos were good and a hardened zona was the obstacle. But two failed transfers of good embryos also warrants a hysteroscopy, an assessment of the endometrium, and a conversation about embryo genetics. We would do that work rather than simply add hatching to the next attempt." },
      { q: "Does it hurt the embryo?", a: "No. The laser is non-contact, the pulse lasts a fraction of a second, and it is aimed at the shell rather than at the cells. Safety depends on technique and on where the opening is placed, which is why it is done by our embryology team rather than as a routine button-press." },
      { q: "Should hatching be used on every transfer?", a: "No, and we do not. In young patients with fresh transfers and normal zona appearance, the evidence does not show benefit, and there is a small theoretical increase in identical twinning. Where there is no indication, the money is better left in your pocket." },
      { q: "Is it needed if the embryo had PGT?", a: "Often not, because the biopsy has already opened the zona. The embryologist checks each case rather than charging for a step the biopsy has effectively performed." },
    ],

    cta: {
      heading: "Discuss your transfer at Lal Darwaja",
      subtitle: "We will tell you whether hatching is indicated for your embryo, or whether something else needs investigating first.",
    },

    layout: {
      hero: "gradient", why: "splitList", areas: "grouped", centres: "mapCards", doctors: "rows",
      eligibility: "split", process: "stepper", cost: "panel", siblings: "list",
      order: ["intro", "centres", "why", "process", "eligibility", "cost", "areas", "doctors", "siblings", "proof", "blogs", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
