/* =====================================================================
 * Cryopreservation × city pages.
 * ---------------------------------------------------------------------
 * SCOPE - read before editing. This topic and egg-freezing.ts overlap
 * and are deliberately divided so the two sets are not duplicates:
 *   - egg-freezing.ts      -> freezing UNFERTILISED EGGS, for women
 *     deferring pregnancy or facing gonadotoxic treatment.
 *   - cryopreservation.ts  -> EMBRYO and SPERM freezing, and the storage
 *     service itself: what is stored, how, consent, duration, transport,
 *     and what happens on separation, death or non-payment. This is the
 *     part of cryopreservation nobody writes about and every patient
 *     eventually asks about.
 * Keep egg freezing out of the headings here; link to it via siblings.
 *
 * "fertility preservation in ahmedabad" ran 140/mo with 100 impressions
 * and no page of ours ranking (Nov 2026 city report). That term is
 * targeted by the Ahmedabad egg-freezing page; these pages take the
 * embryo/sperm storage and consent angle instead.
 *
 * Legal: embryo storage, consent and duration are governed by the ART
 * (Regulation) Act 2021. The copy describes consent as a documented
 * process and does NOT state specific statutory durations or age limits
 * as fact, pending the clinic's compliance confirmation. Do not add
 * numbers here without that confirmation.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function cryoAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "cryopreservation-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Cryopreservation",

    keywordTargets: [
      { term: "cryopreservation in ahmedabad", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "embryo freezing in ahmedabad", volume: 0, note: "GSC 22 Sep-20 Dec 2026: 'embryo freezing' 157 impressions, avg position 19.7; 'embryo freezing treatment in ahmedabad' 8 impressions, avg position 48.9." },
      { term: "sperm freezing in ahmedabad", volume: 0 },
      { term: "embryo storage cost", volume: 0, note: "Recurring-cost intent, answered in an FAQ. No published figure on the clinic sheet." },
    ],

    meta: {
      title: "Cryopreservation in Ahmedabad | Embryo & Sperm Freezing",
      description:
        "Cryopreservation in Ahmedabad at Bavishi Fertility Institute. Embryo and sperm freezing, how vitrification works, and exactly what you are consenting to when something is stored.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Cryopreservation and Embryo Freezing in",
      h1Em: "Ahmedabad",
      lead:
        "Freezing embryos has become routine, and the technical side is well settled. The part that is rarely explained properly is what you are agreeing to when you sign the storage consent - and that is worth understanding before you do.",
      badges: ["Vitrification", "Consent explained in full", "Storage terms stated", "Paldi laboratory"],
    },

    introHeading: "Cryopreservation in Ahmedabad - How Embryo and Sperm Freezing Work",
    intro: [
      "Cryopreservation means cooling cells so far below freezing that all biological activity stops, then storing them until they are needed. In fertility treatment that covers embryos, sperm and eggs. The technique that made it reliable is vitrification - cooling so rapidly that water turns to glass rather than forming ice crystals, which are what damaged cells under the older slow-freeze methods. Survival rates after thawing are now high enough that a frozen embryo transfer is, for many couples, the main event rather than a backup.",
      "Embryo freezing is the commonest form, and it happens in almost every IVF cycle that produces more than one good embryo. It is also increasingly the plan from the outset: a freeze-all cycle, where every embryo is frozen and transferred in a later, unstimulated cycle, avoids transferring into a uterus affected by high stimulation hormone levels and is standard where the ovarian response has been strong. Sperm freezing is simpler, done before cancer treatment, before vasectomy, where a man cannot reliably be present on the day of egg collection, or after surgical sperm retrieval. We cover this in more depth here: [The relationship between Egg freezing and Future IVF success rates](/blogs/the-relationship-between-egg-freezing-and-future-ivf-success-rates).",
      "What is less often discussed is the storage itself. Material is kept in liquid nitrogen under continuous monitoring, and it is kept on the basis of a consent document that specifies who it belongs to, how long it is stored for, what happens if that period passes, and what happens if circumstances change - separation, death, or storage fees going unpaid. Those are not comfortable questions, but they are far better settled at the start than argued about later, and at the **Ahmedabad** centres they are explained in full before anything is frozen. See our [Cryopreservation](/treatments/cryopreservation) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Cryopreservation Services Across Ahmedabad",
      blurb: "Consultation and sample provision at Paldi, Sindhu Bhavan Road or Nikol, with all freezing and storage at the Paldi laboratory.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "How Cryopreservation Is Handled at the Paldi Laboratory",
      cards: [
        { title: "Vitrification, with survival rates that reflect it", body: "Flash-cooling avoids ice crystal formation entirely. It is the reason frozen embryo transfer now performs comparably to fresh transfer in most situations." },
        { title: "Consent is explained, not just signed", body: "Who the material belongs to, how long it is stored, and what happens on separation, death or non-payment. Covered before freezing, in plain language." },
        { title: "Storage is monitored continuously", body: "Liquid nitrogen levels, tank integrity and alarms. Material frozen is material that must stay frozen, and the monitoring is not an afterthought." },
        { title: "Freeze-all where the cycle calls for it", body: "Where ovarian response has been strong, freezing everything and transferring in a later natural cycle is safer and generally more effective than pushing on with a fresh transfer." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for Cryopreservation in Ahmedabad",
      blurb: "Storage is a long-term contract, not a procedure. Worth knowing who holds it.",
      cards: [
        { icon: "award", title: "A long storage record behind us", points: ["Fertility since 1983 - in Ahmedabad since 1998", "You are trusting us with something irreplaceable, for years", "Track record is a reasonable thing to weigh"] },
        { icon: "lab", title: "Identification and storage by our own team", points: ["Labelling and witnessing under our own procedure", "Tanks monitored at Paldi, not at a site you never see", "This is where storage usually goes wrong"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same cryopreservation protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "Terms explained before you freeze", points: ["How long storage runs, and what happens if payment lapses", "What consent both partners must give", "Never a term discovered at the moment you need the material"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Cryopreservation and IVF Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The consultation covers both the technical decision - what to freeze, and at what stage - and the consent, which is the part most couples have questions about afterwards rather than before.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Cryopreservation"),

    eligibility: {
      heading: "When Cryopreservation Is Used",
      intro: "Freezing is part of the plan in these situations:",
      items: [
        "Surplus good-quality embryos after a fresh transfer",
        "A freeze-all cycle where ovarian response has been strong",
        "Embryos being tested genetically, with transfer in a later cycle",
        "Sperm stored before chemotherapy, radiotherapy or vasectomy",
        "Sperm stored where the man cannot attend on the day of egg collection",
        "Sperm obtained by surgical retrieval, frozen for later use",
        "A transfer deferred for a medical reason such as a thin lining",
        "Embryos stored for a planned second child",
      ],
    },

    process: {
      heading: "The Cryopreservation Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Decide what to freeze, consent properly, vitrify, store under monitoring, thaw when needed.",
      steps: [
        { title: "Deciding what to freeze and at what stage", body: "Usually blastocysts at day five, which survive thawing best and allow better selection than earlier-stage embryos. The decision depends on how many are developing and how well." },
        { title: "Going through the consent", body: "Ownership, storage duration, renewal, and what happens in the event of separation, death or unpaid fees. Explained before anything is frozen, with time to ask." },
        { title: "Vitrification", body: "Embryos or sperm are treated with cryoprotectant and cooled almost instantaneously in liquid nitrogen, avoiding ice crystal damage." },
        { title: "Labelling and storage", body: "Double-witnessed identification at every step, then storage in monitored liquid nitrogen tanks at the [Paldi](/locations/ahmedabad/paldi) laboratory." },
        { title: "Storage review and renewal", body: "You are contacted before the storage period ends so the decision to continue, use or discontinue is an active one rather than a default." },
        { title: "Thawing and use", body: "Warmed and assessed for survival before transfer or insemination. You are told how many survived, not simply how many were stored." },
      ],
    },
    cost: {
      heading: "Cryopreservation Cost in Ahmedabad",
      blurb:
        "Published figure, the same at all three Ahmedabad centres. Storage is a yearly commitment rather than a one-off procedure, so it is worth understanding how it is billed before anything is frozen.",
      bands: [
        { label: "Sperm freezing - one storage device", price: "₹3,000" },
      ],
      bandsNote:
        "Charged per storage device. Egg and embryo storage is also charged per device, and that figure is confirmed at your consultation because it depends on how many devices your material fills. Storage is billed yearly - you will be given the renewal date and the amount in writing before anything goes into the tank.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What cryopreservation sits alongside - including egg freezing, which has its own page.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "cryopreservation"),
    },

    faqHeading: "Cryopreservation in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "Are frozen embryos as good as fresh ones?", a: "With vitrification, yes - and in several situations frozen transfer performs better. Transferring into a uterus that has not just been through ovarian stimulation gives a more natural hormonal environment, which is why freeze-all cycles are standard after a strong response. The old concern about frozen embryos being weaker dates from slow-freezing methods that are no longer used." },
      { q: "How long can embryos be stored before they are no longer usable?", a: "Technically, vitrified embryos do not deteriorate measurably with time - storage duration itself is not the limiting factor. What governs it in practice is the consent you sign and the applicable regulations, which is why the storage period, its renewal and your options at the end are set out in writing before anything is frozen." },
      { q: "What happens to our embryos if we separate?", a: "This is exactly why the consent matters, and why it is signed at the Ahmedabad centre before anything is frozen rather than afterwards. Embryos are created from both partners' gametes and the consent document records what happens if circumstances change. It is an uncomfortable conversation to have at the start of treatment and a far worse one to have later, so we have it before freezing." },
      { q: "What does embryo and sperm storage cost in Ahmedabad?", a: "Sperm storage is ₹3,000 per storage device, and that figure is the same at all three Ahmedabad centres. Egg and embryo storage is also charged per device per year, and the rate is given to you in writing as part of the treatment estimate before anything is frozen rather than appearing at the first renewal. One practical point worth knowing: freezing and storage for all three centres happen at the Paldi laboratory. Material is not held at [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) or [Nikol](/locations/ahmedabad/nikol), and it is not moved between sites." },
      { q: "Does freezing damage the embryos?", a: "Vitrification causes very little damage - the great majority of good-quality blastocysts survive thawing intact. A small number do not survive, which is why the Paldi laboratory always tells you how many survived the thaw rather than only how many were stored." },
      { q: "Why would you freeze all the embryos instead of transferring one?", a: "Where the ovarian response has been strong, hormone levels at the end of stimulation make the uterus less receptive and raise the risk of hyperstimulation. Freezing everything and transferring in a later unstimulated cycle is both safer and usually more effective in that situation." },
      { q: "Can sperm be frozen before cancer treatment?", a: "Yes, and it should be arranged before treatment begins. It is quick, requires no procedure, and is the single most effective step a man can take to protect his fertility before chemotherapy or radiotherapy. Say when you call that treatment is already scheduled." },
      { q: "Can stored material be moved to another clinic?", a: "Transfer between licensed centres is possible and is arranged under controlled transport conditions with documentation at both ends. It is not something to arrange informally - the chain of custody and the consent both have to move with the material." },
    ],

    cta: {
      heading: "Discuss cryopreservation in Ahmedabad",
      subtitle: "What to freeze, how it is stored, and exactly what the consent covers - explained before anything is frozen.",
    },

    layout: {
      hero: "mosaic", why: "band", areas: "chips", centres: "rows", doctors: "rows",
      eligibility: "rail", process: "stepper", cost: "cards", siblings: "strip", whyBfi: "rows", videos: "grid",
      skin: 4,
      order: [
        "intro",
        "eligibility",
        "why",
        "whyBfi",
        "centres",
        "doctors",
        "process",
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

export function cryoMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "cryopreservation-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Cryopreservation",

    keywordTargets: [
      { term: "cryopreservation in mumbai", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "embryo freezing in mumbai", volume: 0 },
      { term: "frozen embryo transfer in mumbai", volume: 0, note: "The use case rather than the storage; the siblings block links to the FET page." },
      { term: "sperm freezing in mumbai", volume: 0 },
    ],

    meta: {
      title: "Cryopreservation in Mumbai | Embryo & Sperm Freezing, Storage",
      description:
        "Cryopreservation in Mumbai. Embryo and sperm freezing at the Ghatkopar laboratory, what storage involves, and how samples are handled across five centres.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Cryopreservation and Embryo Freezing in",
      h1Em: "Mumbai",
      lead:
        "All freezing and storage happens in one laboratory, at Ghatkopar. Knowing where your embryos physically are, and who can authorise anything to be done with them, matters more than most couples realise at the time.",
      badges: ["Single storage site at Ghatkopar", "Double-witnessed identification", "Consent documented", "Five centres for consultation"],
    },

    introHeading: "Cryopreservation in Mumbai - Where Your Embryos Are Stored and Who Controls Them",
    intro: [
      "Bavishi runs five centres across **Mumbai**, but there is one embryology laboratory, at Ghatkopar, and that is where every embryo and every frozen sample is stored. Consultations, scans and most monitoring happen wherever is nearest to you; freezing, storage and thawing happen in one place. That single-site arrangement is deliberate. Material that is split between locations, or moved for convenience, is material with more opportunities for error, and identification errors in an embryology laboratory are the one category of mistake that cannot be put right afterwards.",
      "Within the laboratory, every step involving identifiable material is double-witnessed - two people confirming the labelling at each transfer between vessels. Storage is in liquid nitrogen under continuous monitoring, with alarms on tank levels. None of this is unusual for a competent unit, and all of it is worth asking any clinic about before you store anything there, because the standards are not uniform. If you want to read further: [Egg Freezing: Your fertility time capsule](/blogs/egg-freezing-your-fertility-time-capsule).",
      "The second thing worth understanding is control. Stored embryos are created from both partners' gametes, and the consent document records who may authorise their use, transfer or disposal, what happens if the storage period ends, and what happens in the event of separation, death or unpaid storage fees. These are not questions most couples want to consider during a treatment cycle. They are considerably harder to answer years later, which is why they are covered before anything is frozen rather than afterwards. We explain it in full on our [Cryopreservation](/treatments/cryopreservation) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Cryopreservation Services Across the Mumbai Region",
      blurb: "Consultation and sample provision at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with all freezing and storage at the Ghatkopar laboratory.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "How Stored Material Is Handled in Mumbai",
      cards: [
        { title: "One laboratory, not five", body: "Every embryo and frozen sample is stored at [Ghatkopar](/locations/mumbai/ghatkopar). Material is not split between sites or moved for convenience, because each movement is an opportunity for error." },
        { title: "Double-witnessed at every step", body: "Two people verify identification at each transfer between vessels. It is the standard safeguard against the one error in embryology that cannot be corrected." },
        { title: "Continuous monitoring with alarms", body: "Liquid nitrogen levels and tank integrity are monitored continuously. Storage is a service with an ongoing obligation, not a one-off procedure." },
        { title: "Consent recorded before freezing", body: "Who can authorise use, transfer or disposal, and what happens on separation, death or unpaid fees. Settled in writing at the start." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for Cryopreservation",
      blurb: "Storage is a long-term contract, not a procedure. Worth knowing who holds it.",
      cards: [
        { icon: "award", title: "A long storage record behind us", points: ["Fertility since 1983 - in Mumbai since 2015", "You are trusting us with something irreplaceable, for years", "Track record is a reasonable thing to weigh"] },
        { icon: "lab", title: "Identification and storage by our own team", points: ["Labelling and witnessing under our own procedure", "Tanks monitored at Ghatkopar, not at a site you never see", "This is where storage usually goes wrong"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "Terms explained before you freeze", points: ["How long storage runs, and what happens if payment lapses", "What consent both partners must give", "Never a term discovered at the moment you need the material"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Cryopreservation and IVF Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "The freezing decision - what to store, at which stage, and whether to freeze everything - is made with the embryologist's assessment of the cycle in front of you rather than as a routine.",
    doctors: doctorsFor("mumbai", "Mumbai", "Cryopreservation"),

    eligibility: {
      heading: "When Cryopreservation Is Part of Treatment in Mumbai",
      intro: "Freezing forms part of the plan in these situations:",
      items: [
        "Surplus good-quality blastocysts after a fresh transfer",
        "A freeze-all cycle following a strong ovarian response",
        "Embryos undergoing genetic testing before transfer",
        "A thin lining or other reason to postpone transfer",
        "Sperm stored before chemotherapy, radiotherapy or vasectomy",
        "A partner travelling or unable to attend on egg collection day",
        "Sperm obtained by surgical retrieval",
        "Embryos stored with a second child in mind",
      ],
    },

    process: {
      heading: "The Cryopreservation Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Consult near home, freeze and store at Ghatkopar, with the consent settled before anything is preserved.",
      steps: [
        { title: "Consultation at your nearest centre", body: "Ghatkopar, Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi). What will be frozen, at what stage, and why." },
        { title: "The consent discussion", body: "Ownership, authorisation, storage duration and renewal, and what happens if circumstances change. Completed before freezing, not alongside it." },
        { title: "Collection and laboratory transfer", body: "Egg collection and embryo culture take place at Ghatkopar, so embryos are created and frozen in the same laboratory they will be stored in." },
        { title: "Vitrification with double witnessing", body: "Cryoprotectant, rapid cooling, and two-person verification of identity at each stage." },
        { title: "Monitored storage", body: "Liquid nitrogen tanks under continuous monitoring at Ghatkopar, with alarms and documented checks." },
        { title: "Thaw and use", body: "Warming and survival assessment before transfer or insemination, with the number that survived reported to you directly." },
      ],
    },
    cost: {
      heading: "Cryopreservation Cost in Mumbai",
      blurb:
        "Published figure, the same at all five Mumbai centres. Storage is a yearly commitment rather than a one-off procedure, so it is worth understanding how it is billed before anything is frozen.",
      bands: [
        { label: "Sperm freezing - one storage device", price: "₹3,000" },
      ],
      bandsNote:
        "Charged per storage device. Egg and embryo storage is also charged per device, and that figure is confirmed at your consultation because it depends on how many devices your material fills. Storage is billed yearly - you will be given the renewal date and the amount in writing before anything goes into the tank.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "What stored embryos are eventually used for, and the related preservation options.",
      items: siblingsFor("mumbai", "Mumbai", "cryopreservation"),
    },

    faqHeading: "Cryopreservation in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "Where exactly are my embryos stored?", a: "At the Ghatkopar laboratory. All freezing and storage for the Mumbai centres happens there - material is not held at [Thane](/locations/mumbai/thane), Vile Parle, Borivali or Vashi, and it is not moved between sites. Consultations and scans happen wherever suits you; storage is in one place by design." },
      { q: "Who can authorise anything to be done with stored embryos?", a: "The consent document specifies it, and because embryos are created from both partners' gametes, authorisation generally requires both. That is also why the document covers what happens on separation or death - questions that are far easier to settle before freezing than years afterwards." },
      { q: "What happens if we stop paying the storage fee?", a: "The consent sets out the consequences and the notice you would receive first. Nothing happens silently or by default: you are contacted before any storage period ends or lapses, so the decision to continue, use or discontinue is always an active one." },
      { q: "Can I move my embryos to another clinic?", a: "Yes, between licensed centres, under controlled transport conditions with documentation at both ends. The consent and the chain of custody move with the material. It is arranged formally rather than informally." },
      { q: "Is a frozen embryo transfer less likely to work?", a: "No. With vitrification, frozen transfer performs comparably to fresh, and in several situations better - particularly after a strong ovarian response, where the hormone levels at the end of stimulation make the uterus less receptive." },
      { q: "Do I have to travel to Ghatkopar for everything?", a: "No. Consultations, scans and cycle monitoring run at whichever centre is nearest to you. Egg collection, embryo culture, freezing, storage and thawing are at Ghatkopar - typically a small number of visits rather than the whole cycle." },
      { q: "Should we freeze all the good blastocysts, or only one or two?", a: "All the good-quality ones that develop. There is no benefit in discarding viable blastocysts, and having several stored means a second or third transfer attempt - and possibly a second child - without another stimulation cycle." },
      { q: "We are moving abroad. What happens to embryos stored in Mumbai?", a: "Storage continues and the consent stays in force - distance does not end it, and you are contacted before any storage period lapses, which is why keeping a current address and email with us matters more than people expect. If you want the material moved, transfer between licensed centres, including internationally, is possible under controlled transport conditions with documentation at both ends. It takes time to arrange, and the consent and chain of custody move with the material, so start that conversation well before you leave rather than after you have gone." },
    ],

    cta: {
      heading: "Discuss cryopreservation in Mumbai",
      subtitle: "What will be frozen, where it is stored, and who controls it - settled in writing before anything is preserved.",
    },

    layout: {
      hero: "overlap", why: "band", areas: "grouped", centres: "feature", doctors: "tiles",
      eligibility: "checklist", process: "cards", cost: "panel", siblings: "strip", whyBfi: "panel", videos: "carousel",
      skin: 5,
      order: [
        "intro",
        "eligibility",
        "cost",
        "process",
        "doctors",
        "whyBfi",
        "why",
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

export function cryoSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "cryopreservation-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Cryopreservation",

    keywordTargets: [
      { term: "cryopreservation in surat", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "sperm freezing in surat", volume: 0, note: "The strongest practical indication here - the diamond and textile workforce includes many men working away from Surat." },
      { term: "embryo freezing in surat", volume: 0 },
      { term: "sperm banking before chemotherapy", volume: 0, note: "Urgent indication; carried by the eligibility and process sections." },
    ],

    meta: {
      title: "Cryopreservation in Surat | Sperm & Embryo Freezing at Lal Darwaja",
      description:
        "Cryopreservation in Surat at Lal Darwaja. Sperm freezing for men working away or before cancer treatment, embryo freezing, and how storage and consent work.",
    },

    hero: {
      eyebrow: "Cryopreservation in Surat",
      h1: "Sperm and Embryo Freezing in",
      h1Em: "Surat",
      lead:
        "A treatment cycle should not fail because the husband is working in another city on the day of egg collection. Freezing a sample in advance removes that risk entirely, and it takes one visit.",
      badges: ["Lal Darwaja centre", "One visit to store a sample", "Urgent storage before cancer treatment", "Vitrification"],
    },

    introHeading: "Cryopreservation in Surat - Sperm Freezing When Timing Cannot Be Guaranteed",
    intro: [
      "A great many men in and around **Surat** work to schedules they do not control - postings in other cities, shifts in the diamond and textile units, travel that is fixed weeks ahead. Egg collection, by contrast, happens on a day determined by the woman's follicles, usually confirmed only forty-eight hours in advance. The two do not always coincide, and a cycle that reaches egg collection without a fresh sample is a cycle in difficulty.",
      "Freezing a sample beforehand removes the problem completely. It takes a single visit to the Lal Darwaja centre, needs no procedure, and the stored sample is available whenever the cycle requires it. It is routinely arranged for men who travel, for men who find producing a sample to order on the day stressful - which is commoner than most people admit and affects sample quality - and for men whose counts fluctuate, where a good sample is worth securing when it appears. Related reading: [Egg freezing: Preserving your fertility for the future](/blogs/egg-freezing-preserving-your-fertility-for-the-future).",
      "The other use is urgent and more serious. Chemotherapy and radiotherapy frequently damage sperm production, sometimes permanently. Sperm freezing before treatment begins is quick, requires no intervention, and is the single most effective step a man can take to protect his fertility - yet it is regularly not mentioned until treatment has already started, by which point the opportunity has gone. If cancer treatment is scheduled, say so when you call and the storage will be arranged within days. Full detail sits on our [Cryopreservation](/treatments/cryopreservation) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Cryopreservation Services Across Surat",
      blurb: "Consultation, sample provision, freezing and storage at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Why Freezing a Sample in Advance Is Worth It",
      cards: [
        { title: "The cycle no longer depends on one day", body: "Egg collection is scheduled by the follicles, not by anyone's work calendar. A stored sample means travel, a posting or a shift cannot derail a cycle." },
        { title: "Performance pressure on the day is real", body: "Producing a sample to order in a clinic, on the one day it matters, affects quality for a significant number of men. A sample frozen calmly in advance removes that entirely." },
        { title: "A good sample is worth securing when it appears", body: "Where counts fluctuate, freezing a sample that comes back well gives something dependable to fall back on if the next one does not." },
        { title: "Before cancer treatment, it is urgent", body: "Chemotherapy and radiotherapy can permanently damage sperm production. Storage takes one visit and must happen before treatment starts." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for Cryopreservation",
      blurb: "Storage is a long-term contract, not a procedure. Worth knowing who holds it.",
      cards: [
        { icon: "award", title: "A long storage record behind us", points: ["Fertility since 1983 - in Surat since 2019", "You are trusting us with something irreplaceable, for years", "Track record is a reasonable thing to weigh"] },
        { icon: "lab", title: "Identification and storage by our own team", points: ["Labelling and witnessing under our own procedure", "Tanks monitored at Lal Darwaja, not at a site you never see", "This is where storage usually goes wrong"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of cryopreservation"] },
        { icon: "shield", title: "Terms explained before you freeze", points: ["How long storage runs, and what happens if payment lapses", "What consent both partners must give", "Never a term discovered at the moment you need the material"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Cryopreservation and Male Fertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "Sperm storage is usually arranged alongside a semen analysis, so the sample is assessed as well as frozen and you know what has actually been banked.",
    doctors: doctorsFor("surat", "Surat", "Cryopreservation"),

    eligibility: {
      heading: "Who Should Store a Sample in Surat",
      intro: "Freezing in advance is worth arranging in these situations:",
      items: [
        "Working away from Surat, or travelling unpredictably during treatment",
        "Shift work that cannot be rearranged at two days' notice",
        "Chemotherapy or radiotherapy scheduled",
        "A vasectomy planned",
        "Difficulty producing a sample on demand at previous attempts",
        "A semen analysis with fluctuating counts",
        "Sperm obtained by surgical retrieval (PESA, TESA or TESE)",
        "Surplus good-quality embryos after a fresh transfer",
      ],
    },

    process: {
      heading: "The Cryopreservation Process at Bavishi Fertility Institute, Surat",
      blurb: "One visit, an assessment, freezing, and storage under monitoring until the cycle needs it.",
      steps: [
        { title: "Booking and basic screening", body: "A short appointment at Lal Darwaja, with the infection screening required before anything is stored. Urgent cases before cancer treatment are seen within days." },
        { title: "Sample provision and analysis", body: "The sample is assessed as well as frozen - count, motility and morphology - so you know what has actually been stored rather than just that something has." },
        { title: "The consent", body: "How long it is stored, who may authorise its use, and what happens if circumstances change. Completed before freezing." },
        { title: "Freezing and labelling", body: "Cryoprotectant added, the sample divided into several vials where volume allows, and each vial identified and double-checked." },
        { title: "Monitored storage", body: "Liquid nitrogen storage with continuous monitoring. You are contacted before any storage period ends rather than it lapsing by default." },
        { title: "Thawing when the cycle needs it", body: "Thawed and assessed on the day of egg collection or insemination. Having several vials stored means more than one attempt is possible." },
      ],
    },
    cost: {
      heading: "Cryopreservation Cost in Surat",
      blurb:
        "Published figure, the same at the Lal Darwaja centre. Storage is a yearly commitment rather than a one-off procedure, so it is worth understanding how it is billed before anything is frozen.",
      bands: [
        { label: "Sperm freezing - one storage device", price: "₹3,000" },
      ],
      bandsNote:
        "Charged per storage device. Egg and embryo storage is also charged per device, and that figure is confirmed at your consultation because it depends on how many devices your material fills. Storage is billed yearly - you will be given the renewal date and the amount in writing before anything goes into the tank.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What stored samples and embryos are used for, and the related preservation options.",
      items: siblingsFor("surat", "Surat", "cryopreservation"),
    },

    faqHeading: "Cryopreservation in Surat - Frequently Asked Questions",
    faqs: [
      { q: "My husband works outside Surat. Can he freeze a sample in advance?", a: "Yes, and it is one of the commonest reasons we arrange it. It takes a single visit to Lal Darwaja, requires no procedure, and means the cycle is not dependent on him being in the city on a day that is only confirmed about forty-eight hours beforehand." },
      { q: "Does freezing reduce sperm quality?", a: "Some motility is lost on thawing - that is expected and accounted for. Where the sample is reasonable to begin with, enough survives for IUI or IVF, and for [ICSI](/treatments/icsi) only a very small number of sperm is needed. The analysis done at freezing tells us what to expect." },
      { q: "How long can frozen sperm be kept?", a: "Frozen in liquid nitrogen, samples do not deteriorate measurably with time. The practical limit is the storage period in your consent and the applicable regulations, which are explained before freezing, with contact before any period ends." },
      { q: "I start chemotherapy soon. How quickly can sperm freezing be done in Surat?", a: "Within days. Say when you call that cancer treatment is scheduled and the appointment is prioritised rather than placed in the routine queue. It requires one visit to Lal Darwaja and no procedure, and it should happen before the first cycle of treatment rather than after." },
      { q: "How many samples should be frozen?", a: "More than one where time allows, usually with two or three days between them. Each sample can be divided into several vials, and having more stored means more than one attempt is possible without needing a fresh sample." },
      { q: "Can sperm retrieved surgically be frozen?", a: "Yes, and it is standard practice. Sperm obtained by PESA, TESA, TESE or micro-TESE is frozen so that a single retrieval can serve more than one cycle, rather than repeating the procedure each time." },
      { q: "How many storage devices will my sample be split into, and what does that mean annually?", a: "Storage is charged at ₹3,000 per storage device, so the number of devices is the figure that actually determines what you pay each year - and it is worth settling at the start rather than discovering later. A single sample is often divided across more than one device precisely so that more than one attempt is possible; that is a deliberate choice, not an accident, and we tell you how many are being used and what it means annually before anything is frozen." },
      { q: "What happens to the sample if we no longer need it?", a: "It is discarded on your written instruction, or kept if you prefer. The decision is yours alone and it is never taken by default: Lal Darwaja contacts you before any storage period ends, so continuing or stopping is always an active choice rather than something that happens because a date passed." },
    ],

    cta: {
      heading: "Arrange sperm or embryo freezing in Surat",
      subtitle: "One visit to Lal Darwaja. If chemotherapy or radiotherapy is already scheduled, say so when you call - those appointments are prioritised.",
    },

    layout: {
      hero: "rule", why: "band", areas: "band", centres: "mapCards", doctors: "grid",
      eligibility: "split", process: "timeline", cost: "table", siblings: "strip", whyBfi: "cards", videos: "tint",
      skin: 6,
      order: [
        "intro",
        "eligibility",
        "centres",
        "whyBfi",
        "doctors",
        "process",
        "why",
        "cost",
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
