/* =====================================================================
 * Poor ovarian reserve / low AMH × city pages.
 * ---------------------------------------------------------------------
 * The highest-volume topic in this batch by a wide margin. Keyword
 * Planner (Dec 2026, India): "low amh treatment" and "anti mullerian
 * hormone low treatment" 1,300/mo each, "low amh fertility treatment"
 * 480/mo, "low amh and ivf" 260/mo, "amh levels ivf" 90/mo.
 *
 * It is also the topic where the competing content is worst. The bulk of
 * what ranks is ayurvedic - "ayurvedic medicine for low amh" 260/mo,
 * "low amh treatment in ayurveda" 260/mo, "best ayurvedic medicine for
 * low amh" 70/mo, "medicine to increase amh level" 110/mo. All of it
 * sells the same false premise: that AMH can be raised. It cannot. These
 * pages are written to say so plainly and to redirect the reader to the
 * decision that actually matters, which is timing.
 *
 * Per-city angle:
 *   Ahmedabad - what the number means and what it does not. Written for
 *     the woman who has just been handed an AMH report.
 *   Mumbai - the age-versus-reserve distinction, and planning cycles
 *     back-to-back when time is the constraint.
 *   Surat - the supplement and ayurveda question head-on, because that
 *     is where the months get lost.
 *
 * Cost: IVF has a published price band on the 17 Dec 2026 sheet, but
 * low-AMH management as such does not, and quoting an IVF band here
 * would misrepresent a page that is often about testing and timing. No
 * cost section.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function lowAmhAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "low-amh-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Low AMH Treatment",

    keywordTargets: [
      { term: "low amh treatment", volume: 1300, note: "Keyword Planner Dec 2026, India. GSC 22 Sep-20 Dec 2026: 'how to increase amh levels' 496 impressions, avg position 20.2; 'low amh' 268 impressions, avg position 24.1. 7,788 impressions across 554 AMH queries, only 41 clicks." },
      { term: "low amh fertility treatment", volume: 480 },
      { term: "low amh and ivf", volume: 260, note: "Answered by the process section and two FAQs." },
      { term: "low amh treatment in ahmedabad", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
    ],

    meta: {
      title: "Low AMH Treatment in Ahmedabad | Poor Ovarian Reserve Care",
      description:
        "Low AMH and poor ovarian reserve treatment in Ahmedabad. What the number actually means, why no medicine raises it, and how to plan treatment while the eggs you have are still usable.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Low AMH and Poor Ovarian Reserve Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "A low AMH tells you how many eggs are left, not how good they are, and not that you cannot conceive. What it does tell you is that the decision in front of you is about timing - and that is the decision this page is about.",
      badges: ["AMH explained honestly", "No false promises of raising it", "Egg quality separated from quantity", "Paldi · SBR · Nikol"],
    },

    introHeading: "What Does a Low AMH Result Actually Mean?",
    intro: [
      "Anti-Mullerian hormone is produced by the small follicles sitting in the ovary waiting their turn. Measuring it estimates how many of those are left. A low result means the pool is smaller than expected for your age - and that is genuinely important information. What it is not is a measure of egg quality, a prediction of natural conception, or a reason to panic. Women with an AMH of 0.4 conceive naturally every month, and women with an AMH of 4.0 have failed IVF cycles.",
      "The reason the distinction matters so much is that the internet treats AMH as a score to be improved. Search for low AMH and you will be offered ayurvedic preparations, DHEA, CoQ10, acupuncture and diet plans, all promising to raise the number. The number can indeed move between tests - assays vary, and the value fluctuates - but no treatment grows new eggs. A woman is born with her entire supply and it only ever falls. The months spent trying to raise AMH are months in which the reserve continues to decline, and that is the real harm. If you want to read further: [How to Interpret AMH, AFC and Other ovarian reserve rests – What the numbers really mean?](/blogs/how-to-interpret-amh-afc-and-other-ovarian-reserve-rests-what-the-numbers-really-mean).",
      "What can be done is substantial, and none of it involves raising the number. Confirm the result properly with an antral follicle count. Establish your age-adjusted picture, because low AMH at 29 is a very different situation from the same value at 41. Decide whether to try naturally and for how long. Where [IVF](/treatments/ivf) is indicated, plan a protocol designed for a poor responder rather than a standard one, and consider accumulating eggs or embryos over consecutive cycles rather than hoping for a single good one. Bavishi Fertility Institute has been doing this in **Ahmedabad** since 1998, and the first visit here is about getting the facts straight rather than starting a drug. We explain it in full on our [Low AMH Treatment](/treatments/ovarian-reserve) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Low AMH Consultations Across Ahmedabad",
      blurb: "AMH testing, antral follicle counts and consultation at Paldi, Sindhu Bhavan Road or Nikol, with laboratory work at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Can Low AMH Be Treated, and Can the Number Be Raised?",
      cards: [
        { title: "The result is confirmed before it is acted on", body: "AMH assays vary between laboratories and a single low value is not a diagnosis. An antral follicle count on a day 2 to 5 scan is done alongside, because the two together are far more reliable than either alone." },
        { title: "Quantity and quality are not the same thing", body: "AMH measures how many eggs remain. Age is the main determinant of how good they are. A woman of 31 with low AMH has fewer eggs of reasonably good quality - which is a far better position than the number alone suggests." },
        { title: "No medicine raises AMH, and we say so", body: "DHEA, CoQ10, growth hormone and herbal preparations have been studied extensively. None reliably increases the egg pool. Some have a place as adjuncts in selected cases; none of them buys time." },
        { title: "Protocols are built for poor responders", body: "Standard stimulation wastes a low reserve. Higher dose does not produce more eggs beyond a point, and an antagonist or duostim approach with egg accumulation across cycles usually yields more than one maximal attempt." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for Low AMH Treatment in Ahmedabad",
      blurb: "Low AMH is where false hope is sold hardest. Here the number gets explained, not exploited.",
      cards: [
        { icon: "award", title: "A long view of what the number means", points: ["Fertility since 1983 - in Ahmedabad since 1998", "AMH predicts egg quantity, not your chance of a baby", "That distinction changes the whole plan"] },
        { icon: "lab", title: "Egg handling where every egg counts", points: ["Three eggs, not fifteen - handling stops being a detail", "Embryology at Paldi, under our own supervision", "Same team, same conditions, every cycle"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same low AMH treatment protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "No supplement that raises a number", points: ["AMH cannot be meaningfully raised - we say so plainly", "Nobody selling otherwise is selling medicine", "We talk about timing, protocol and realistic cycle counts"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Low AMH and Poor Ovarian Reserve Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "A low reserve consultation is largely a conversation about time. The specialists here will give you a realistic picture of what the next two years look like rather than a prescription that defers the question.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Low AMH Treatment"),

    eligibility: {
      heading: "Who Should Have Ovarian Reserve Tested in Ahmedabad",
      intro: "AMH and antral follicle count are worth doing in these situations, whether or not you are trying to conceive now:",
      items: [
        "An AMH result below the expected range for your age",
        "Trying to conceive for six months or more at 35 or above",
        "Cycles that have shortened from 28 days to 24 or 25",
        "Previous ovarian surgery, particularly for endometriomas",
        "Chemotherapy or radiotherapy at any point in the past",
        "A mother or sister who reached menopause before 45",
        "A poor response to a previous stimulation cycle",
        "Planning to delay pregnancy beyond 35 and wanting the facts first",
      ],
    },

    process: {
      heading: "The Low AMH Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Confirm the number, set it against your age, then decide the timeline rather than the prescription.",
      steps: [
        { title: "Confirming the result", body: "AMH repeated where the original was from an unfamiliar assay or is more than six months old, with a day 2 to 5 antral follicle count alongside. Two measures agreeing is worth far more than one alarming figure." },
        { title: "Setting it against your age", body: "The same value means different things at 28, 35 and 42. Age drives egg quality; AMH drives egg quantity. The combination determines what is realistic." },
        { title: "Checking the rest of the picture", body: "Tubal patency, a semen analysis for your partner, thyroid and prolactin. Low reserve is often not the only factor, and treating it as the sole problem wastes cycles." },
        { title: "Deciding how long to try naturally", body: "Low AMH does not prevent natural conception. It does shorten the window. We give a defined period rather than an open-ended one, with a review date fixed in advance." },
        { title: "A protocol designed for low reserve", body: "Antagonist protocol, dosing matched to the follicle count rather than maximised, and often egg or embryo accumulation across two or three cycles instead of a single large attempt." },
        { title: "Honest discussion of the alternatives", body: "Where repeated cycles yield nothing usable, donor eggs are discussed openly and without pressure. Delaying that conversation for two years helps nobody." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What a low reserve result commonly leads to.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "ovarian-reserve"),
    },

    faqHeading: "Low AMH Treatment in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "Can AMH levels be increased?", a: "No treatment reliably increases the egg pool. The number can move between tests because assays differ and the value fluctuates month to month, which is why a single reading should never be acted on alone. But a woman is born with all the eggs she will ever have, and that supply only falls. Any product promising to raise AMH is selling the one thing that cannot be delivered." },
      { q: "Does low AMH mean I cannot get pregnant naturally?", a: "Not at all. AMH predicts how many eggs will respond to stimulation in an IVF cycle. It is a poor predictor of natural conception, especially in younger women. What it does tell you is that the window is shorter than you might assume, which is a reason to set a timeline rather than a reason to give up." },
      { q: "I am 29 with an AMH of 0.6. How worried should I be?", a: "Concerned enough to plan, not enough to panic. At 29 your egg quality is still good, so the eggs you do produce are likely to be usable. The issue is quantity and the pace of decline. That combination argues for not waiting several years, and for considering egg freezing if you are not ready to conceive now." },
      { q: "What AMH level is too low for IVF?", a: "There is no cut-off below which we refuse treatment. Even a very low AMH can yield one or two eggs per cycle, and one good embryo is all that is needed. What low AMH changes is the expectation per cycle and the strategy - accumulating over several retrievals rather than relying on one. Because the retrievals all happen at Paldi while the monitoring can be done at any of the three Ahmedabad centres, a sequence of cycles is practical rather than punishing. Where several cycles produce nothing usable, that is the point at which donor eggs deserve a serious discussion." },
      { q: "Where is low AMH tested in Ahmedabad, and are the assays done in-house?", a: "AMH and the supporting hormone assays are run in our own laboratory at Paldi, which is why the result comes back in days rather than after a wait on an outside report. The antral follicle count scan that belongs beside it can be done at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) or [Nikol](/locations/ahmedabad/nikol). Pairing the two in the same week matters more than people realise: an AMH read on its own is one number with a known margin of error, and acting on it alone is how women end up either wrongly alarmed or wrongly reassured." },
      { q: "My report says poor ovarian reserve. Is that the same as low AMH?", a: "Near enough, but the label carries more than the number does. Poor ovarian reserve is a clinical judgement combining AMH, the antral follicle count and your age - and in most formal definitions a previous poor response to stimulation as well. One low AMH on its own does not establish it. That matters because the diagnosis changes the entire strategy, towards accumulating eggs across several retrievals rather than expecting one cycle to deliver, and it should not be applied on the strength of a single blood test." },
      { q: "Should I repeat the AMH test before deciding anything?", a: "If the result came from a different laboratory, or if a treatment decision rests on it, then yes - once. Assays differ between laboratories and the value fluctuates between cycles, so a difference of a few decimal points is noise rather than news. What we will not do is repeat it every two months to watch it, because the direction of travel is already known and the watching itself costs you time." },
      { q: "What does low AMH treatment cost in Ahmedabad?", a: "The honest answer is that there is no treatment for the AMH itself to price. What gets costed is the assessment - consultation, AMH and the follicle count scan - and then whichever route follows: a tracked natural or induced cycle, [IUI](/treatments/iui), or IVF with the accumulation strategy a low reserve usually needs. Because that last option may mean two or three retrievals rather than one, we give you the projected cost of the whole sequence rather than of a single cycle, so the plan is affordable as a whole instead of being abandoned halfway through." },
    ],

    cta: {
      heading: "Get your ovarian reserve properly assessed in Ahmedabad",
      subtitle: "AMH confirmed, antral follicles counted, and a realistic timeline - instead of another six months spent trying to raise a number that cannot be raised.",
    },

    layout: {
      hero: "frame", why: "cards", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "split", process: "stepper", cost: "panel", siblings: "list", whyBfi: "panel", videos: "grid",
      skin: 16,
      order: [
        "intro",
        "eligibility",
        "doctors",
        "why",
        "whyBfi",
        "process",
        "centres",
        "areas",
        "siblings",
        "videos",
        "calculators",
        "blogs",
        "proof",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}

/* ------------------------------------------------------------------- MUMBAI */

