/* =====================================================================
 * Ovarian rejuvenation × city pages.
 * ---------------------------------------------------------------------
 * Keyword Planner, Dec 2026 (India): "ovarian rejuvenation" 480/mo,
 * "ovarian rejuvenation treatment" and "ovarian rejuvenation therapy"
 * 110/mo each, "ovarian rejuvenation cost" 70/mo, "ovarian rejuvenation
 * for low amh" 20/mo, "stem cell ovarian rejuvenation" 20/mo.
 *
 * SCOPE SPLIT - important for the next person. This topic and the PRP
 * topic overlap, and they are deliberately divided by site of treatment
 * so the two sets of pages are not duplicates of each other:
 *   - ovarian-rejuvenation.ts  -> PRP / platelet products into the OVARY,
 *     for poor ovarian reserve. Experimental.
 *   - prp.ts                   -> PRP into the UTERINE CAVITY, for thin
 *     endometrium and recurrent implantation failure. Better evidenced.
 * Neither page should be edited to cover the other's ground.
 *
 * Evidence position, applied consistently across all three cities:
 * ovarian PRP has small uncontrolled case series behind it and no
 * adequately powered randomised trial. It is offered as experimental,
 * with that word used, and it is never presented as an alternative to
 * acting promptly on a falling reserve. This is a commercial area where
 * overclaiming is routine; these pages do not join in.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function ovarianRejuvAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "ovarian-rejuvenation-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Ovarian Rejuvenation",

    keywordTargets: [
      { term: "ovarian rejuvenation", volume: 480, note: "Keyword Planner, Dec 2026, India. National term carried in the H1 with the city." },
      { term: "ovarian rejuvenation treatment", volume: 110 },
      { term: "ovarian rejuvenation for low amh", volume: 20, note: "GSC 22 Sep-20 Dec 2026: 193 impressions, 1 click, avg position 24.6 - the real intent behind this topic's volume." },
      { term: "ovarian rejuvenation cost", volume: 70, note: "No figure on the clinic cost sheet, so no cost section; an FAQ explains why." },
    ],

    meta: {
      title: "Ovarian Rejuvenation in Ahmedabad | Honest Evidence & Options",
      description:
        "Ovarian rejuvenation in Ahmedabad. What ovarian PRP can and cannot do for low AMH, what the evidence actually shows, and who it is reasonable to offer it to.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Ovarian Rejuvenation Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Ovarian rejuvenation is an experimental treatment with a small amount of promising but uncontrolled evidence behind it. Anyone presenting it as a reliable way to reverse low ovarian reserve is going well beyond what is known.",
      badges: ["Offered as experimental", "Evidence stated plainly", "Not a substitute for timely IVF", "Paldi · SBR · Nikol"],
    },

    introHeading: "Ovarian Rejuvenation in Ahmedabad - What the Evidence Actually Shows",
    intro: [
      "**Ovarian rejuvenation** usually means injecting platelet-rich plasma - a concentrate made from your own blood - into the ovary, in the hope of stimulating dormant follicles into activity. The underlying idea is not absurd: platelets release growth factors, and the ovary does contain small follicles that never mature. Whether those growth factors can meaningfully wake them is the question, and it is a question that has not yet been properly answered.",
      "What exists is a set of small case series, mostly uncontrolled, reporting improvements in antral follicle count, occasional rises in AMH and a number of pregnancies in women with very poor reserve. What does not exist is an adequately powered randomised trial showing that the treatment does better than the natural month-to-month variation in these measures. That distinction matters enormously, because AMH and follicle counts fluctuate anyway, and in a group of women undergoing repeated IVF some will conceive regardless. If you want to read further: [Is natural cycle IVF better for women with poor ovarian reserve?](/blogs/is-natural-cycle-ivf-better-for-women-with-poor-ovarian-reserve).",
      "Our position in [Ahmedabad](/locations/ahmedabad) is therefore specific. We will discuss ovarian rejuvenation with women who have genuinely poor reserve and who understand that it is experimental. We will not offer it as an alternative to getting on with [IVF](/treatments/ivf) while eggs are still obtainable, and we will not let it become the reason a woman of thirty-nine spends another six months waiting. Where somebody has been told it will raise their AMH or restore their fertility, we will say plainly that the evidence does not support that claim. We explain it in full on our [Ovarian Rejuvenation](/treatments/ovarian-reserve) page.",
    ],

    areasServed: {
      heading: "Ovarian Rejuvenation Consultations Across Ahmedabad",
      blurb: "Assessment, reserve testing and counselling at Paldi, Sindhu Bhavan Road or Nikol, with any procedure performed at the Paldi laboratory centre.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "How Ovarian Rejuvenation Is Approached Here",
      cards: [
        { title: "It is described as experimental, because it is", body: "Small uncontrolled series, no adequately powered randomised trial. We use the word experimental in the consultation and on the consent, not in a footnote." },
        { title: "Reserve is confirmed before anything is offered", body: "AMH and antral follicle count, repeated where the original result is old or from an unfamiliar laboratory. The treatment is only discussed for genuinely poor reserve." },
        { title: "It never delays treatment that works", body: "If IVF is realistic now, IVF comes first. Rejuvenation is not a reason to wait, and a woman whose reserve is falling cannot afford six speculative months." },
        { title: "A rise in AMH is not treated as success", body: "AMH fluctuates between tests and between assays. The outcome that counts is eggs collected and embryos created, and that is what we measure." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for Ovarian Rejuvenation in Ahmedabad",
      blurb: "An experimental treatment sold widely as a proven one. Here you are told the difference.",
      cards: [
        { icon: "award", title: "An honest account of the evidence", points: ["Fertility since 1983 - in Ahmedabad since 1998", "Uncontrolled case series, not randomised trials", "You hear that before anything else"] },
        { icon: "lab", title: "Our own laboratory, if it is done at all", points: ["Preparation and handling at Paldi", "Our embryology team supervises it", "Not outsourced to a clinic that does it occasionally"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same ovarian rejuvenation protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "We say when this wastes your money", points: ["For most low reserve, use the eggs you have now", "No change in reserve is promised", "We would rather lose the revenue than mislead you"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Poor Ovarian Reserve Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "This consultation is mostly about what is and is not known. The specialists here will tell you where the evidence stops, and what the alternatives are if you decide against it.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Ovarian Rejuvenation"),

    eligibility: {
      heading: "Who Ovarian Rejuvenation May Reasonably Be Discussed With",
      intro: "It is a conversation worth having in these situations, always alongside conventional options rather than instead of them:",
      items: [
        "Very low AMH with repeated poor response to stimulation",
        "Cycles cancelled more than once for no follicular response",
        "Premature ovarian insufficiency under the age of 40",
        "Several IVF cycles yielding no mature eggs",
        "Donor eggs declined for personal or cultural reasons",
        "Low reserve following chemotherapy, with cycles still occurring",
        "A clear understanding that the treatment is experimental",
        "Willingness to proceed with conventional treatment in parallel",
      ],
    },

    process: {
      heading: "The Ovarian Rejuvenation Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Confirm the reserve, exhaust what is known to work, then decide on the experimental option with full information.",
      steps: [
        { title: "Confirming the reserve", body: "AMH with a day 2 to 5 antral follicle count. A single low value is never enough to base an experimental treatment on." },
        { title: "Reviewing previous cycles", body: "Stimulation charts from earlier attempts. A poor response on an inappropriate protocol is a protocol problem, and changing the protocol is far more likely to help than any injection." },
        { title: "A frank evidence discussion", body: "What the published series show, what they do not, and why an uncontrolled report of improvement is weak evidence. Written information to take away." },
        { title: "Preparing the platelet concentrate", body: "Blood is drawn and centrifuged to concentrate the platelets. It is your own blood, which is why the procedure itself carries little risk." },
        { title: "The procedure", body: "Injection into the ovaries under sedation, by the same transvaginal route used for egg collection. A short procedure, with recovery the same day." },
        { title: "Assessment by the right measure", body: "Follow-up at around two to three months, judged on antral follicle count and on what a stimulation cycle actually yields - not on an AMH number in isolation." },
      ],
    },
    cost: {
      heading: "Ovarian Rejuvenation Cost in Ahmedabad",
      blurb:
        "Published figure, the same at all three Ahmedabad centres. We publish it alongside a warning, because this is an experimental procedure being sold widely as a proven one.",
      bands: [
        { label: "Ovarian PRP - one procedure", price: "₹30,000" },
      ],
      bandsNote:
        "Per procedure, and for the procedure alone - the IVF cycle that would follow is charged separately. The evidence behind ovarian PRP is uncontrolled case series, not randomised trials, so no change in your reserve is promised. For most women with a low reserve we would rather this money went into a cycle using the eggs available now.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The conventional options that are considered first, and alongside.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "ovarian-rejuvenation"),
    },

    faqHeading: "Ovarian Rejuvenation in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "Does ovarian rejuvenation actually work?", a: "It is not established. Small uncontrolled case series report improved follicle counts and some pregnancies in women with very poor reserve, but there is no adequately powered randomised trial, and the measures used fluctuate naturally. It may help some women; the honest position is that nobody yet knows which, or how often." },
      { q: "Will ovarian PRP raise my AMH?", a: "Some reports describe a rise. AMH also varies between tests and between laboratory assays without any treatment at all, which makes an uncontrolled rise very difficult to interpret. More importantly, a higher AMH is not the goal - eggs collected and embryos created are. We judge the result by those." },
      { q: "Who is actually a candidate for ovarian rejuvenation in Ahmedabad?", a: "A narrow group: women with premature ovarian insufficiency, or repeated poor response despite a protocol that was genuinely appropriate for a poor responder. Before we discuss it at all we look at the previous stimulation charts, because a poor response on the wrong protocol is a protocol problem rather than an ovarian one, and changing the protocol is both cheaper and far better evidenced than any injection. As for safety, the platelets come from your own blood, so immune reaction and disease transmission are not concerns; the risks are those of sedation and of a needle passed into the ovary - small, but real, and worth taking only where the indication is genuine." },
      { q: "What does ovarian rejuvenation cost in Ahmedabad?", a: "Ovarian PRP is ₹30,000 for one procedure, the same figure at all three Ahmedabad centres. We publish it because withholding a price for an experimental procedure helps nobody. But the price is not the point: the procedure is not established, it may do nothing at all, and it should never be paid for instead of a realistic IVF cycle. If an achievable cycle exists for you now, spend the money on that first." },
      { q: "Should I do this instead of IVF?", a: "No. If an IVF cycle is realistic with your current reserve, that is what should happen now, because reserve continues to fall while you wait. That is the advice you will get at all three Ahmedabad centres. Rejuvenation may be considered alongside or after repeated failed cycles, never as a reason to postpone treatment that can work today." },
      { q: "Can it help with premature ovarian insufficiency?", a: "This is the group in which the published reports are most encouraging - women under forty with few or no cycles. The evidence is still weak, and spontaneous resumption of ovulation happens in this group anyway, which is precisely what makes uncontrolled reports hard to interpret." },
      { q: "What about stem cell ovarian rejuvenation?", a: "Stem cell approaches are at an earlier stage still, largely confined to research settings. Anything offered commercially as stem cell ovarian rejuvenation should be treated with considerable scepticism and questioned closely about what is actually being injected." },
      { q: "If it does not work, what then?", a: "The conventional path continues: optimised stimulation protocols, egg accumulation over several retrievals, and - where those do not produce a transferable embryo - a frank discussion about donor eggs. Rejuvenation does not close any of those doors, which is one argument for considering it. It also should not delay them." },
    ],

    cta: {
      heading: "Discuss ovarian rejuvenation honestly in Ahmedabad",
      subtitle: "Reserve confirmed, previous cycles reviewed, and a straight account of what the evidence does and does not support.",
    },

    layout: {
      hero: "frame", why: "splitList", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "split", process: "stepper", cost: "cards", siblings: "cards", whyBfi: "panel", videos: "grid",
      skin: 19,
      order: [
        "intro",
        "doctors",
        "eligibility",
        "process",
        "cost",
        "centres",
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

export function ovarianRejuvMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "ovarian-rejuvenation-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Ovarian Rejuvenation",

    keywordTargets: [
      { term: "ovarian rejuvenation", volume: 480, note: "Keyword Planner, Dec 2026, India." },
      { term: "ovarian rejuvenation therapy", volume: 110, note: "GSC 22 Sep-20 Dec 2026: 106 impressions, 1 click, avg position 11.7." },
      { term: "ovarian rejuvenation cost", volume: 70, note: "High commercial intent. No published figure; the page explains why rather than quoting one." },
      { term: "stem cell ovarian rejuvenation", volume: 20, note: "Addressed directly in an FAQ because it is the most overclaimed version of this treatment." },
    ],

    meta: {
      title: "Ovarian Rejuvenation in Mumbai | What It Can and Cannot Do",
      description:
        "Ovarian rejuvenation in Mumbai. An honest assessment of ovarian PRP for poor responders, how to judge the claims being made, and what to do instead if it is not right for you.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Ovarian Rejuvenation Treatment in",
      h1Em: "Mumbai",
      lead:
        "This is an area where marketing has run far ahead of evidence. Before paying for ovarian rejuvenation anywhere, it is worth knowing exactly what has been shown, what has not, and what questions to ask.",
      badges: ["Five centres across Mumbai", "Claims assessed against evidence", "Experimental, and labelled so", "Ghatkopar laboratory"],
    },

    introHeading: "Ovarian Rejuvenation in Mumbai - How to Judge What You Are Being Offered",
    intro: [
      "**Ovarian rejuvenation** - platelet-rich plasma injected into the ovary to try to activate dormant follicles - is widely advertised in [Mumbai](/locations/mumbai), and the claims attached to it vary enormously. Some clinics describe it accurately as experimental. Others present it as a treatment for low AMH, or as a way to reverse early menopause, and a few extend to language about reversing ovarian ageing. The underlying procedure is broadly the same everywhere; what differs is how honestly it is described.",
      "The published evidence is thin and uncontrolled. Small series report rises in antral follicle count and some pregnancies in women with very poor reserve, but without control groups these are extremely difficult to interpret - AMH and follicle counts vary month to month, and a proportion of women undergoing repeated [IVF](/treatments/ivf) conceive regardless of what else is done. No adequately powered randomised trial exists. That is the current state of knowledge, and any clinic suggesting more certainty than that is overstating it. Related reading: [How can I increase my AMH levels?](/blogs/how-can-i-increase-my-amh-levels).",
      "So the useful thing we can offer in Mumbai is not a different procedure - it is a straight assessment of whether you are even a reasonable candidate, and what the alternatives are. In a meaningful number of women who come asking about rejuvenation, reviewing the previous stimulation chart shows that the protocol used was wrong for a poor responder. Correcting that is both cheaper and far better supported by evidence than any injection. Consultations and reserve testing run at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi), with any procedure at Ghatkopar. Full detail sits on our [Ovarian Rejuvenation](/treatments/ovarian-reserve) page.",
    ],

    areasServed: {
      heading: "Ovarian Rejuvenation Consultations Across the Mumbai Region",
      blurb: "Assessment, reserve testing and counselling at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with procedures at the Ghatkopar laboratory centre.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Questions to Ask Before Paying for Ovarian Rejuvenation",
      cards: [
        { title: "Ask whether it is described as experimental", body: "If the answer is no, that is informative in itself. There is no randomised evidence establishing effectiveness, and a clinic that will not say so is not describing the treatment accurately." },
        { title: "Ask what outcome will be measured", body: "A rise in AMH is a weak endpoint because it fluctuates naturally. Eggs collected and embryos created are what matter. Insist on knowing which will be used to judge success." },
        { title: "Ask whether your previous protocol was appropriate", body: "A poor response on a protocol unsuited to low reserve is a protocol problem. Fixing it is cheaper, faster and far better evidenced than rejuvenation." },
        { title: "Ask what happens if it does not work", body: "There should be a clear conventional plan behind it. Rejuvenation offered as a final hope, with nothing after it, is a warning sign." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for Ovarian Rejuvenation",
      blurb: "An experimental treatment sold widely as a proven one. Here you are told the difference.",
      cards: [
        { icon: "award", title: "An honest account of the evidence", points: ["Fertility since 1983 - in Mumbai since 2015", "Uncontrolled case series, not randomised trials", "You hear that before anything else"] },
        { icon: "lab", title: "Our own laboratory, if it is done at all", points: ["Preparation and handling at Ghatkopar", "Our embryology team supervises it", "Not outsourced to a clinic that does it occasionally"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "We say when this wastes your money", points: ["For most low reserve, use the eggs you have now", "No change in reserve is promised", "We would rather lose the revenue than mislead you"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Poor Responder Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Bring the stimulation charts from any previous cycles. In a significant proportion of cases they show a protocol problem that can be corrected without any experimental treatment at all.",
    doctors: doctorsFor("mumbai", "Mumbai", "Ovarian Rejuvenation"),

    eligibility: {
      heading: "Who Should Consider Ovarian Rejuvenation in Mumbai",
      intro: "It may reasonably be discussed in these situations, always with conventional treatment continuing alongside:",
      items: [
        "Repeated poor response despite an appropriate poor-responder protocol",
        "Two or more cycles cancelled for absent follicular response",
        "Premature ovarian insufficiency under 40 with occasional cycles",
        "Several retrievals producing no mature eggs",
        "Donor eggs declined and the alternatives understood",
        "Low reserve after chemotherapy, with some ovarian activity remaining",
        "An explicit understanding that the treatment is unproven",
        "Being quoted a price for it elsewhere and wanting a second view first",
      ],
    },

    process: {
      heading: "The Ovarian Rejuvenation Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Rule out the fixable problems first, then decide on the experimental option with the evidence in front of you.",
      steps: [
        { title: "Reviewing the previous stimulation charts", body: "Starting dose, protocol type, follicle counts at each scan, eggs retrieved and maturity. This is the step that most often changes the recommendation, before any new treatment is discussed." },
        { title: "Confirming the reserve independently", body: "AMH with a day 2 to 5 antral follicle count, repeated here rather than taken from an older report." },
        { title: "Trying an appropriate protocol first, where one has not been used", body: "Where previous cycles used a protocol unsuited to a poor responder, correcting that comes before anything experimental." },
        { title: "The evidence discussion and consent", body: "What is published, what is not, what will be measured and what the alternatives are - in writing, with time to consider it." },
        { title: "Preparation and procedure", body: "Platelets concentrated from your own blood, injected into the ovaries under sedation by the transvaginal route, at Ghatkopar." },
        { title: "Follow-up on meaningful endpoints", body: "Antral follicle count at two to three months, and the yield of an actual stimulation cycle. Not an isolated AMH result." },
      ],
    },
    cost: {
      heading: "Ovarian Rejuvenation Cost in Mumbai",
      blurb:
        "Published figure, the same at all five Mumbai centres. We publish it alongside a warning, because this is an experimental procedure being sold widely as a proven one.",
      bands: [
        { label: "Ovarian PRP - one procedure", price: "₹30,000" },
      ],
      bandsNote:
        "Per procedure, and for the procedure alone - the IVF cycle that would follow is charged separately. The evidence behind ovarian PRP is uncontrolled case series, not randomised trials, so no change in your reserve is promised. For most women with a low reserve we would rather this money went into a cycle using the eggs available now.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The established options that come first, and continue alongside.",
      items: siblingsFor("mumbai", "Mumbai", "ovarian-rejuvenation"),
    },

    faqHeading: "Ovarian Rejuvenation in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "A clinic has quoted me a price for ovarian rejuvenation. Should I go ahead?", a: "Ask three things first: is it described as experimental, what outcome will be measured, and what the plan is if it fails. If the answers are vague, or if a rise in AMH is being offered as the measure of success, be cautious. The procedure is broadly the same everywhere - the honesty around it is what varies." },
      { q: "Can it reverse early menopause?", a: "No clinic can promise that. Published reports in premature ovarian insufficiency are the most encouraging in this field, but they are small and uncontrolled, and spontaneous resumption of ovulation occurs in this group without any treatment - which makes uncontrolled success reports almost impossible to interpret." },
      { q: "What is ovarian rejuvenation therapy actually doing to the ovary?", a: "A sample of your blood is spun to concentrate the platelets, and that concentrate is injected into the ovarian cortex under sedation, by the same transvaginal route as egg collection. The theory is that platelet growth factors wake dormant follicles that have not yet entered the growing pool. Whether that happens in a human ovary in any meaningful quantity is precisely the unanswered question - the laboratory rationale is plausible, the clinical proof is not there, and the two are routinely presented as though they were the same thing." },
      { q: "My last cycle gave no eggs. Is this my only option?", a: "Very often not. The first thing to examine is whether the protocol suited a poor responder - starting dose, antagonist versus agonist, trigger timing. Bring the charts from the Mumbai clinic that ran it. Changing an inappropriate protocol produces better results more reliably than any experimental injection, and it costs less." },
      { q: "Is it painful?", a: "It is done under sedation, by the same transvaginal route as egg collection, and takes a short time. Discomfort afterwards is usually mild and settles within a day. The platelets come from your own blood, so there is no immune risk." },
      { q: "How long before we know whether it worked?", a: "Around two to three months, judged on antral follicle count and then on what a stimulation cycle actually produces. The follow-up scans run at whichever of the five Mumbai centres suits you. Anyone offering an answer within weeks on the basis of a repeat AMH is measuring the wrong thing." },
      { q: "Can I have it done and continue IVF at the same time?", a: "Conventional treatment should continue where it is realistic. The one thing we would not accept is deferring an achievable IVF cycle for several months in the hope of a better response later, because reserve falls during that wait." },
      { q: "Is ₹30,000 for ovarian PRP reasonable, and what should it include?", a: "₹30,000 is the figure at our Mumbai centres for one ovarian PRP procedure - the blood draw, the preparation and the injection under sedation. What you should establish anywhere you go is what the price does not include: the follow-up follicle count, the repeat AMH, and above all the stimulation cycle afterwards, which is the only thing that will actually tell you whether it worked. A price quoted for the injection alone, with the assessment that would prove or disprove it charged separately, is how an experimental procedure gets sold as a finished treatment." },
    ],

    cta: {
      heading: "Get an independent view on ovarian rejuvenation in Mumbai",
      subtitle: "Bring your previous stimulation charts and any quote you have been given. We will tell you whether you are a reasonable candidate - and whether something better evidenced should come first.",
    },

    layout: {
      hero: "band", why: "splitList", areas: "grouped", centres: "mapCards", doctors: "tiles",
      eligibility: "rail", process: "cards", cost: "panel", siblings: "list", whyBfi: "cards", videos: "carousel",
      skin: 20,
      order: [
        "intro",
        "doctors",
        "whyBfi",
        "process",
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

export function ovarianRejuvSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "ovarian-rejuvenation-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Ovarian Rejuvenation",

    keywordTargets: [
      { term: "ovarian rejuvenation", volume: 480, note: "Keyword Planner, Dec 2026, India." },
      { term: "ovarian rejuvenation naturally", volume: 10, note: "Flagged as High competition - almost entirely supplement marketing. Addressed head-on in an FAQ." },
      { term: "ovarian rejuvenation near me", volume: 10 },
      { term: "ovarian rejuvenation treatment in surat", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
    ],

    meta: {
      title: "Ovarian Rejuvenation in Surat | Low AMH, PRP and the Evidence",
      description:
        "Ovarian rejuvenation in Surat at Lal Darwaja. What ovarian PRP is, why no supplement rejuvenates an ovary, and what genuinely helps when reserve is low.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "Ovarian Rejuvenation Treatment in",
      h1Em: "Surat",
      lead:
        "There is a medical version of ovarian rejuvenation, which is experimental, and a marketed version involving capsules and diets, which does nothing at all. Telling them apart is the most useful thing this page can do.",
      badges: ["Lal Darwaja centre", "Medical vs marketed, explained", "Experimental, and said so", "Time not wasted"],
    },

    introHeading: "Ovarian Rejuvenation in Surat - The Medical Version and the Marketed One",
    intro: [
      "Two quite different things travel under this name. The medical version is a procedure: platelet-rich plasma prepared from your own blood and injected into the ovary, under sedation, in the hope of activating follicles that would otherwise never mature. It is experimental, supported only by small uncontrolled series, and it is offered here on exactly those terms. The marketed version is a collection of capsules, oils, diets and therapies sold on the promise of rejuvenating the ovary or raising AMH. That version does not work, and the evidence for it does not exist.",
      "The distinction is worth labouring because the second version is far more widely sold, and it costs the one thing a woman with low reserve genuinely cannot spare. Ovarian reserve declines month by month whatever you take. A woman of thirty-seven who spends a year on a rejuvenation regimen has not held her position - she has lost a year of eggs and a year of egg quality. We see that pattern frequently at the **Surat** centre, and it is almost always the delay, rather than the product, that did the damage. We cover this in more depth here: [How to improve your chances of conceiving naturally with low AMH levels?](/blogs/how-to-improve-your-chances-of-conceiving-naturally-with-low-amh-levels).",
      "What we can offer at Lal Darwaja is an honest sorting of options. Confirm the reserve with AMH and an antral follicle count. Review any previous stimulation cycles, since a poor response on the wrong protocol is a fixable problem and the commonest one we find. Discuss ovarian PRP for the small group in whom it is reasonable, with its experimental status stated plainly. And give you a timeline, because with a falling reserve the decision that matters most is nearly always how soon, not which product. See our [Ovarian Rejuvenation](/treatments/ovarian-reserve) page for the full picture. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Ovarian Reserve Consultations Across Surat",
      blurb: "Assessment, AMH testing, antral follicle counts and any procedure at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "What Helps a Low Reserve and What Does Not",
      cards: [
        { title: "No supplement rejuvenates an ovary", body: "Capsules, oils and diets sold for ovarian rejuvenation have no evidence behind them. The ovary's follicle pool is fixed and falling, and nothing taken by mouth adds to it." },
        { title: "The right protocol usually beats the new procedure", body: "A poor response on a protocol unsuited to low reserve is a protocol problem. Correcting it is better evidenced, faster and cheaper than any injection." },
        { title: "Ovarian PRP is offered as experimental", body: "Small uncontrolled series, no randomised trial. Discussed for the narrow group in whom it is reasonable, and described in those terms." },
        { title: "Time is the resource being spent", body: "Every month of waiting costs eggs and quality. A plan that defers treatment for a trial of something unproven is usually the worse option." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for Ovarian Rejuvenation",
      blurb: "An experimental treatment sold widely as a proven one. Here you are told the difference.",
      cards: [
        { icon: "award", title: "An honest account of the evidence", points: ["Fertility since 1983 - in Surat since 2019", "Uncontrolled case series, not randomised trials", "You hear that before anything else"] },
        { icon: "lab", title: "Our own laboratory, if it is done at all", points: ["Preparation and handling at Lal Darwaja", "Our embryology team supervises it", "Not outsourced to a clinic that does it occasionally"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of ovarian rejuvenation"] },
        { icon: "shield", title: "We say when this wastes your money", points: ["For most low reserve, use the eggs you have now", "No change in reserve is promised", "We would rather lose the revenue than mislead you"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Low Ovarian Reserve Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The consultation covers what is established, what is experimental and what is simply being sold - and then sets a timeline, because with a falling reserve the schedule matters more than the choice of product.",
    doctors: doctorsFor("surat", "Surat", "Ovarian Rejuvenation"),

    eligibility: {
      heading: "Who Ovarian Rejuvenation May Be Discussed With in Surat",
      intro: "It is a reasonable conversation in these situations, alongside rather than instead of conventional treatment:",
      items: [
        "Very low AMH with repeatedly poor response to appropriate stimulation",
        "Premature ovarian insufficiency under 40",
        "Cycles cancelled more than once for no response",
        "Several retrievals yielding no mature eggs",
        "Donor eggs declined, with the implications understood",
        "Currently spending money on supplements marketed for ovarian rejuvenation",
        "Low reserve following chemotherapy or ovarian surgery",
        "An explicit acceptance that the procedure is unproven",
      ],
    },

    process: {
      heading: "The Ovarian Rejuvenation Process at Bavishi Fertility Institute, Surat",
      blurb: "Confirm the numbers, correct what is correctable, then consider the experimental option with clear eyes.",
      steps: [
        { title: "Confirming the reserve", body: "AMH with a day 2 to 5 antral follicle count. A single reading from an unfamiliar laboratory is not a basis for any decision, let alone an experimental one." },
        { title: "Reviewing what you are taking", body: "Bring the packets. Anything with a plausible role is kept, anything that is only costing you months is identified as such, plainly." },
        { title: "Reviewing previous cycles", body: "Stimulation charts, where any exist. A protocol unsuited to a poor responder is the commonest correctable finding in this group." },
        { title: "Setting the timeline", body: "How quickly treatment should happen, given your age and reserve. This is usually the single most consequential part of the visit." },
        { title: "The ovarian PRP discussion, where relevant", body: "What the published series show and do not show, what will be measured, and what follows if it does not help. In writing." },
        { title: "Procedure and meaningful follow-up", body: "If chosen: platelets from your own blood, injected transvaginally under sedation. Reviewed at two to three months on follicle count and actual cycle yield." },
      ],
    },
    cost: {
      heading: "Ovarian Rejuvenation Cost in Surat",
      blurb:
        "Published figure, the same at the Lal Darwaja centre. We publish it alongside a warning, because this is an experimental procedure being sold widely as a proven one.",
      bands: [
        { label: "Ovarian PRP - one procedure", price: "₹30,000" },
      ],
      bandsNote:
        "Per procedure, and for the procedure alone - the IVF cycle that would follow is charged separately. The evidence behind ovarian PRP is uncontrolled case series, not randomised trials, so no change in your reserve is promised. For most women with a low reserve we would rather this money went into a cycle using the eggs available now.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The established routes that come first and continue alongside.",
      items: siblingsFor("surat", "Surat", "ovarian-rejuvenation"),
    },

    faqHeading: "Ovarian Rejuvenation in Surat - Frequently Asked Questions",
    faqs: [
      { q: "Can ovaries be rejuvenated naturally?", a: "No. A woman is born with her entire supply of eggs and it only falls. No diet, capsule, oil, massage or therapy creates new ones or restores a declining reserve. Products sold on that promise are selling normal month-to-month variation in AMH as evidence of effect, and the real cost is the months spent on them." },
      { q: "What is the difference between ovarian PRP and the supplements I was offered?", a: "They are not comparable. Ovarian PRP is a medical procedure - your own concentrated platelets injected into the ovary under sedation - which is experimental and supported by weak but genuine published reports. The supplements have no such evidence at all. We would discuss the first with a small group of women and would not recommend the second to anyone." },
      { q: "I have been taking medicines for low AMH for eight months. Should I stop?", a: "Tell us what they are and we will check for interactions; if they are harmless you may continue. What we will say clearly is that they are not treatment, and that eight months at a falling reserve is a significant loss. The priority now is a timeline, not another product." },
      { q: "Is ovarian PRP available in Surat?", a: "It is discussed at the Lal Darwaja centre for the narrow group in whom it is reasonable - repeated poor response on appropriate stimulation, or premature ovarian insufficiency - and always with conventional treatment continuing alongside. It is not offered as a first-line option or as an alternative to a realistic [IVF cycle](/treatments/ivf)." },
      { q: "Will it help me conceive naturally?", a: "There are case reports of natural conception after ovarian PRP in women with very poor reserve. There are also natural conceptions in that group without any treatment, which is exactly why uncontrolled reports prove so little. It would not be honest to offer it as a route to natural conception." },
      { q: "Is ovarian PRP worth ₹30,000 if it might not work?", a: "That is the right question, and the honest answer is that it depends entirely on where you are. ₹30,000 at Lal Darwaja buys one experimental procedure whose benefit is unproven - not a course, and not a guarantee. If you have not yet had a properly conducted stimulation cycle on a poor-responder protocol, that money is far better spent there first. If several such cycles have already failed, it becomes a reasonable thing to consider with your eyes open. We would rather you knew the figure and declined than discovered it after being told it was your last hope." },
      { q: "If my AMH is very low, is there any point in trying IVF at all?", a: "Usually yes. Even a very low reserve often yields one or two eggs per cycle, and one good embryo is sufficient. The approach is to accumulate across several retrievals rather than to expect everything from one. Where repeated well-run cycles produce nothing transferable, donor eggs are discussed openly." },
      { q: "What should I do first in Surat?", a: "Get the AMH confirmed alongside an antral follicle count at Lal Darwaja, bring any previous stimulation charts with you, and agree a timeline at that visit. In most women that sequence changes the plan far more than any decision about rejuvenation does." },
    ],

    cta: {
      heading: "Get your ovarian reserve assessed honestly in Surat",
      subtitle: "Bring whatever you are currently taking. Reserve confirmed, previous cycles reviewed, and a clear timeline instead of another course of something unproven.",
    },

    layout: {
      hero: "marquee", why: "splitList", areas: "band", centres: "rows", doctors: "grid",
      eligibility: "checklist", process: "timeline", cost: "table", siblings: "list", whyBfi: "rows", videos: "tint",
      skin: 21,
      order: [
        "intro",
        "doctors",
        "centres",
        "whyBfi",
        "process",
        "eligibility",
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
