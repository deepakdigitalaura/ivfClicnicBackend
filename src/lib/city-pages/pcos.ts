/* =====================================================================
 * PCOS × city pages.
 * ---------------------------------------------------------------------
 * Why these pages exist, and why they are not a template:
 *
 * The competitor set here is unusually weak. Birla Fertility's PCOS city
 * pages (checked 22 Dec 2026: /treatment/pcos-treatment-in-surat/ and
 * /treatment/pcos-treatment-in-chandigarh/) carry a byte-for-byte
 * identical heading tree - "What is PCOS?", "PCOS Symptoms", "PCOS
 * Causes", "PCOS Diagnosis" - with only the city name substituted. That
 * is the doorway pattern kit.ts was written to avoid, and it is also why
 * none of those pages says anything a reader in that city could not get
 * from the national page.
 *
 * These three pages take the opposite route. The clinical spine of PCOS
 * is the same everywhere, so what changes per city is the decision each
 * city's patients are actually facing:
 *
 *   Ahmedabad - the longest-running centre (1998) and the largest share
 *     of young, newly diagnosed women. The page is written around "I have
 *     just been told I have PCOS" and leads with what does NOT need IVF.
 *   Mumbai - five centres, commuting patients, more women who have
 *     already had letrozole or metformin elsewhere. The page is written
 *     around "the tablets did not work, what now" and around scheduling.
 *   Surat - one centre, a referral pattern dominated by irregular cycles
 *     and weight-linked anovulation, and a strong OHSS concern because
 *     PCOS ovaries over-respond. The page leads with safety.
 *
 * Cost: the clinic cost sheet (17 Dec 2026) publishes no PCOS figure -
 * PCOS is a diagnosis, not a priced procedure - so no page here carries a
 * cost section rather than quoting a guessed number.
 *
 * Keyword evidence (recorded per page in keywordTargets):
 *   - "pcos treatment in ahmedabad" 30/mo (Keyword Planner, Dec 2026)
 *   - "best pcos doctor in ahmedabad" 10/mo, currently landing on
 *     /treatments/pcos at avg position 10 (Nov 2026 city keyword report)
 *   - "best pcos doctor in mumbai" 70/mo, "pcos doctor in mumbai" 10/mo,
 *     "best endocrinologist in mumbai for pcos" 40/mo
 *   - "how to conceive naturally with pcos" 170/mo, "how to get pregnant
 *     with pcos quickly naturally" 90/mo - informational, answered in the
 *     FAQ block rather than targeted in the H1.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function pcosAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "pcos-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "PCOS Treatment",

    keywordTargets: [
      { term: "pcos treatment in ahmedabad", volume: 30, note: "Keyword Planner, Dec 2026. Primary term - sits in the H1 and the intro H2." },
      { term: "best pcos doctor in ahmedabad", volume: 10, note: "GSC 22 Sep-20 Dec 2026: 3 impressions, avg position 29.3, landing on /treatments/pcos." },
      { term: "pcos specialist in ahmedabad", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "pcod treatment in ahmedabad", volume: 0, note: "PCOD is the commoner lay spelling locally; carried in the intro and an FAQ, not in the H1." },
    ],

    meta: {
      title: "PCOS Treatment in Ahmedabad | Ovulation, Cycles & Fertility",
      description:
        "PCOS treatment in Ahmedabad at Bavishi Fertility Institute. Diagnosis done properly, ovulation restored with the simplest effective step, and IVF only when it is genuinely needed.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "PCOS Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Most women with PCOS conceive without IVF. The work is to confirm the diagnosis properly, restore ovulation with the smallest effective step, and escalate only when that has genuinely been given a fair trial.",
      badges: ["Rotterdam criteria applied", "Ovulation tracked, not assumed", "IVF only when needed", "Paldi · SBR · Nikol"],
    },

    introHeading: "How PCOS Is Diagnosed and Treated in Ahmedabad",
    intro: [
      "Polycystic ovary syndrome is the single commonest reason for irregular ovulation, and in **Ahmedabad** it is also the single commonest label applied without the tests that justify it. A scan showing multiple small follicles is not [PCOS](/treatments/pcos). The diagnosis needs two of three things present - irregular or absent ovulation, clinical or biochemical signs of excess androgen, and the characteristic ovarian appearance - with thyroid disease, raised prolactin and late-onset adrenal hyperplasia excluded first. We start every PCOS consultation by checking whether that work was actually done.",
      "It matters because the treatment follows the finding. A woman who is ovulating regularly and has polycystic-looking ovaries needs reassurance and nothing else. A woman who has not had a period in four months needs ovulation induction and an endometrial safety plan. A woman with insulin resistance and a BMI in the obese range gains more from eight per cent weight loss than from any tablet we can write. Treating all three as 'PCOS patients' is how people end up in an [IVF cycle](/treatments/ivf) that was never necessary. Related reading: [From diagnosis to conception: Managing PCOS for a healthy pregnancy](/blogs/from-diagnosis-to-conception-managing-pcos-for-a-healthy-pregnancy).",
      "Couples comparing the **best PCOS treatment in Ahmedabad** are usually comparing how conservative each clinic is. **Bavishi Fertility Institute** has run in [Ahmedabad](/locations/ahmedabad) since 1998, and the PCOS pathway here is deliberately conservative at the front end. Letrozole first, tracked with scans rather than assumed. Gonadotrophins and [IUI](/treatments/iui) next if that fails. IVF after that - and when PCOS does reach IVF, it is treated as a high-response cycle from day one, because PCOS ovaries are the ones that over-respond and OHSS is the complication we are working hardest to avoid.",
    ],

    areasServed: {
      heading: "PCOS Consultations Across Ahmedabad",
      blurb: "Consultation, bloods and follicular tracking at Paldi, Sindhu Bhavan Road or Nikol, with the laboratory work at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "How PCOS Is Treated at Bavishi Fertility Institute, Ahmedabad",
      cards: [
        { title: "The label gets checked first", body: "Rotterdam criteria applied properly, with thyroid, prolactin and adrenal causes excluded. Polycystic-looking ovaries on a scan, by themselves, are not a diagnosis and are not treated as one." },
        { title: "Weight is discussed honestly, not moralised", body: "Where BMI is raised, a five to ten per cent reduction restores ovulation in a meaningful proportion of women. We say so plainly, give a realistic target, and do not withhold treatment while waiting for it." },
        { title: "Letrozole before anything stronger", body: "Letrozole produces higher live birth rates than clomiphene in PCOS and is the first-line drug here. Cycles are tracked with scans, so a non-response is identified in weeks rather than after six wasted months." },
        { title: "OHSS is designed out of the IVF cycle", body: "PCOS ovaries over-respond. Antagonist protocol, lower starting dose, agonist trigger and freeze-all where the response is high - the plan assumes the risk rather than reacting to it." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for PCOS Treatment in Ahmedabad",
      blurb: "PCOS is common, and most of it is treated badly - a scan, a tablet, no follow-up.",
      cards: [
        { icon: "award", title: "Decades of PCOS, not a textbook", points: ["Fertility since 1983 - it is the only thing we do", "In Ahmedabad since 1998", "One of our commonest cases - judgement from real cycles"] },
        { icon: "lab", title: "Tracking and hormones in-house", points: ["Our own hormone assays - no waiting on outside reports", "Every cycle scan-tracked - we watch the follicle grow", "Adjusted in days - not after six wasted months"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same PCOS treatment protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "We say when IVF is not next", points: ["Letrozole first - if it was never properly tried", "No cycle sold without a reason to run it", "Cheaper for you, and the honest answer"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "PCOS Doctors at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "PCOS sits between gynaecology and endocrinology. The consultation covers cycles, androgen symptoms, metabolic risk and fertility together, rather than treating only the part you came in about.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "PCOS Treatment"),

    eligibility: {
      heading: "Who Should Be Assessed for PCOS?",
      intro: "A PCOS assessment is worth doing if any of these apply, whether or not you are trying to conceive right now:",
      items: [
        "Cycles longer than 35 days, or fewer than eight periods a year",
        "No period for three months or more without pregnancy",
        "Unwanted hair growth on the face, chest or abdomen, or persistent adult acne",
        "Weight gain concentrated around the abdomen, or difficulty losing weight",
        "A scan reported as polycystic ovaries, whether or not symptoms are present",
        "Trying to conceive for a year with irregular cycles",
        "A first-degree relative with PCOS or early type 2 diabetes",
        "Recurrent early miscarriage with irregular cycles",
      ],
    },

    process: {
      heading: "The PCOS Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Confirm, correct, track, and escalate only when the previous step has had a genuine trial.",
      steps: [
        { title: "Confirming the diagnosis", body: "History, examination, day 2-3 bloods including FSH, LH, AMH, testosterone, TSH and prolactin, and a transvaginal scan for antral follicle count. Thyroid and prolactin disorders are excluded before PCOS is accepted as the answer." },
        { title: "Metabolic screening", body: "Fasting glucose and insulin, HbA1c and a lipid profile. PCOS carries a real long-term risk of type 2 diabetes, and that is worth knowing at 26 rather than at 46." },
        { title: "Lifestyle and weight, where relevant", body: "A specific, achievable target rather than an instruction to lose weight. Where BMI is normal, this step is skipped entirely - lean PCOS is common and is not treated with a diet sheet." },
        { title: "Ovulation induction with letrozole", body: "Usually days 3 to 7, with follicular tracking from around day 9. The aim is one mature follicle, not several. Dose is stepped up over cycles where there is no response." },
        { title: "Gonadotrophins and IUI", body: "Where letrozole fails, low-dose injectable stimulation with careful tracking, often with IUI. This is the step where over-response must be watched most closely." },
        { title: "IVF, planned as a high-response cycle", body: "If the simpler routes have had a fair trial. Antagonist protocol, conservative dosing, agonist trigger and a freeze-all strategy where oestradiol or follicle numbers are high." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What a PCOS work-up commonly leads to, and what sits alongside it.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "pcos"),
    },

    faqHeading: "PCOS Treatment in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "Which Bavishi centre in Ahmedabad should I go to for PCOS treatment?", a: "Start at whichever of the three is nearest - Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) or [Nikol](/locations/ahmedabad/nikol). All three run the same PCOS protocol, consultations and follicular tracking scans happen at all three, and records are shared, so you can begin at one centre and continue at another. Only laboratory work that needs the embryology unit is centralised at Paldi." },
      { q: "Can I get pregnant with PCOS without IVF?", a: "Most women with PCOS do. Ovulation induction with letrozole, properly tracked, achieves pregnancy in a large majority over several cycles, and weight reduction alone restores ovulation in a meaningful proportion of those with a raised BMI. IVF is reserved for women in whom induction has genuinely failed, or where another factor - tubal disease, significant male factor, age - is present alongside the PCOS." },
      { q: "How long should I stay on letrozole before moving on?", a: "Around six ovulatory cycles is the usual limit. The important word is ovulatory: six cycles in which you did not actually ovulate are not a trial of the drug, they are six months lost. That is why cycles are tracked with scans here rather than assumed from a tablet having been taken." },
      { q: "I am not overweight. Can I still have PCOS?", a: "Yes. Lean PCOS is common and is frequently missed because the woman does not fit the expected picture. The diagnosis rests on ovulation, androgens and the ovarian appearance - not on BMI. The treatment path is the same, minus the weight component." },
      { q: "Does PCOS mean I will get diabetes?", a: "It raises the risk substantially; it does not make it certain. That is exactly why the metabolic screen is part of the first visit rather than something deferred - the fasting insulin, HbA1c and lipids are run in our own [Paldi](/locations/ahmedabad/paldi) laboratory, so the results are back within days instead of waiting on an outside report. Knowing your fasting insulin and HbA1c in your twenties gives you decades in which to act on them." },
      { q: "Will PCOS treatment clear my acne and excess facial hair?", a: "Partly, and slowly. Hormonal treatment and weight reduction improve acne within a few months. Hair growth responds far more slowly, because the follicle cycle is long and visible change takes six months to a year. It is also worth knowing that the drugs used to restore ovulation are not the drugs used for hirsutism, and several of the latter cannot be taken while trying to conceive. We will say which problem each prescription is actually treating rather than implying one tablet handles both." },
      { q: "What does PCOS treatment cost in Ahmedabad?", a: "The first cost is the consultation with the baseline hormone and metabolic screen. After that, a tracked ovulation induction cycle - scans plus tablets - is modest compared with any form of assisted treatment. There is no PCOS package on the clinic cost sheet, because what you actually need depends on whether this turns out to be a tracking cycle, an IUI or an IVF cycle. You get an itemised estimate at the first visit rather than a headline figure now." },
      { q: "Can PCOS be cured?", a: "No, and anyone promising a cure is selling something. It is a lifelong condition whose expression changes - cycles often become more regular in the late thirties, and symptoms respond well to weight and metabolic management. What can be fixed is the thing you came about: ovulation, and therefore fertility." },
    ],

    cta: {
      heading: "Book a PCOS assessment in Ahmedabad",
      subtitle: "A full assessment in Ahmedabad - cycles, hormones, metabolic screen and a scan - then the simplest treatment that will actually restore ovulation.",
    },

    layout: {
      hero: "ledger", why: "cards", areas: "chips", centres: "mapCards", doctors: "rows",
      eligibility: "checklist", process: "stepper", cost: "panel", siblings: "cards", whyBfi: "cards", videos: "grid",
      skin: 22,
      order: [
        "intro",
        "why",
        "whyBfi",
        "eligibility",
        "process",
        "centres",
        "doctors",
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

export function pcosMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "pcos-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "PCOS Treatment",

    keywordTargets: [
      { term: "best pcos doctor in mumbai", volume: 70, note: "Keyword Planner, Dec 2026. The strongest city term for this topic in any of the three cities. Deliberately NOT in the H1: this is a treatment page, and an H1 promising a doctor listing misreads the page for both Google and the reader. Served by the doctors H2, the meta title and an FAQ instead." },
      { term: "best endocrinologist in mumbai for pcos", volume: 40, note: "Metabolic intent. Answered by the metabolic screening step and an FAQ rather than by claiming an endocrinology department." },
      { term: "pcos doctor in mumbai", volume: 10 },
      { term: "pcos treatment in mumbai", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect. Carries the H1, because it is what the page actually delivers." },
    ],

    meta: {
      title: "PCOS Treatment in Mumbai | PCOS Doctors & Ovulation Care",
      description:
        "PCOS treatment in Mumbai across five Bavishi centres. For women whose tablets have not worked - a proper reassessment, tracked ovulation, and scan visits planned around the commute.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "PCOS Treatment in",
      h1Em: "Mumbai",
      lead:
        "Most women who reach us in Mumbai have already taken something for PCOS. The question is rarely which tablet - it is whether the diagnosis was right, whether ovulation was ever actually confirmed, and what the next honest step is.",
      badges: ["Five centres across Mumbai", "Second opinions welcome", "Tracked, not assumed, ovulation", "Ghatkopar laboratory"],
    },

    introHeading: "PCOS Treatment in Mumbai - What the Assessment Covers",
    intro: [
      "**Mumbai**'s [PCOS](/treatments/pcos) patients arrive differently from Ahmedabad's. By the time a woman books here she has usually had two or three courses of clomiphene or letrozole from a local gynaecologist, sometimes metformin alongside, and a scan report she has read many times. What she rarely has is evidence that she actually ovulated on any of those cycles. A tablet taken is not a cycle tracked, and the distinction decides whether the last six months were a treatment failure or simply an untested assumption.",
      "So the first visit here is a reassessment rather than a new prescription. We repeat the hormone profile if it is old or incomplete, count antral follicles ourselves, and look hard at whether anything other than PCOS is in the picture - thyroid disease and raised prolactin both mimic it, and both are easy to treat once named. Where previous letrozole cycles were genuinely ovulatory and still did not produce a pregnancy, that is useful information and it moves the plan forward rather than repeating it. We cover this in more depth here: [How Long Does Femara Stay in Your System?](/blogs/how-long-does-femara-stay-in-your-system).",
      "The practical side matters here more than in the other two cities. Ovulation tracking means three or four short scan visits inside a ten-day window, and a [Borivali](/locations/mumbai/borivali) to [Ghatkopar](/locations/mumbai/ghatkopar) trip in peak traffic is not a small thing to ask four times. With centres at Ghatkopar, [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), Borivali and [Vashi](/locations/mumbai/vashi), tracking scans are done at whichever is nearest to you, and only the laboratory work is centralised. Cycles do not get abandoned because the appointments were in the wrong part of the city. Women searching for the **best PCOS doctor in Mumbai** are usually looking for someone who will confirm the diagnosis properly before treating it. Every Bavishi centre in the city is listed on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "PCOS Care Across the Mumbai Region",
      blurb: "Consultations and follicular tracking at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with the embryology laboratory at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Common Gaps in Earlier PCOS Treatment",
      cards: [
        { title: "Ovulation was never confirmed", body: "Cycles are counted here only if a scan showed a follicle grow and rupture. Six months of tablets without tracking is not a failed treatment - it is an untested one, and it changes what we recommend next." },
        { title: "The diagnosis may not be PCOS", body: "Thyroid disease, raised prolactin and late-onset adrenal hyperplasia all produce irregular cycles. Each is treatable, and each is sometimes sitting underneath a PCOS label applied from a scan alone." },
        { title: "Scans fit around the commute", body: "Tracking needs three or four visits in ten days. Doing them at your nearest centre rather than at the laboratory is the difference between completing a cycle and abandoning it." },
        { title: "IVF is not the automatic next step", body: "Where letrozole was never properly trialled, we trial it properly. Moving to [IVF](/treatments/ivf) because the previous attempt was untracked is an expensive way to correct a record-keeping problem." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for PCOS Treatment",
      blurb: "PCOS is common, and most of it is treated badly - a scan, a tablet, no follow-up.",
      cards: [
        { icon: "award", title: "Decades of PCOS, not a textbook", points: ["Fertility since 1983 - it is the only thing we do", "In Mumbai since 2015", "One of our commonest cases - judgement from real cycles"] },
        { icon: "lab", title: "Tracking and hormones in-house", points: ["Our own hormone assays - no waiting on outside reports", "Every cycle scan-tracked - we watch the follicle grow", "Adjusted in days - not after six wasted months"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "We say when IVF is not next", points: ["Letrozole first - if it was never properly tried", "No cycle sold without a reason to run it", "Cheaper for you, and the honest answer"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "PCOS Doctors and Fertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "PCOS is a reproductive and a metabolic condition at the same time. The consultation covers both, and where a dedicated endocrinology opinion is genuinely needed we say so rather than managing around it.",
    doctors: doctorsFor("mumbai", "Mumbai", "PCOS Treatment"),

    eligibility: {
      heading: "Who Should See a PCOS Doctor in Mumbai",
      intro: "A second opinion is likely to change something if any of these describe your situation:",
      items: [
        "Three or more cycles of clomiphene or letrozole with no scan tracking",
        "A PCOS diagnosis made from an ultrasound report alone",
        "Irregular cycles with normal androgen levels and no scan confirmation",
        "Metformin started without a fasting insulin or HbA1c result",
        "Told to lose weight with no other plan offered, at a normal BMI",
        "Ovulation confirmed on several cycles but still no pregnancy after a year",
        "Advised to go straight to IVF after a single failed induction cycle",
        "Cycles abandoned mid-way because the scan appointments were unworkable",
      ],
    },

    process: {
      heading: "The PCOS Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Rebuild the picture from evidence, then decide whether to repeat, escalate or change direction.",
      steps: [
        { title: "Reviewing what has already been done", body: "Previous prescriptions, scan reports and blood results are read in order. The question being answered is narrow: on which of those cycles did ovulation actually occur?" },
        { title: "Repeating what needs repeating", body: "Day 2-3 FSH, LH, AMH, testosterone, TSH and prolactin where the existing results are old, incomplete or inconsistent with the picture. Antral follicle count done here rather than taken from a report." },
        { title: "Excluding the mimics", body: "Thyroid dysfunction, hyperprolactinaemia and non-classical adrenal hyperplasia are ruled out explicitly. Each one produces the same irregular cycles and each has a different, simpler treatment." },
        { title: "Metabolic assessment", body: "Fasting glucose and insulin, HbA1c, lipids. This is the part most often skipped elsewhere, and it is what the 'endocrinologist for PCOS' search is usually reaching for." },
        { title: "A tracked induction cycle", body: "Letrozole with serial scans at the centre nearest you, so the cycle produces an answer either way. One mature follicle is the target; the cycle is cancelled rather than risked if too many develop." },
        { title: "Escalation, if it is justified", body: "Gonadotrophins with [IUI](/treatments/iui), then IVF. By this stage the decision rests on tracked cycles rather than on assumption - which is the whole point of starting again." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "Where PCOS care commonly leads once induction has been given a fair trial.",
      items: siblingsFor("mumbai", "Mumbai", "pcos"),
    },

    faqHeading: "PCOS Treatment in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "I have taken letrozole for six months already. Will you just repeat it?", a: "Only if those cycles were not tracked. If scans confirmed that you ovulated on them and you still did not conceive, repeating the same drug is not the answer and we will move on. If nobody checked, then strictly speaking the drug has not been trialled yet, and one properly monitored cycle tells us more than another six unmonitored ones." },
      { q: "Can I have my PCOS scans near home in Mumbai and the rest at Ghatkopar?", a: "Yes, and that is how most Mumbai cycles run. Consultation and follicular tracking happen at whichever of the five centres suits you - Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Only the laboratory work that needs the embryology unit is centralised at Ghatkopar." },
      { q: "Do I need an endocrinologist rather than a fertility specialist for PCOS?", a: "For the fertility side, no - ovulation induction and IVF are reproductive medicine. For the metabolic side, usually no either: fasting insulin, HbA1c and lipids are part of the work-up here. Where there is frank diabetes, severe insulin resistance or a suspected adrenal or pituitary cause, a dedicated endocrinology opinion is genuinely useful and we will refer rather than manage it ourselves." },
      { q: "My scan says polycystic ovaries but my periods are regular. Is that PCOS?", a: "Probably not. Polycystic-looking ovaries are found in roughly a fifth of women of reproductive age, many of whom ovulate perfectly well. Without irregular ovulation or androgen features, the appearance alone does not meet the diagnostic criteria and does not need treating." },
      { q: "Does PCOS raise the risk of miscarriage?", a: "There is a modestly increased risk, linked mainly to insulin resistance and raised BMI rather than to the ovarian picture. It is one of the reasons the metabolic screen is done before conception rather than after a loss, and it is part of the first PCOS visit at every one of our Mumbai centres rather than an extra you have to ask for." },
      { q: "Is IVF more likely to work for PCOS?", a: "Egg numbers in PCOS are usually generous, and in that narrow sense cycles often yield well. The trade-off is over-response and OHSS risk, which is why the protocol is deliberately conservative. Good numbers are not the same as a good cycle, and we would rather freeze everything and transfer later than push a cycle that is running hot." },
      { q: "Will losing weight really make a difference?", a: "Where BMI is raised, a five to ten per cent reduction restores ovulation in a substantial minority of women - enough that it is worth attempting alongside treatment. Where BMI is normal, it will not help and we will not ask you to try." },
      { q: "How do I choose the best PCOS doctor in Mumbai?", a: "Ask what the first visit actually includes. A PCOS consultation that produces a scan and a tablet, with no fasting insulin, no HbA1c, no thyroid or prolactin check and no follow-up scan, has not assessed you - it has guessed. Then ask whether your induction cycles will be scan-tracked, because an untracked cycle cannot tell you whether the drug worked or whether you simply did not ovulate. Those two answers separate a fertility specialist treating PCOS from a clinic dispensing it. For context: we have done fertility treatment and nothing else since 1983, and have been in Mumbai since 2015 across five centres." },
    ],

    cta: {
      heading: "Book a PCOS consultation in Mumbai",
      subtitle: "Previous prescriptions, scans and blood results reviewed in Mumbai - then one tracked cycle that actually answers the question.",
    },

    layout: {
      hero: "answer", why: "cards", areas: "grouped", centres: "rows", doctors: "tiles",
      eligibility: "split", process: "cards", cost: "cards", siblings: "cards", whyBfi: "rows", videos: "carousel",
      skin: 23,
      order: [
        "intro",
        "why",
        "process",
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

export function pcosSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "pcos-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "PCOS Treatment",

    keywordTargets: [
      { term: "pcos treatment in surat", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect. Birla Fertility holds a page on this exact term, so the H1 matches it directly." },
      { term: "pcod treatment in surat", volume: 0, note: "PCOD is the commoner local spelling, but it is deliberately NOT in the H1 - the H1 names the condition once, as PCOS. PCOD is carried in the meta description, the intro and a dedicated FAQ instead." },
      { term: "irregular periods treatment in surat", volume: 0, note: "The symptom most Surat referrals actually arrive with - the eligibility H2 is written around it." },
      { term: "pcos specialist in surat", volume: 0 },
    ],

    meta: {
      title: "PCOS Treatment in Surat | Irregular Periods & Fertility",
      description:
        "PCOS and PCOD treatment in Surat at Lal Darwaja. Irregular cycles investigated properly, ovulation restored safely, and stimulation planned so that over-response is avoided.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "PCOS Treatment in",
      h1Em: "Surat",
      lead:
        "PCOS ovaries respond strongly - sometimes too strongly. Restoring ovulation safely matters as much as restoring it at all, and that is the principle the whole pathway here is built on.",
      badges: ["Lal Darwaja centre", "Over-response actively avoided", "Cycles tracked with scans", "Full metabolic screen"],
    },

    introHeading: "PCOS Treatment in Surat - Restoring Ovulation Safely",
    intro: [
      "Almost everyone who comes to the **Surat** centre about [PCOS](/treatments/pcos) comes because of the periods. Four cycles a year, or two, or none since a stopped contraceptive - the fertility concern usually arrives second, once the irregularity has been going on long enough to worry about. Both deserve attention, and the order matters less than the fact that the investigation is the same: confirm whether ovulation is happening, confirm why not, and exclude the conditions that look identical from the outside.",
      "PCOS is the likeliest answer but not the only one. Thyroid disease and raised prolactin produce the same picture and have far simpler treatments. Absent periods with a low antral follicle count is a different problem altogether and must not be managed as PCOS. We do the bloods and the scan before accepting the label, because a wrong label here leads to months of the wrong drug. If you want to read further: [The link between PCOS and Infertility](/blogs/the-link-between-pcos-and-infertility).",
      "Once PCOS is confirmed, the defining feature of these ovaries is how briskly they respond. A high antral follicle count is an advantage when the aim is egg numbers and a hazard when the aim is a single mature follicle. Every dosing decision here is made with that in mind - starting low, scanning rather than assuming, and cancelling a cycle that has recruited too many follicles instead of proceeding with it. Ovarian hyperstimulation is the one complication of fertility treatment that can land a healthy young woman in hospital, and it is nearly always preventable. You can see each centre, with maps, on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "PCOS Consultations Across Surat",
      blurb: "Consultation, hormone profile, scanning and follicular tracking at the Lal Darwaja centre, serving the whole of Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "How PCOS Ovulation Treatment Is Kept Safe",
      cards: [
        { title: "Low start, scan early", body: "Stimulation begins at the lower end of the range and the first scan comes early. It is far easier to add dose than to undo an ovary that has already recruited fifteen follicles." },
        { title: "A cycle will be cancelled if it needs to be", body: "Too many follicles means the cycle is converted, cancelled or frozen rather than triggered. That conversation is had before you start, not after the scan that forces it." },
        { title: "Antagonist protocol and agonist trigger for IVF", body: "The combination that most reduces OHSS risk in high responders. Used as the default in PCOS here, not as a rescue when the numbers already look dangerous." },
        { title: "Irregular periods get treated as a health issue too", body: "Long gaps between periods leave the endometrium unopposed. Even where pregnancy is not the current goal, cycles are regulated for endometrial safety rather than left alone." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for PCOS Treatment",
      blurb: "PCOS is common, and most of it is treated badly - a scan, a tablet, no follow-up.",
      cards: [
        { icon: "award", title: "Decades of PCOS, not a textbook", points: ["Fertility since 1983 - it is the only thing we do", "In Surat since 2019", "One of our commonest cases - judgement from real cycles"] },
        { icon: "lab", title: "Tracking and hormones in-house", points: ["Our own hormone assays - no waiting on outside reports", "Every cycle scan-tracked - we watch the follicle grow", "Adjusted in days - not after six wasted months"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of PCOS treatment"] },
        { icon: "shield", title: "We say when IVF is not next", points: ["Letrozole first - if it was never properly tried", "No cycle sold without a reason to run it", "Cheaper for you, and the honest answer"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "PCOS Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The same team manages the cycle from the first hormone profile through to any eventual IVF, so the dosing history and the ovarian response pattern stay with one set of hands.",
    doctors: doctorsFor("surat", "Surat", "PCOS Treatment"),

    eligibility: {
      heading: "Who Should Be Treated for PCOS or Irregular Periods in Surat",
      intro: "Irregular cycles are common and are not always PCOS. These are the situations where an investigation is clearly warranted:",
      items: [
        "Fewer than eight periods a year, or cycles consistently over 35 days",
        "No period for three months or more, with pregnancy excluded",
        "Periods that were regular and have become irregular over the last year",
        "Irregular cycles continuing more than six months after stopping contraception",
        "Very heavy or prolonged bleeding after a long gap",
        "Irregular cycles with hair growth, acne or scalp hair thinning",
        "Irregular cycles while trying to conceive, at any duration",
        "A family history of PCOS or early type 2 diabetes with irregular cycles",
      ],
    },

    process: {
      heading: "The PCOS Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Confirm the cause, protect the endometrium, then induce ovulation at the lowest dose that works.",
      steps: [
        { title: "History and examination", body: "Cycle pattern, androgen symptoms, weight history, family history. The examination looks for the clinical signs that support or argue against the diagnosis." },
        { title: "Hormone profile and scan", body: "Day 2-3 FSH, LH, AMH, testosterone, TSH and prolactin, with a transvaginal scan for antral follicle count and endometrial thickness. Thyroid and prolactin causes excluded before PCOS is accepted." },
        { title: "Metabolic screen", body: "Fasting glucose and insulin, HbA1c and lipids. In Surat this is frequently the first time these have been checked, and it changes management often enough to be routine." },
        { title: "Endometrial protection where cycles are very long", body: "A woman who has not bled for several months needs the lining assessed and a withdrawal bleed arranged, whether or not she is trying to conceive. This is a safety step, not a fertility one." },
        { title: "Letrozole with follicular tracking", body: "Low dose first, scans from around day 9. One dominant follicle is the aim. If three or more develop, the cycle is abandoned for that month rather than risked." },
        { title: "Escalation with the same caution", body: "Gonadotrophins and [IUI](/treatments/iui), then [IVF](/treatments/ivf) if required - each step dosed for a high responder from the outset, with freeze-all held in reserve." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What follows a PCOS diagnosis when ovulation induction alone is not enough.",
      items: siblingsFor("surat", "Surat", "pcos"),
    },

    faqHeading: "PCOS Treatment in Surat - Frequently Asked Questions",
    faqs: [
      { q: "Is PCOD different from PCOS?", a: "In common use in Surat the words are used for the same thing. Strictly, PCOD refers to the polycystic appearance of the ovary on ultrasound and PCOS to the syndrome around it - irregular ovulation plus androgen features. Many women are told they have PCOD on the basis of a scan alone, and in a woman with regular cycles and no androgen symptoms that finding needs no treatment." },
      { q: "My periods come only three or four times a year. Is that dangerous in itself?", a: "It needs attention even if you are not trying to conceive. Long gaps mean the endometrium is exposed to oestrogen without the progesterone that normally follows ovulation, and over years that carries a real risk of endometrial overgrowth. Regulating the cycle is a health measure in its own right." },
      { q: "What is OHSS and why do you keep mentioning it?", a: "Ovarian hyperstimulation syndrome is an exaggerated response to fertility drugs - swollen ovaries, fluid collecting in the abdomen, and in severe cases a hospital admission. PCOS is the main risk factor, because these ovaries carry so many small follicles ready to respond. It is largely preventable with low starting doses, close scanning and the right trigger, which is why the protocol at Lal Darwaja is built around it rather than adjusted for it later." },
      { q: "Why would you cancel my cycle?", a: "If a cycle meant to produce one follicle produces four, continuing risks both a dangerous multiple pregnancy and over-response. Cancelling costs a month. Proceeding can cost considerably more. We explain this before the first cycle so it is never a surprise mid-way." },
      { q: "I have been taking ayurvedic medicine for PCOS. Should I stop?", a: "Tell us what you are taking and we will say honestly whether it interacts with anything we prescribe. There is no good evidence that herbal preparations restore ovulation in PCOS, and the real cost is usually the months spent on them. We will not ask you to stop something harmless, but we will not count it as treatment either." },
      { q: "Does PCOS go away after pregnancy?", a: "No, though cycles sometimes become more regular afterwards and again in the late thirties as the follicle count falls. The metabolic side does not improve on its own, which is why the diabetes and lipid screening is worth continuing long after the fertility question is settled." },
      { q: "I live outside Surat. How many visits will PCOS treatment need?", a: "A tracked ovulation induction cycle needs the first consultation plus three or four short scan visits to Lal Darwaja, usually between about day 9 and day 16. For couples travelling in from Navsari, Bardoli, Vyara or Bharuch that is the main practical consideration, and the scan days can often be arranged to suit the journey. What cannot be compressed is the tracking itself - an untracked cycle saves you the trips and wastes the month." },
      { q: "My daughter is unmarried and has been told she has PCOD. Does she need treatment now?", a: "It depends on what she actually has. Polycystic-looking ovaries on a scan, with regular periods and no androgen symptoms, need nothing at all. Long gaps between periods do need attention, whether or not she is trying to conceive, because the endometrium is then exposed to oestrogen without the progesterone that follows ovulation. Treatment at that stage is about cycle regulation and the metabolic picture, not fertility, and it is far better done years before it becomes a fertility question." },
    ],

    cta: {
      heading: "Book a PCOS consultation in Surat",
      subtitle: "Hormone profile, scan and metabolic screen at Lal Darwaja - then ovulation restored at the lowest dose that does the job safely.",
    },

    layout: {
      hero: "editorial", why: "cards", areas: "band", centres: "feature", doctors: "grid",
      eligibility: "rail", process: "timeline", cost: "table", siblings: "cards", whyBfi: "panel", videos: "tint",
      skin: 24,
      order: [
        "intro",
        "why",
        "centres",
        "whyBfi",
        "process",
        "eligibility",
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
