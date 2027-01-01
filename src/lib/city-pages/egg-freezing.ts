/* =====================================================================
 * Egg freezing × city pages.
 * ---------------------------------------------------------------------
 * Clear, measurable opportunity. Nov 2026 city report, Ahmedabad:
 *   "egg freezing in ahmedabad"            140/mo, avg position 18.5
 *   "fertility preservation in ahmedabad"  140/mo, no page of ours ranks
 *   "egg freezing treatment in ahmedabad"   90/mo, avg position 15.7
 *   "egg freezing cost in ahmedabad"        10/mo
 * Keyword Planner Dec 2026, Mumbai:
 *   "egg freezing cost in mumbai" 140/mo, "egg freezing in mumbai" 70/mo,
 *   "egg freezing cost mumbai" 110/mo, "cost of freezing eggs in mumbai" 30/mo
 *
 * Note the Mumbai pattern: cost intent outweighs everything else, and the
 * clinic's 17 Dec 2026 sheet DOES publish freezing figures. The Mumbai
 * page therefore carries the cost section; Ahmedabad and Surat lead on
 * other angles so the three are not three versions of a price list.
 *
 * Per-city angle:
 *   Ahmedabad - the age-and-numbers question. How many eggs, at what age,
 *     for what realistic chance. Written for the woman deciding whether
 *     it is worth doing at all.
 *   Mumbai - cost and logistics, because that is the search intent, plus
 *     the storage and consent detail nobody explains.
 *   Surat - medical preservation before cancer treatment and before
 *     ovarian surgery, which is the under-served half of this topic.
 *
 * Egg freezing is also governed by the ART (Regulation) Act 2021 -
 * eligibility and storage consent language is kept factual and does not
 * state age limits as legal fact, pending the clinic's compliance review.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function eggFreezingAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "egg-freezing-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Egg Freezing",

    keywordTargets: [
      { term: "egg freezing in ahmedabad", volume: 140, note: "GSC 22 Sep-20 Dec 2026: 71 impressions, 1 click, avg position 20.4." },
      { term: "egg freezing treatment in ahmedabad", volume: 90, note: "GSC 22 Sep-20 Dec 2026: 59 impressions, 0 clicks, avg position 19.6. The page slug carries this exact phrase." },
      { term: "fertility preservation in ahmedabad", volume: 140, note: "GSC 22 Sep-20 Dec 2026: 104 impressions, 0 clicks, avg position 12.0. Highest-impression city term on this topic and still below the fold." },
      { term: "egg freezing cost in ahmedabad", volume: 10, note: "GSC 22 Sep-20 Dec 2026: 13 impressions, avg position 8.8 - the best-placed egg freezing term we hold." },
    ],

    meta: {
      title: "Egg Freezing in Ahmedabad | Fertility Preservation & Costs",
      description:
        "Egg freezing in Ahmedabad at Bavishi Fertility Institute. How many eggs you actually need at your age, what the realistic chance of a baby is, and whether it is worth doing now.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Egg Freezing and Fertility Preservation in",
      h1Em: "Ahmedabad",
      lead:
        "Freezing eggs buys time, but how much time depends almost entirely on your age at freezing and how many eggs are stored. Those two numbers decide whether this is worth doing - and they should be on the table before you commit.",
      badges: ["Age-adjusted egg targets", "Realistic success figures", "Vitrification", "Paldi · SBR · Nikol"],
    },

    introHeading: "How Many Eggs Do You Need to Freeze at Your Age?",
    intro: [
      "Egg freezing stops the clock on the eggs collected, not on the ovary. An egg frozen at thirty stays a thirty-year-old egg however long it is stored, which is the whole point. But a single frozen egg is not a baby: some do not survive thawing, some do not fertilise, some fertilise and do not develop. The chain of attrition is well documented, and it means the useful question is never 'can I freeze my eggs' but 'how many, at what age, for what realistic chance'.",
      "Broadly, published data suggests that a woman freezing in her early thirties needs somewhere in the region of fifteen to twenty mature eggs for a reasonable likelihood of one live birth, and that the number required rises steeply after thirty-five while the number obtainable per cycle falls. That combination is why age at freezing matters more than any other factor, and why we will tell a woman of twenty-nine with a good reserve that one cycle may be enough, and a woman of thirty-nine with a low count that two or three may still not reach a useful total. We cover this in more depth here: [The relationship between Egg freezing and Future IVF success rates](/blogs/the-relationship-between-egg-freezing-and-future-ivf-success-rates).",
      "Bavishi Fertility Institute has run in **Ahmedabad** since 1998, and the first egg freezing consultation here is largely arithmetic. AMH, antral follicle count and your age give an expected yield per cycle. From that we can say how many cycles are likely to be needed to reach a sensible target, what that means in time and cost, and - occasionally - that freezing is not the right use of your money. We would rather say that at the first visit than after the second cycle. See our [Egg Freezing](/treatments/egg-freezing) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Fertility Preservation Across Ahmedabad",
      blurb: "Consultation, AMH testing and stimulation monitoring at Paldi, Sindhu Bhavan Road or Nikol, with egg collection and vitrification at the Paldi laboratory.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "What Is the Ideal Age Window for Freezing Eggs?",
      cards: [
        { title: "The target number comes first", body: "Before anything is booked, we work out how many mature eggs you need for a reasonable chance at your age, and how many cycles that is likely to take. Freezing eight eggs at thirty-eight is not a plan, it is a deposit." },
        { title: "Expected yield is estimated honestly", body: "AMH and antral follicle count give a realistic expectation per cycle. Where that number is low, we say so before you pay for the first one rather than after." },
        { title: "Vitrification, not slow freezing", body: "Flash-freezing avoids the ice crystal damage that made older methods unreliable. Survival rates after thawing are substantially better, and it is the only method used here." },
        { title: "We will tell you if it is not worth it", body: "For some women - particularly those with a very low reserve in their forties - the expected yield does not justify the cost. That conversation happens at the first visit." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for Egg Freezing in Ahmedabad",
      blurb: "You are buying a promise years in advance. These are reasons to buy it from a unit that will still be here.",
      cards: [
        { icon: "award", title: "A unit that has stored material for decades", points: ["Fertility since 1983 - in Ahmedabad since 1998", "Freezing eggs is a promise about the future", "The age and stability of the unit is fair to ask about"] },
        { icon: "lab", title: "Vitrification by our own embryologists", points: ["Survival after thaw depends on how the egg was frozen", "Vitrification and storage both at Paldi", "Storage conditions monitored, not assumed"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same egg freezing protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "We say when freezing is not worth it", points: ["At some ages the likely egg count does not justify the cost", "You hear that before you pay, not after cycle one", "How many cycles you need is stated at the first visit"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Fertility Preservation Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "An egg freezing consultation is mostly about numbers and timing rather than treatment. The specialists here will give you the expected yield and the realistic chance before any cycle is booked.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Egg Freezing"),

    eligibility: {
      heading: "Who Should Consider Egg Freezing in Ahmedabad?",
      intro: "Egg freezing is worth a consultation in these situations:",
      items: [
        "Not in a position to conceive for several years and aged under about 35",
        "A low AMH result at any age under 38",
        "A family history of early menopause",
        "About to start chemotherapy or radiotherapy",
        "Planned ovarian surgery, particularly for endometriomas",
        "Endometriosis diagnosed with falling [ovarian reserve](/treatments/ovarian-reserve)",
        "A medical condition requiring treatment that affects fertility",
        "Wanting an accurate picture of your reserve before deciding either way",
      ],
    },

    process: {
      heading: "The Egg Freezing Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Work out the target, estimate the yield, then stimulate, collect and vitrify.",
      steps: [
        { title: "Reserve testing and the arithmetic", body: "AMH and a day 2 to 5 antral follicle count. These, with your age, give both the target number of eggs and the expected yield per cycle - the two figures the decision rests on." },
        { title: "The honest projection", body: "How many cycles are likely to be needed, what the realistic chance of a live birth from the stored eggs would be, and what it will cost in total. Before anything is booked." },
        { title: "Stimulation", body: "Around nine to twelve days of injections, with three or four monitoring scans. Dose matched to your follicle count rather than maximised." },
        { title: "Trigger and egg collection", body: "A short procedure under sedation, usually around thirty-six hours after the trigger injection. Most women return to normal activity the next day." },
        { title: "Vitrification and storage", body: "Only mature eggs are frozen - immature ones are not usable. You are told how many mature eggs were actually stored, not how many follicles were seen." },
        { title: "Review against the target", body: "If the stored number falls short of what your age requires, a further cycle is discussed straight away while your reserve is at its current level rather than a year later." },
      ],
    },
    cost: {
      heading: "Egg Freezing Cost in Ahmedabad",
      blurb:
        "Published figure, the same at all three Ahmedabad centres. Egg freezing is the one fertility decision people make years before they need it, so you should see the number before you book a consultation.",
      bands: [
        { label: "Egg freezing cycle - procedure and monitoring", price: "₹1,15,000" },
      ],
      bandsNote:
        "Covers the stimulation medication, the monitoring scans and the egg collection itself. Yearly storage is charged separately, per device, once the eggs are frozen. If your reserve means more than one cycle is needed to bank a sensible number of eggs, each cycle is charged again - we will tell you at the first visit how many cycles are likely, rather than after the first one.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What sits alongside fertility preservation, and what the stored eggs are eventually used for.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "cryopreservation"),
    },

    faqHeading: "Egg Freezing in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "How many eggs do I need to freeze?", a: "It depends almost entirely on your age at freezing. Published data suggests roughly fifteen to twenty mature eggs give a reasonable chance of one live birth for a woman in her early thirties, with the requirement rising substantially after thirty-five. We calculate your target before the first cycle at the Ahmedabad consultation, because freezing a number that cannot realistically produce a baby is the commonest disappointment in this area." },
      { q: "What is the best age to freeze eggs?", a: "Late twenties to early thirties, where both quality and yield are still good. It remains worth considering into the late thirties, but each year raises the number of eggs required and lowers the number obtainable per cycle - so the arithmetic gets harder from both directions at once." },
      { q: "What are the real success rates for frozen eggs?", a: "The figure that matters is the chance of a live birth from the eggs you actually store, not the survival rate of a thawed egg. Roughly nine in ten vitrified eggs survive thawing, but survival is not a baby: of those that survive, a proportion fertilise, fewer reach blastocyst, and fewer still implant. That is why your age at freezing and the number stored dominate the outcome, and why we give you a figure calculated from your own reserve and age rather than a clinic-wide percentage that describes somebody else." },
      { q: "What does egg freezing cost in Ahmedabad?", a: "The egg freezing cycle is ₹1,15,000 - that covers the stimulation medication, the monitoring scans and the egg collection itself - and the figure is the same at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol). Yearly storage is charged separately, per storage device, once the eggs are frozen. If your reserve means more than one cycle is likely to be needed to reach a useful stored total, we say so before you start rather than after the first cycle, because the real cost of egg freezing is the number of cycles, not the price of one." },
      { q: "How many visits and how much time off does egg freezing need in Ahmedabad?", a: "A reserve assessment visit first, then three or four short monitoring scans across roughly two weeks, then the collection. The injections are self-administered at home in the evening. Only the collection needs the [Paldi](/locations/ahmedabad/paldi) laboratory and a few hours including sedation; the scans can be done at whichever of the three centres is nearest, and most women fit them in before work. Realistically it is one day away from work, not a fortnight." },
      { q: "How long can eggs be stored?", a: "Vitrified eggs do not deteriorate measurably with storage time; an egg stored for eight years is essentially the same as one stored for one. Storage duration is governed by regulation and by the consent you sign, which is explained and renewed rather than left open-ended." },
      { q: "Can I freeze embryos instead?", a: "If you have a partner and are certain about using his sperm, embryos have slightly better outcomes per unit stored because the fertilisation step has already succeeded. The trade-off is legal and personal: embryos require both partners' consent for later use, eggs remain yours alone. For most single women, eggs are the right choice." },
      { q: "Will freezing eggs now reduce my chances of conceiving naturally later?", a: "No. The cycle collects eggs that were recruited that month and would otherwise have been lost. It does not consume future reserve or bring menopause forward." },
    ],

    cta: {
      heading: "Book an egg freezing consultation in Ahmedabad",
      subtitle: "Reserve testing, your target egg number and an honest projection of what the stored eggs would be worth - before any cycle is booked.",
    },

    layout: {
      hero: "ledger", why: "splitList", areas: "chips", centres: "mapCards", doctors: "rows",
      eligibility: "checklist", process: "stepper", cost: "table", siblings: "strip", whyBfi: "cards", videos: "grid",
      skin: 7,
      order: [
        "intro",
        "process",
        "cost",
        "centres",
        "eligibility",
        "doctors",
        "why",
        "whyBfi",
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

export function eggFreezingMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "egg-freezing-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Egg Freezing",

    keywordTargets: [
      { term: "egg freezing cost in mumbai", volume: 140, note: "Keyword Planner Dec 2026. GSC 22 Sep-20 Dec 2026 shows 'best egg freezing clinic mumbai' at 45 impressions, avg position 31.0 - Mumbai is unranked on this topic." },
      { term: "egg freezing cost mumbai", volume: 110 },
      { term: "egg freezing in mumbai", volume: 70 },
      { term: "cost of freezing eggs in mumbai", volume: 30 },
    ],

    meta: {
      title: "Egg Freezing Cost in Mumbai | What You Pay and What You Get",
      description:
        "Egg freezing in Mumbai across five Bavishi centres. What the cycle, the medication and the annual storage actually cost, and what number of eggs that money needs to buy.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Egg Freezing Cost and Treatment in",
      h1Em: "Mumbai",
      lead:
        "Most people researching egg freezing in Mumbai are researching the price. The figure that matters, though, is cost per useful egg - because a cheap cycle that stores six eggs at thirty-seven has bought very little.",
      badges: ["Itemised estimate before booking", "Five centres across Mumbai", "Storage costs stated up front", "Ghatkopar laboratory"],
    },

    introHeading: "Egg Freezing in Mumbai - Who It Is For and When",
    intro: [
      "Egg freezing is quoted in three parts and comparing clinics on one of them is how people get caught out. There is the cycle itself - monitoring, egg collection, the laboratory work and vitrification. There is the medication, which varies substantially between women because the dose depends on your ovarian reserve. And there is storage, charged annually for as long as the eggs are kept. A headline price covering only the first of those is not comparable with one covering all three.",
      "The more useful number is cost per mature egg stored, and then cost per realistic chance of a baby. A cycle that produces eighteen mature eggs in a woman of thirty-one has achieved something close to a complete answer. The same cycle producing six eggs in a woman of thirty-eight has not, and a second and third cycle will be needed before the stored total means anything. That is why the reserve testing comes before the quote here, not after - the honest estimate depends on what your ovaries are likely to produce. If you want to read further: [Egg Freezing: Your fertility time capsule](/blogs/egg-freezing-your-fertility-time-capsule).",
      "Practically, **Mumbai** makes this easier than most cities. Stimulation monitoring needs three or four short scans across about ten days, and those run at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi), whichever is nearest to you. Only the egg collection and the vitrification need the embryology laboratory at Ghatkopar - one visit rather than four across the city, which matters a great deal when you are fitting a cycle around work. We explain it in full on our [Egg Freezing](/treatments/egg-freezing) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Egg Freezing Across the Mumbai Region",
      blurb: "Consultation, reserve testing and stimulation monitoring at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with egg collection and vitrification at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "What the Egg Freezing Price Includes",
      cards: [
        { title: "Three components, quoted separately", body: "Cycle, medication and annual storage. Each is stated on its own so you can compare like with like rather than against a headline figure that excludes two of the three." },
        { title: "Medication is estimated after reserve testing", body: "The dose depends on your antral follicle count, and so does the medication bill. Quoting it before the scan would be a guess." },
        { title: "Cost per useful egg, not cost per cycle", body: "We will tell you how many eggs your age requires and how many cycles that is likely to take, so the total is visible before you start rather than after the first." },
        { title: "Storage is a recurring cost and is stated as one", body: "Annual storage continues for as long as the eggs are kept. It is included in the projection rather than discovered on the first renewal notice." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for Egg Freezing",
      blurb: "You are buying a promise years in advance. These are reasons to buy it from a unit that will still be here.",
      cards: [
        { icon: "award", title: "A unit that has stored material for decades", points: ["Fertility since 1983 - in Mumbai since 2015", "Freezing eggs is a promise about the future", "The age and stability of the unit is fair to ask about"] },
        { icon: "lab", title: "Vitrification by our own embryologists", points: ["Survival after thaw depends on how the egg was frozen", "Vitrification and storage both at Ghatkopar", "Storage conditions monitored, not assumed"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "We say when freezing is not worth it", points: ["At some ages the likely egg count does not justify the cost", "You hear that before you pay, not after cycle one", "How many cycles you need is stated at the first visit"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Egg Freezing Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "The consultation covers the arithmetic as much as the medicine: expected yield, target number, number of cycles and the full cost of reaching it.",
    doctors: doctorsFor("mumbai", "Mumbai", "Egg Freezing"),

    eligibility: {
      heading: "Who Should Consider Egg Freezing in Mumbai",
      intro: "A consultation is worth booking in these situations:",
      items: [
        "Postponing pregnancy for career or personal reasons, aged under about 35",
        "A low AMH result at any age under 38",
        "A family history of early menopause",
        "Endometriosis, particularly with an endometrioma present",
        "Planned ovarian surgery of any kind",
        "About to begin chemotherapy or radiotherapy",
        "Single and wanting to keep options open without a partner's involvement",
        "Wanting an accurate reserve assessment before deciding whether to freeze",
      ],
    },

    process: {
      heading: "The Egg Freezing Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Test, quote, stimulate near home, collect at Ghatkopar, store.",
      steps: [
        { title: "Reserve testing", body: "AMH and a day 2 to 5 antral follicle count at your nearest centre. These determine both the expected yield and the medication dose, and therefore the cost." },
        { title: "An itemised estimate", body: "Cycle, medication and annual storage, with the number of cycles likely to be needed to reach a useful stored total. Given before anything is booked." },
        { title: "Stimulation with monitoring near you", body: "Around nine to twelve days of injections with three or four short scans at Ghatkopar, Thane, Vile Parle, Borivali or Vashi - whichever suits your commute." },
        { title: "Trigger and collection at Ghatkopar", body: "A single visit to the laboratory centre, under sedation, lasting fifteen to twenty minutes. Most women return to work the next day." },
        { title: "Vitrification and the real number", body: "Only mature eggs are frozen. You are told how many mature eggs went into storage rather than how many follicles were counted on the scan." },
        { title: "Decision on further cycles", body: "Measured against the target for your age. Where the total falls short, a second cycle is best done promptly rather than a year later." },
      ],
    },
    cost: {
      heading: "Egg Freezing Cost in Mumbai",
      blurb:
        "Published figure, the same at all five Mumbai centres. Egg freezing is the one fertility decision people make years before they need it, so you should see the number before you book a consultation.",
      bands: [
        { label: "Egg freezing cycle - procedure and monitoring", price: "₹1,15,000" },
      ],
      bandsNote:
        "Covers the stimulation medication, the monitoring scans and the egg collection itself. Yearly storage is charged separately, per device, once the eggs are frozen. If your reserve means more than one cycle is needed to bank a sensible number of eggs, each cycle is charged again - we will tell you at the first visit how many cycles are likely, rather than after the first one.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "What sits alongside egg freezing, and what the eggs are eventually used for.",
      items: siblingsFor("mumbai", "Mumbai", "cryopreservation"),
    },

    faqHeading: "Egg Freezing Cost in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "How much does egg freezing cost in Mumbai, and what is included?", a: "₹1,15,000 covers the cycle itself: the stimulation medication, the monitoring scans and the egg collection. The figure is the same at Ghatkopar, Thane, Vile Parle, Borivali and Vashi. What it does not cover is annual storage, which is charged per device for as long as the eggs are kept - and it does not assume that one cycle will be enough. Whether it is depends on your antral follicle count, which is why the reserve test comes before the estimate rather than after it." },
      { q: "If the cycle price is published, why do you still want me to test first?", a: "Because the published figure prices a cycle, and what you are actually buying is a stored total large enough to be useful. A woman of thirty with a good follicle count may reach that in one cycle. A woman of thirty-eight, or one with a low AMH, frequently will not - and two cycles at ₹1,15,000 is a materially different decision from one. The reserve test takes a single short visit and turns a price into a budget." },
      { q: "Is storage charged every year?", a: "Yes. Storage is an annual charge for as long as the eggs are kept, and it is included in the projection we give you at the start rather than appearing later. If you decide not to continue storage, that decision is yours and is made on the record." },
      { q: "I am 38. Is it too late to freeze my eggs in Mumbai?", a: "Not automatically, but the arithmetic is harder from both directions: the number of eggs needed for a reasonable chance rises after thirty-five, while the number obtainable per cycle falls. We would run the reserve test, tell you the expected yield per cycle and the target total, and then say plainly whether we think freezing is worth your money. For some women at thirty-eight the honest advice is to try to conceive now rather than store eggs for later, and we will give that advice if it is what the numbers show." },
      { q: "Can I do the egg freezing scans near my home in Mumbai?", a: "Yes, and most people do. Monitoring runs at Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Only the egg collection and vitrification need the Ghatkopar laboratory, so there is one cross-city trip rather than four." },
      { q: "Can I freeze my eggs while working full time without anyone knowing?", a: "In practice, yes. The injections are self-administered at home in the evening, the monitoring scans are short and run at whichever centre is nearest you, and only the collection day needs leave. Nothing about the process requires an explanation to an employer. It is among the commonest questions we are asked by women in their early thirties in Mumbai, and the answer is a reassuring one." },
      { q: "Is freezing embryos cheaper than freezing eggs?", a: "The cycle cost is similar; fertilisation adds a laboratory step. Embryos have modestly better outcomes per unit stored because fertilisation has already succeeded, but they require both partners' consent for later use. Eggs remain yours alone, which is usually the deciding factor rather than the price." },
      { q: "What happens if I never use the eggs?", a: "Many women do not - they conceive naturally, or decide against it. The eggs can be discarded, or in some circumstances donated, according to the consent you sign. Nothing happens to them without your instruction, and storage simply continues until you decide." },
    ],

    cta: {
      heading: "Get an itemised egg freezing estimate in Mumbai",
      subtitle: "Reserve tested at your nearest centre, then a full quote - cycle, medication and storage - with the number of cycles your age actually requires.",
    },

    layout: {
      hero: "answer", why: "splitList", areas: "grouped", centres: "rows", doctors: "tiles",
      eligibility: "split", process: "cards", cost: "cards", siblings: "strip", whyBfi: "rows", videos: "carousel",
      skin: 8,
      order: [
        "intro",
        "process",
        "doctors",
        "whyBfi",
        "centres",
        "why",
        "eligibility",
        "cost",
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

export function eggFreezingSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "egg-freezing-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Egg Freezing",

    keywordTargets: [
      { term: "egg freezing in surat", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "fertility preservation before chemotherapy", volume: 0, note: "The medical half of this topic, which almost no city page covers. Carried by the eligibility and process sections." },
      { term: "egg freezing treatment in surat", volume: 0 },
      { term: "egg freezing cost in surat", volume: 0 },
    ],

    meta: {
      title: "Egg Freezing in Surat | Fertility Preservation Before Treatment",
      description:
        "Egg freezing and fertility preservation in Surat at Lal Darwaja - including urgent preservation before chemotherapy, radiotherapy or ovarian surgery.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "Egg Freezing and Fertility Preservation in",
      h1Em: "Surat",
      lead:
        "Some women freeze eggs because they are not ready. Others freeze them because treatment starting in two weeks will damage the ovary permanently. The second group has no time to spare, and that is the part of this service most often missed.",
      badges: ["Lal Darwaja centre", "Urgent preservation before cancer treatment", "Random-start protocols", "Vitrification"],
    },

    introHeading: "Fertility Preservation in Surat - Before Cancer Treatment or Ovarian Surgery",
    intro: [
      "Chemotherapy and radiotherapy damage the ovary. How much depends on the agent, the dose and the woman's age, but for many regimens the loss is substantial and permanent, and for some it means menopause within months of treatment. Pelvic radiotherapy affects both the ovaries and the uterus. Ovarian surgery - particularly repeated surgery for endometriomas - removes healthy tissue along with the diseased part. In every one of those situations, the window to preserve fertility is before treatment starts, and it is usually narrow.",
      "The obstacle is almost never medical. It is that nobody raises it. A woman of thirty diagnosed with breast cancer in **Surat** is understandably focused on the cancer, and the oncology team is focused on starting treatment. Fertility is often mentioned, if at all, after the first cycle of chemotherapy - by which point the opportunity has gone. An [egg freezing](/treatments/egg-freezing) cycle takes roughly two weeks, and modern random-start protocols mean it does not have to wait for the beginning of a menstrual cycle, so in most cases it can be fitted in without delaying oncology treatment meaningfully. Related reading: [Egg freezing: Preserving your fertility for the future](/blogs/egg-freezing-preserving-your-fertility-for-the-future).",
      "At Lal Darwaja we see both groups. Women planning ahead, where the conversation is about age, egg numbers and whether freezing is worth the cost. And women with a diagnosis and a start date, where the conversation is urgent and practical: can this be done in the time available, what can realistically be collected, and what the alternatives are if there is genuinely no time. Both deserve a straight answer quickly, and urgent preservation requests are seen without a wait. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Fertility Preservation Across Surat",
      blurb: "Consultation, reserve testing, stimulation, egg collection and vitrification at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Can You Freeze Eggs Before Chemotherapy Starts?",
      cards: [
        { title: "A cycle can start on any day", body: "Random-start stimulation means preservation does not have to wait for your next period. In an urgent case that difference is two to three weeks, which is frequently the whole available window." },
        { title: "Oncology treatment is not delayed", body: "A full cycle takes roughly two weeks from first injection to collection. We coordinate with the treating team so the preservation fits around the start date rather than pushing it back." },
        { title: "Urgent referrals are seen quickly", body: "Where chemotherapy or surgery is already scheduled, the assessment happens within days. Waiting a fortnight for a routine appointment is not an option in these cases." },
        { title: "An honest answer if there is no time", body: "Sometimes treatment cannot safely be deferred even by two weeks. We will say so, and discuss what else may be possible, rather than starting a cycle that cannot be completed." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for Egg Freezing",
      blurb: "You are buying a promise years in advance. These are reasons to buy it from a unit that will still be here.",
      cards: [
        { icon: "award", title: "A unit that has stored material for decades", points: ["Fertility since 1983 - in Surat since 2019", "Freezing eggs is a promise about the future", "The age and stability of the unit is fair to ask about"] },
        { icon: "lab", title: "Vitrification by our own embryologists", points: ["Survival after thaw depends on how the egg was frozen", "Vitrification and storage both at Lal Darwaja", "Storage conditions monitored, not assumed"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of egg freezing"] },
        { icon: "shield", title: "We say when freezing is not worth it", points: ["At some ages the likely egg count does not justify the cost", "You hear that before you pay, not after cycle one", "How many cycles you need is stated at the first visit"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fertility Preservation Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "Preservation cases are handled by the same team from assessment through collection, with direct coordination with the oncology or surgical team where treatment is already planned.",
    doctors: doctorsFor("surat", "Surat", "Egg Freezing"),

    eligibility: {
      heading: "Who Should Consider Fertility Preservation in Surat",
      intro: "Preservation should be discussed - urgently in the first group - in these situations:",
      items: [
        "A cancer diagnosis with chemotherapy or radiotherapy planned",
        "Pelvic radiotherapy proposed for any reason",
        "Ovarian surgery scheduled, particularly for endometriomas",
        "An autoimmune condition requiring cyclophosphamide or similar",
        "A low AMH result at any age under 38",
        "A family history of menopause before 45",
        "Postponing pregnancy for several years, aged under about 35",
        "A medical condition in which pregnancy must be deferred for years",
      ],
    },

    process: {
      heading: "The Egg Freezing Process at Bavishi Fertility Institute, Surat",
      blurb: "Assess fast, start on any day, collect within about two weeks, store.",
      steps: [
        { title: "Urgent assessment", body: "For women with treatment already scheduled, the first appointment happens within days. AMH and antral follicle count are done at that visit so the plan can be made immediately." },
        { title: "Coordination with the treating team", body: "The oncologist or surgeon is contacted directly to confirm the available window and whether a short delay is safe. The decision is theirs; the scheduling is ours to fit around." },
        { title: "Random-start stimulation", body: "Injections begin on whichever day you present, not at the start of a cycle. Around nine to twelve days, with three or four short monitoring scans." },
        { title: "Egg collection", body: "Under sedation, fifteen to twenty minutes, at Lal Darwaja. Recovery is usually complete within a day, which matters when treatment starts the following week." },
        { title: "Vitrification and storage", body: "Mature eggs are flash-frozen and stored. You are told the number of mature eggs actually banked, with a realistic view of what that total represents." },
        { title: "Alternatives where time does not allow", body: "Where a cycle genuinely cannot be fitted in, the remaining options are discussed openly rather than leaving you with nothing said." },
      ],
    },
    cost: {
      heading: "Egg Freezing Cost in Surat",
      blurb:
        "Published figure, the same at the Lal Darwaja centre. Egg freezing is the one fertility decision people make years before they need it, so you should see the number before you book a consultation.",
      bands: [
        { label: "Egg freezing cycle - procedure and monitoring", price: "₹1,15,000" },
      ],
      bandsNote:
        "Covers the stimulation medication, the monitoring scans and the egg collection itself. Yearly storage is charged separately, per device, once the eggs are frozen. If your reserve means more than one cycle is needed to bank a sensible number of eggs, each cycle is charged again - we will tell you at the first visit how many cycles are likely, rather than after the first one.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What sits alongside preservation, and what the stored eggs are eventually used for.",
      items: siblingsFor("surat", "Surat", "cryopreservation"),
    },

    faqHeading: "Fertility Preservation in Surat - Frequently Asked Questions",
    faqs: [
      { q: "I start chemotherapy in three weeks. Is there time?", a: "Usually yes. A random-start stimulation cycle takes roughly two weeks from the first injection to egg collection and does not need to wait for your period. Contact us as soon as the treatment date is known - the assessment can happen within days, and we will speak to your oncologist directly about whether the window is safe. If you are too unwell for a stimulation cycle, or there is genuinely no time, we will say so plainly rather than start something that cannot be finished." },
      { q: "Will freezing eggs delay my cancer treatment?", a: "In most cases, not meaningfully. The whole cycle takes about two weeks and random-start protocols remove the waiting. Whether even that delay is acceptable is a decision for your oncologist, not for us, and we ask them rather than assume." },
      { q: "Is ovarian stimulation safe if I have a hormone-sensitive cancer?", a: "Protocols exist for exactly this situation, using letrozole alongside stimulation to limit the rise in oestrogen. We discuss it with your oncology team in Surat before starting, and the approach is adjusted to the specific tumour type." },
      { q: "Does chemotherapy always cause infertility?", a: "No. The effect depends heavily on the drugs used, the total dose and your age - younger ovaries tolerate it better. Some regimens carry a low risk, others a very high one. Your oncologist can say which category your treatment falls into, and that answer should inform whether preservation is urgent for you." },
      { q: "What does egg freezing cost in Surat, and is it different for a cancer patient?", a: "The cycle is ₹1,15,000 at Lal Darwaja, the same figure as at our other centres, with annual storage charged separately per device. It is not priced differently because the reason is medical rather than elective. What does change in an urgent case is the sequence: we will tell you before you start whether one cycle is realistically achievable in the window your oncologist allows, because paying for a cycle that cannot be completed in time helps nobody." },
      { q: "Can eggs be frozen before ovarian surgery?", a: "Yes, and it is worth considering particularly before repeat surgery for endometriomas, which reliably lowers [ovarian reserve](/treatments/ovarian-reserve). The time pressure is usually less acute than with cancer treatment, which makes it easier to plan properly around the Surat theatre list - but it is still better done before the operation than after." },
      { q: "How many eggs will be collected?", a: "It depends on your reserve and your age. The antral follicle count at the first scan gives a realistic expectation, and we give you that number before starting. In an urgent case we also say honestly whether a single cycle is likely to be enough." },
      { q: "How quickly can I be seen at Lal Darwaja?", a: "Urgent preservation requests - where chemotherapy, radiotherapy or surgery is already scheduled - are seen within days rather than being placed in the routine queue. Say when you call that treatment is already planned." },
    ],

    cta: {
      heading: "Book fertility preservation in Surat",
      subtitle: "If cancer treatment or ovarian surgery is already scheduled, say so when you call - urgent preservation assessments are seen within days.",
    },

    layout: {
      hero: "editorial", why: "splitList", areas: "band", centres: "feature", doctors: "grid",
      eligibility: "rail", process: "timeline", cost: "panel", siblings: "strip", whyBfi: "panel", videos: "tint",
      skin: 9,
      order: [
        "intro",
        "centres",
        "whyBfi",
        "why",
        "cost",
        "doctors",
        "process",
        "eligibility",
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