export function lowAmhMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "low-amh-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Low AMH Treatment",

    keywordTargets: [
      { term: "low amh treatment", volume: 1300, note: "Keyword Planner Dec 2026, India. GSC 22 Sep-20 Dec 2026: 'how to increase amh levels' 496 impressions, avg position 20.2; 'low amh' 268 impressions, avg position 24.1. 7,788 impressions across 554 AMH queries, only 41 clicks." },
      { term: "low amh and ivf", volume: 260, note: "The dominant Mumbai intent - most enquiries here already have an IVF cycle in view." },
      { term: "amh levels ivf", volume: 90 },
      { term: "low egg reserve and ivf", volume: 40 },
    ],

    meta: {
      title: "Low AMH Treatment in Mumbai | IVF With Poor Ovarian Reserve",
      description:
        "Low AMH and poor ovarian reserve treatment in Mumbai. Protocols built for poor responders, egg accumulation across cycles, and an honest view of what each attempt can achieve.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Low AMH and IVF Treatment in",
      h1Em: "Mumbai",
      lead:
        "With a low reserve, the question is not how to get more eggs out of one cycle - stimulation cannot create eggs that are not there. It is how to accumulate enough across several cycles while they are still worth collecting.",
      badges: ["Five centres across Mumbai", "Poor-responder protocols", "Egg and embryo accumulation", "Ghatkopar laboratory"],
    },

    introHeading: "Low AMH Treatment in Mumbai - Planning IVF Around a Small Reserve",
    intro: [
      "Most women who come to our **Mumbai** centres about low AMH already know what the number is. Many have had a cycle elsewhere that produced two or three eggs and were told the dose would be increased next time. That is the most common mistake in this area, and it is worth being plain about: beyond a certain point, raising the dose does not raise the egg count. The follicles that respond are the ones that were already recruited that month. Pushing harder mostly adds cost and side effects.",
      "What does change the outcome is strategy. If one cycle reliably yields two eggs, then three cycles yield six, and six eggs give a materially better chance of one healthy embryo than two do. Accumulating oocytes or embryos across consecutive retrievals - sometimes two retrievals within a single menstrual cycle - is how poor reserve is handled properly. It requires planning several months ahead rather than deciding after each disappointment, and it needs a frank conversation at the start about what each round is expected to produce. Related reading: [Can IVF Work with Low AMH?](/blogs/can-ivf-work-with-low-amh).",
      "The second thing that matters in [Mumbai](/locations/mumbai) is the separation of age from reserve. A woman of 33 with an AMH of 0.5 and a woman of 43 with the same value are in completely different positions: the first has few eggs of decent quality, the second has few eggs of declining quality. Treatment intensity, how long to keep going, and when to discuss donor eggs all follow from that distinction. Consultations and monitoring run at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi), with egg collection and embryology at Ghatkopar - which matters when a plan involves several cycles back to back. Full detail sits on our [Low AMH Treatment](/treatments/ovarian-reserve) page.",
    ],

    areasServed: {
      heading: "Ovarian Reserve Testing Across the Mumbai Region",
      blurb: "AMH testing, antral follicle counts and cycle monitoring at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with the embryology laboratory at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why Does a Higher Dose Not Produce More Eggs?",
      cards: [
        { title: "More drug does not mean more eggs", body: "Above a certain dose the yield plateaus. Where a previous cycle produced three eggs on a high dose, repeating it at a higher one is not a new plan - it is the same plan with more side effects." },
        { title: "Accumulation beats a single maximal attempt", body: "Two or three retrievals producing two eggs each give a better chance of one usable embryo than one cycle pushed to its limit. The cycles are planned together from the start." },
        { title: "Age and AMH are weighed separately", body: "Low AMH at 33 is a quantity problem. Low AMH at 43 is a quantity and a quality problem. The two get different advice on how long to keep trying." },
        { title: "The donor conversation happens early, not late", body: "Where several well-run cycles yield nothing transferable, we raise donor eggs as an option while there is still energy and money to act on it, rather than after a fifth attempt." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for Low AMH Treatment",
      blurb: "Low AMH is where false hope is sold hardest. Here the number gets explained, not exploited.",
      cards: [
        { icon: "award", title: "A long view of what the number means", points: ["Fertility since 1983 - in Mumbai since 2015", "AMH predicts egg quantity, not your chance of a baby", "That distinction changes the whole plan"] },
        { icon: "lab", title: "Egg handling where every egg counts", points: ["Three eggs, not fifteen - handling stops being a detail", "Embryology at Ghatkopar, under our own supervision", "Same team, same conditions, every cycle"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "No supplement that raises a number", points: ["AMH cannot be meaningfully raised - we say so plainly", "Nobody selling otherwise is selling medicine", "We talk about timing, protocol and realistic cycle counts"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Poor Ovarian Reserve Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Where cycles are being accumulated, continuity matters. The same clinician plans the sequence, so each retrieval is adjusted on what the last one actually produced.",
    doctors: doctorsFor("mumbai", "Mumbai", "Low AMH Treatment"),

    eligibility: {
      heading: "Who Should See a Poor Ovarian Reserve Specialist in Mumbai",
      intro: "A specialist plan is likely to change the outcome in these situations:",
      items: [
        "Three or fewer eggs collected in a previous [IVF cycle](/treatments/ivf)",
        "A cycle cancelled for poor response",
        "AMH below 1.0 ng/ml at any age",
        "Antral follicle count of five or fewer",
        "Advised simply to increase the dose after a poor cycle",
        "Aged 38 or above and considering a first IVF cycle",
        "Previous ovarian surgery with no reserve testing since",
        "Being told donor eggs are the only option without a trial cycle",
      ],
    },

    process: {
      heading: "The Low AMH Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Establish the real baseline, plan the sequence of cycles, then adjust on what each one actually yields.",
      steps: [
        { title: "Reviewing the previous cycle properly", body: "The stimulation chart matters more than the summary letter: starting dose, days of stimulation, follicle counts at each scan, eggs collected and how many were mature. That record tells us whether the protocol was wrong or the reserve is simply small." },
        { title: "Confirming the reserve", body: "AMH alongside a day 2 to 5 antral follicle count. Where previous testing is old or from an unfamiliar laboratory, it is repeated." },
        { title: "Separating age from reserve", body: "What is realistically achievable is set out in terms of your age as well as your numbers, before any plan is agreed." },
        { title: "Planning the sequence, not the cycle", body: "How many retrievals are intended, over what period, and what each is expected to yield. Agreed up front so no single disappointing result derails the plan." },
        { title: "Stimulation matched to the follicle count", body: "Antagonist protocol, dose set to what the ovary can actually respond with, and in selected cases two retrievals within one menstrual cycle." },
        { title: "Freezing, accumulating and then transferring", body: "Eggs or embryos accumulated until there is enough to test or transfer with a reasonable chance, rather than transferring the first embryo available." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "What commonly runs alongside treatment for a low reserve.",
      items: siblingsFor("mumbai", "Mumbai", "ovarian-reserve"),
    },

    faqHeading: "Low AMH Treatment in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "My last cycle gave three eggs. Should the dose be increased?", a: "Usually not. Beyond a moderate dose the number of eggs is set by how many follicles were recruited that month, not by how much stimulation is given. Increasing the dose adds cost and side effects without adding eggs. The better change is strategy - more retrievals rather than a bigger one." },
      { q: "What is egg accumulation?", a: "Collecting eggs or creating embryos over two or more retrievals and freezing them, then thawing and using them together. If each cycle gives two eggs, three cycles give six, and the chance of at least one healthy embryo rises accordingly. It is the standard approach to a genuinely poor reserve." },
      { q: "Can two retrievals be done in one month?", a: "In selected cases, yes. A second stimulation started in the luteal phase of the same cycle can produce a comparable yield, which is useful when time is pressing. It is not right for everyone and it depends on how the first stimulation went." },
      { q: "Is low AMH the same as poor egg quality?", a: "No, and conflating the two causes a lot of unnecessary distress. AMH reflects how many eggs remain. Quality is driven mainly by age. A woman of 32 with low AMH generally has good-quality eggs in short supply, which is a much more workable problem than the reverse." },
      { q: "How many cycles should I be prepared for, and can they run back to back in Mumbai?", a: "With a very low reserve, plan for two or three retrievals rather than one. Being told at the outset that this is a sequence makes a disappointing single result far easier to absorb, and it stops the plan being abandoned after one cycle that was always going to be small. Consecutive cycles are practical here because the monitoring runs at whichever of the five centres is nearest you - only the retrievals themselves need Ghatkopar, so three cycles do not mean three months of cross-city travel." },
      { q: "When should donor eggs be considered?", a: "When several well-conducted cycles have produced no transferable embryo, or when age and reserve together make that outcome very likely. We raise it as an option rather than a verdict, and we raise it early enough that you have the resources to act on it. It is a conversation we have had with a great many couples in Mumbai since 2015, and nobody is pushed toward it." },
      { q: "Can I have the monitoring scans near home in Mumbai?", a: "Yes. Baseline scans and stimulation monitoring run at Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Only egg collection and the laboratory work need Ghatkopar, which matters when you are planning several cycles in a row." },
      { q: "Will PGT help with low AMH?", a: "Only sometimes. Testing embryos makes sense when there are enough of them to choose between. With one or two embryos from a poor responder, testing can leave you with nothing to transfer and the information rarely changes the decision. It becomes more useful once embryos have been accumulated across cycles." },
    ],

    cta: {
      heading: "Book a poor ovarian reserve consultation in Mumbai",
      subtitle: "Bring your previous stimulation chart. We will tell you whether the protocol was wrong or the reserve is small - and plan the sequence accordingly.",
    },

    layout: {
      hero: "band", why: "cards", areas: "grouped", centres: "mapCards", doctors: "tiles",
      eligibility: "rail", process: "cards", cost: "cards", siblings: "list", whyBfi: "cards", videos: "carousel",
      skin: 17,
      order: [
        "intro",
        "process",
        "why",
        "eligibility",
        "doctors",
        "whyBfi",
        "centres",
        "areas",
        "siblings",
        "calculators",
        "proof",
        "blogs",
        "videos",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}

/* -------------------------------------------------------------------- SURAT */

export function lowAmhSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "low-amh-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Low AMH Treatment",

    keywordTargets: [
      { term: "low amh treatment", volume: 1300, note: "Keyword Planner Dec 2026, India. GSC 22 Sep-20 Dec 2026: 'how to increase amh levels' 496 impressions, avg position 20.2; 'low amh' 268 impressions, avg position 24.1. 7,788 impressions across 554 AMH queries, only 41 clicks." },
      { term: "ayurvedic medicine for low amh", volume: 260, note: "GSC 22 Sep-20 Dec 2026: 'how to increase amh levels' 496 impressions at avg position 20.2 and 'amh increase food' 233 impressions at 9.6 - the demand to raise AMH is real and is answered honestly here." },
      { term: "medicine to increase amh level", volume: 110, note: "Addressed in the intro and the first FAQ." },
      { term: "supplements for low amh", volume: 70 },
    ],

    meta: {
      title: "Low AMH Treatment in Surat | Poor Ovarian Reserve & Fertility",
      description:
        "Low AMH treatment in Surat at Lal Darwaja. An honest answer on whether any medicine raises AMH, what the number really means, and how to use the time you have.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "Low AMH and Poor Ovarian Reserve Treatment in",
      h1Em: "Surat",
      lead:
        "If you have searched for a medicine to raise AMH you will have found dozens. None of them works. The eggs you have cannot be added to - but the time you have can be used far better than it usually is.",
      badges: ["Lal Darwaja centre", "Straight answers on supplements", "AMH confirmed, not assumed", "Timeline set, not deferred"],
    },

    introHeading: "Can AMH Be Increased? The Honest Answer",
    intro: [
      "The honest answer is no. Anti-Mullerian hormone reflects the number of small follicles remaining in the ovary, and that pool is fixed at birth and falls from then on. No tablet, injection, herbal preparation or diet creates new eggs. A reading can rise slightly on a repeat test because laboratory assays differ and the value fluctuates, and that fluctuation is what most products claiming to raise AMH are actually selling. We are putting this first because it is the single most expensive misconception in fertility care, and the cost is not money - it is months.",
      "That matters more in **Surat** than it might elsewhere. A woman handed a low AMH result here is very commonly advised to try an ayurvedic course for three months, then another, and arrives in a fertility clinic a year later with a lower reading and a year less time. Nobody involved intended harm. But [ovarian reserve](/treatments/ovarian-reserve) declines steadily whatever you take, and a year of decline at 36 costs considerably more than it does at 28. We cover this in more depth here: [Understanding ovarian reserve and Rejuvenation: A guide](/blogs/understanding-ovarian-reserve-and-rejuvenation-a-guide).",
      "So the work at Lal Darwaja starts with confirming the result rather than treating it. AMH repeated if the assay is unfamiliar, an antral follicle count on a day 2 to 5 scan, and the result interpreted against your age rather than against a generic reference range. From there the conversation is about timing: how long it is reasonable to try naturally, whether [egg freezing](/treatments/egg-freezing) makes sense if you are not ready to conceive, and what an [IVF cycle](/treatments/ivf) can realistically produce with the follicle count you have. If you are taking a supplement, bring the box - we will tell you plainly whether it interacts with anything, and we will not pretend it is treatment. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Ovarian Reserve Testing Across Surat",
      blurb: "AMH testing, antral follicle counts, consultation and cycle monitoring at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "How Low AMH Is Handled at the Surat Centre",
      cards: [
        { title: "One low reading is not a diagnosis", body: "Assays differ between laboratories and the value varies month to month. The result is confirmed and paired with an antral follicle count before any decision is made on it." },
        { title: "Supplements get a straight answer", body: "DHEA and CoQ10 have modest evidence as adjuncts in selected cases. Herbal preparations have none for raising reserve. We will say which is which rather than leaving you to guess." },
        { title: "The number is read against your age", body: "An AMH of 0.8 at 30 and the same figure at 40 call for different plans. The age-adjusted picture decides the urgency, not the raw value." },
        { title: "A timeline is set at the first visit", body: "How long to try naturally, when to review, and what happens then - fixed in advance, because open-ended waiting is how the reserve quietly runs out." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for Low AMH Treatment",
      blurb: "Low AMH is where false hope is sold hardest. Here the number gets explained, not exploited.",
      cards: [
        { icon: "award", title: "A long view of what the number means", points: ["Fertility since 1983 - in Surat since 2019", "AMH predicts egg quantity, not your chance of a baby", "That distinction changes the whole plan"] },
        { icon: "lab", title: "Egg handling where every egg counts", points: ["Three eggs, not fifteen - handling stops being a detail", "Embryology at Lal Darwaja, under our own supervision", "Same team, same conditions, every cycle"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of low AMH treatment"] },
        { icon: "shield", title: "No supplement that raises a number", points: ["AMH cannot be meaningfully raised - we say so plainly", "Nobody selling otherwise is selling medicine", "We talk about timing, protocol and realistic cycle counts"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Low AMH Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The same team interprets the result, sets the timeline and runs any eventual cycle, so the reserve figures and the response pattern stay in one place rather than being re-established at each new referral.",
    doctors: doctorsFor("surat", "Surat", "Low AMH Treatment"),

    eligibility: {
      heading: "Who Should Have AMH Tested in Surat",
      intro: "Ovarian reserve testing is worth doing in these situations, even if you are not trying to conceive yet:",
      items: [
        "An AMH result that has been called low, from any laboratory",
        "Taking supplements or herbal treatment for low AMH already",
        "Trying to conceive for six months at 35 or above",
        "Cycles that have become shorter over the last year or two",
        "Previous ovarian surgery, especially for a chocolate cyst",
        "A mother or sister who reached menopause before 45",
        "Chemotherapy or radiotherapy at any time in the past",
        "Planning to postpone pregnancy and wanting an accurate picture first",
      ],
    },

    process: {
      heading: "The Low AMH Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Confirm the figure, interpret it properly, and convert it into a timeline instead of a prescription.",
      steps: [
        { title: "Confirming the result", body: "AMH repeated where the original is old or from an unfamiliar assay, with an antral follicle count on a day 2 to 5 scan. Agreement between the two is what makes the result dependable." },
        { title: "Reviewing what you are already taking", body: "Bring the packets. Interactions are checked, anything useful is kept, and anything that is only costing you time is identified as such." },
        { title: "Interpreting against your age", body: "The same number carries very different implications at 29 and at 39. Urgency is set by the combination, not by the figure alone." },
        { title: "Completing the picture", body: "Tubal assessment, a semen analysis for your partner, thyroid and prolactin. Low reserve is frequently not the only factor present." },
        { title: "Agreeing a timeline", body: "A defined period of trying naturally where that is reasonable, with a fixed review date - or a direct move to treatment where the numbers do not support waiting." },
        { title: "Treatment designed for a small reserve", body: "Where IVF is indicated, dosing matched to the follicle count, and accumulation across cycles rather than one maximal attempt. Egg freezing discussed where conception is being deferred." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What follows a confirmed low ovarian reserve result.",
      items: siblingsFor("surat", "Surat", "ovarian-reserve"),
    },

    faqHeading: "Low AMH Treatment in Surat - Frequently Asked Questions",
    faqs: [
      { q: "Is there any ayurvedic medicine that increases AMH?", a: "No. There is no good evidence that any herbal preparation increases ovarian reserve, and a great deal of advertising in Surat and across Gujarat claiming otherwise. Where a reading appears to rise after treatment, it is almost always assay variation or normal fluctuation rather than new eggs. We will not tell you to stop something harmless, but the months spent waiting for it to work are months of continued decline, and that is the genuine cost." },
      { q: "My AMH went up on the second test. Does that mean it is improving?", a: "Almost certainly not. Different laboratories use different assays, and even the same assay varies between cycles. A rise of a few decimal points is noise. It is one of the reasons we pair AMH with an antral follicle count, which is harder to argue with." },
      { q: "Do DHEA and CoQ10 work?", a: "They have been studied far more seriously than herbal products, and the evidence is weak but genuine in some poor responders - a possible modest effect on response, not on the size of the egg pool. We may suggest them alongside a planned cycle. We would not advise delaying treatment for three months to see whether they help." },
      { q: "Does low AMH mean I will have an early menopause?", a: "It is associated with an earlier menopause but predicts the timing poorly. Many women with low AMH in their early thirties continue to have regular cycles for another ten or fifteen years. It is a reason to bring your plans forward, not a date on a calendar." },
      { q: "Can I conceive naturally with low AMH?", a: "Yes. AMH is a good predictor of how many eggs an IVF cycle will yield and a poor predictor of natural conception, especially under 35. Ovulation still happens; there are simply fewer reserves behind it. That is why we usually set a defined period of trying rather than moving straight to treatment in younger women." },
      { q: "What is a normal AMH for my age?", a: "The expected range falls steadily - broadly around 3 to 4 ng/ml in the mid-twenties down to below 1 by the late thirties, with wide individual variation. Comparing your value to a single reference range without reference to your age is one of the commonest reasons women are unnecessarily alarmed, or wrongly reassured. Bring the report to Lal Darwaja and we will read it against your age and your follicle count rather than against the printed range." },
      { q: "Should I freeze my eggs instead of treating this?", a: "If you are under about 35, have a low reserve and are not in a position to conceive soon, freezing is worth serious consideration - and sooner is better, because both number and quality fall. We will give you an honest estimate of how many eggs a cycle is likely to produce, since at a very low reserve that number decides whether freezing is worthwhile at all." },
      { q: "How quickly should I act, and how soon can I be seen in Surat?", a: "Faster than most people are advised to. The decline is gradual, not sudden, but it does not pause while you consider options. Both the AMH and the antral follicle count can usually be arranged at Lal Darwaja within a week of calling, and the timeline conversation happens once we have both in front of us. Getting that far costs very little and protects the time you still have." },
    ],

    cta: {
      heading: "Get a straight answer on your AMH in Surat",
      subtitle: "Result confirmed, follicles counted, supplements reviewed honestly - and a timeline you can actually plan around.",
    },

    layout: {
      hero: "marquee", why: "cards", areas: "band", centres: "rows", doctors: "grid",
      eligibility: "checklist", process: "timeline", cost: "table", siblings: "strip", whyBfi: "rows", videos: "tint",
      skin: 18,
      order: [
        "intro",
        "process",
        "eligibility",
        "centres",
        "whyBfi",
        "why",
        "doctors",
        "videos",
        "areas",
        "siblings",
        "blogs",
        "calculators",
        "proof",
        "faqs",
      ],
    },
    reviewsKey: f.reviewsKey,
  };
}
