/* =====================================================================
 * Conceive naturally × city pages.
 * ---------------------------------------------------------------------
 * The unusual one in this batch: the demand is large but almost entirely
 * informational and national rather than local. Keyword Planner, Dec
 * 2026 (India): "how to conceive naturally" 1,000/mo, "how to get
 * pregnant fast naturally" 590/mo, "how to get pregnant naturally"
 * 320/mo, "how to conceive naturally with pcos" 170/mo, "how to increase
 * ovulation naturally" 210/mo, "how to increase fertility in women
 * naturally" 110/mo, "how to get pregnant with endometriosis naturally"
 * 90/mo.
 *
 * Almost nobody searches "conceive naturally in Ahmedabad". So these
 * pages are NOT written to win a city query. They are written for the
 * couple who has started searching before deciding to see anyone - the
 * step before a clinic page - and they are honest enough to say when a
 * clinic is not yet needed. The commercial temptation here is to pull
 * everyone into treatment; these pages do the opposite, and that is the
 * point of difference against every competitor page on this topic.
 *
 * Per-city angle:
 *   Ahmedabad - timing and the fertile window, done properly.
 *   Mumbai    - when a year of trying is too long to wait, i.e. the
 *               age-based thresholds for seeking help.
 *   Surat     - the basic tests both partners should have before
 *               assuming nothing is wrong.
 *
 * Cost: none. These pages exist partly to say that many couples need no
 * paid treatment at all, so a cost block would undercut them.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function naturalAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "conceive-naturally-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Natural Conception Care",

    keywordTargets: [
      { term: "how to conceive naturally", volume: 1000, note: "Keyword Planner Dec 2026, India. GSC 22 Sep-20 Dec 2026: 'how to conceive naturally with low amh' 66 impressions, 3 clicks, avg position 3.5." },
      { term: "how to increase ovulation naturally", volume: 210, note: "Carried by the process section on timing and the fertile window." },
      { term: "how to increase fertility in women naturally", volume: 110 },
      { term: "natural conception treatment in ahmedabad", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect. Local demand on this topic is minimal; the page is written for informational intent." },
    ],

    meta: {
      title: "How to Conceive Naturally | Natural Fertility Care in Ahmedabad",
      description:
        "How to conceive naturally - timing, the fertile window and what genuinely improves your chances, plus honest guidance on when a clinic in Ahmedabad is actually needed.",
    },

    hero: {
      eyebrow: "Natural Conception Care in Ahmedabad",
      h1: "How to Conceive Naturally - Guidance in",
      h1Em: "Ahmedabad",
      lead:
        "Most couples trying to conceive do not need fertility treatment. They need accurate information about timing, a realistic view of how long it normally takes, and a clear point at which to seek help.",
      badges: ["Timing explained properly", "No treatment pushed", "Clear point to seek help", "Paldi · SBR · Nikol"],
    },

    introHeading: "How to Conceive Naturally - Timing and the Fertile Window",
    intro: [
      "The single most useful thing for a couple trying to conceive is understanding when conception is actually possible. An egg survives about twelve to twenty-four hours after ovulation. Sperm survive up to about five days in favourable cervical mucus. That gives a fertile window of roughly six days ending on the day of ovulation, and intercourse after ovulation has passed contributes nothing at all. A great many couples who believe they have a fertility problem are simply timing intercourse to the wrong week.",
      "Within that window, the evidence is reassuringly undemanding. Intercourse every two to three days throughout the cycle achieves essentially the same result as careful ovulation tracking, without the stress or the kits - and stress is not a trivial consideration, because scheduled, pressured intercourse is one of the commonest unintended harms of trying too hard. Where cycles are irregular or the fertile window is genuinely difficult to identify, ovulation prediction kits or a few tracking scans help. For a woman with regular twenty-eight to thirty-day cycles, they usually add anxiety rather than information. Related reading: [How to test for female infertility?](/blogs/how-to-test-for-female-infertility).",
      "The second thing worth knowing is how long it normally takes. Roughly eight in ten couples conceive within a year of regular unprotected intercourse, and about half of the remainder conceive in the second year without any treatment at all. Three months of trying is not a fertility problem. Six months is not a fertility problem. That is why this page spends more time on when not to come and see us than on what we could sell you if you did. Full detail sits on our [natural conception](/treatments/conceive-naturally) page. Addresses and timings for all our centres are on the [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Fertility Advice Across Ahmedabad",
      blurb: "Consultation and basic fertility testing at Paldi, Sindhu Bhavan Road or Nikol, with laboratory work at Paldi - for couples who have reached the point where assessment is genuinely useful.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "What Actually Improves Your Chances Naturally",
      cards: [
        { title: "Timing matters more than frequency", body: "The fertile window is the six days ending on ovulation. Intercourse every two to three days across the cycle covers it without tracking, and performs as well as ovulation kits in the evidence." },
        { title: "Weight affects both partners", body: "A BMI well above or below the normal range reduces fertility in women and sperm quality in men. It is one of the few genuinely modifiable factors, and the effect is meaningful rather than marginal." },
        { title: "Smoking and alcohol have real effects", body: "Smoking reduces fertility in both partners and brings menopause forward. Heavy alcohol affects sperm quality. These are not moral points - they are among the few changes with measurable effect." },
        { title: "Most supplements do very little", body: "Folic acid before conception is established and important, for preventing neural tube defects rather than for conception itself. Beyond that, the evidence for fertility supplements is thin, and we will say so." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for Natural Conception Care in Ahmedabad",
      blurb: "Not everyone who walks into a fertility clinic needs treatment. We will say so.",
      cards: [
        { icon: "award", title: "A fertility unit willing to send you home", points: ["Fertility since 1983 - in Ahmedabad since 1998", "Many couples need timing and reassurance, not treatment", "Saying so costs us a treatment and saves you one"] },
        { icon: "lab", title: "Four basic tests, read as one picture", points: ["Semen analysis, AMH, thyroid, tubal patency", "All four available through Paldi", "Read together, not as four separate reports"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same natural conception care protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "A clear line for when to stop waiting", points: ["Under 35 and under a year - waiting is usually right", "Over 35, or a known problem - waiting is expensive", "You get a specific date to come back"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Natural Fertility and Conception Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "If you come to us at six months with regular cycles and no risk factors, we will tell you to keep trying. That is a legitimate consultation outcome and it happens often.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Natural Conception Care"),

    eligibility: {
      heading: "When to See a Fertility Specialist in Ahmedabad",
      intro: "Trying for a few months is normal. These are the situations in which waiting the full year is not sensible:",
      items: [
        "Twelve months of regular unprotected intercourse under the age of 35",
        "Six months of trying at 35 or above",
        "Three to six months of trying at 38 or above",
        "Irregular cycles, or fewer than eight periods a year, at any stage",
        "Severe period pain or a known diagnosis of [endometriosis](/treatments/endometriosis)",
        "Two or more miscarriages",
        "A known male factor, previous testicular surgery or undescended testis",
        "Previous pelvic infection, pelvic surgery or appendicitis with peritonitis",
      ],
    },

    process: {
      heading: "The Fertility Assessment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Find the window, cover it without obsessing over it, and know when to stop waiting.",
      steps: [
        { title: "Work out your cycle length", body: "Count from the first day of one period to the first day of the next, over three cycles. Regular cycles between about 24 and 35 days usually indicate ovulation is happening." },
        { title: "Identify the fertile window", body: "Ovulation occurs roughly fourteen days before the next period, not fourteen days after the last one. The window is the five days before ovulation plus the day itself." },
        { title: "Have intercourse every two to three days", body: "Across the cycle, rather than only in the window. This covers ovulation whenever it occurs, and avoids the pressure of a scheduled attempt." },
        { title: "Use ovulation kits only if cycles are irregular", body: "They detect the LH surge about a day before ovulation. Useful with unpredictable cycles, usually an unnecessary source of anxiety with regular ones." },
        { title: "Address the modifiable factors", body: "Weight, smoking, alcohol, and folic acid for the woman before conception. These matter more than any supplement marketed for fertility." },
        { title: "Set a review date", body: "Twelve months under 35, six months at 35 and over, sooner if any of the risk factors above apply. Fix the date rather than drifting past it." },
      ],
    },
    cost: {
      heading: "Natural Conception Consultation Cost in Ahmedabad",
      blurb:
        "Published figure, the same at all three Ahmedabad centres. Most couples who come to this consultation do not need treatment, and the price reflects that.",
      bands: [
        { label: "Consultation, including personalised medicines", price: "₹6,500" },
      ],
      bandsNote:
        "Covers the consultation and the personalised medication advised with it. The basic tests - semen analysis, AMH, thyroid and tubal patency - are charged separately, and only where they are indicated. A good number of couples leave with timing advice and a review date rather than a treatment plan.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What comes next if natural conception has had a fair trial.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "conceive-naturally"),
    },

    faqHeading: "Conceiving Naturally - Frequently Asked Questions",
    faqs: [
      { q: "How long should it take to get pregnant?", a: "About eight in ten couples conceive within a year of regular unprotected intercourse, and roughly half of the rest conceive during the second year without any treatment. Most of those conceptions happen in the first six months. Three or six months of trying is not evidence of a problem." },
      { q: "When is the best time to have intercourse?", a: "In the six days ending on the day of ovulation - the five days before plus ovulation day itself. After ovulation the egg survives less than a day, so later intercourse does not contribute. Every two to three days across the cycle covers the window reliably without tracking." },
      { q: "Do I need ovulation kits?", a: "Only if your cycles are irregular or you cannot identify the window. They are among the commonest things couples in Ahmedabad arrive having already bought. With regular cycles, intercourse every two to three days performs as well in the evidence and causes far less stress. Kits turn conception into a schedule, and for many couples that does more harm than good." },
      { q: "Does lying down afterwards help?", a: "There is no good evidence that it does. Sperm reach the cervical canal within minutes. Position and posture afterwards are among the many things couples are told to do that make no measurable difference." },
      { q: "Which supplements should I take?", a: "Folic acid before conception and in early pregnancy, which is well established - though its purpose is preventing neural tube defects rather than improving conception. Beyond that, and correcting any identified deficiency such as vitamin D or iron, the evidence for fertility supplements is weak. We will not sell you a stack." },
      { q: "Can stress stop me conceiving?", a: "Severe stress can disturb ovulation, and the pressure of scheduled intercourse genuinely affects some couples' ability to have it at all. But ordinary life stress is not why most people do not conceive, and being told to relax - by a relative in Ahmedabad or by a doctor - is unhelpful as well as inaccurate." },
      { q: "How can I conceive naturally with PCOS?", a: "The obstacle in PCOS is usually that ovulation is not happening regularly, so timing advice alone will not solve it. Where BMI is raised, a five to ten per cent weight reduction restores ovulation in a meaningful proportion of women. Where it does not, ovulation induction with letrozole is simple, well evidenced and not the same thing as IVF." },
      { q: "Should we come in even if it has only been a few months?", a: "If you are under 35 with regular cycles and none of the risk factors, probably not - we would tell you to keep trying, and that is a fair answer. Come sooner if cycles are irregular, if you are 35 or above, if periods are very painful, or if there has been previous pelvic surgery or infection. For reference, a consultation including personalised medicines is ₹6,500, and it can be booked at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) or [Nikol](/locations/ahmedabad/nikol) - so being told to carry on trying is not an expensive answer to get." },
    ],

    cta: {
      heading: "Book a fertility assessment in Ahmedabad",
      subtitle: "If you have reached the point where waiting longer no longer makes sense - and if you have not, we will tell you that too.",
    },

    layout: {
      hero: "frame", why: "band", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "split", process: "stepper", cost: "table", siblings: "cards", whyBfi: "panel", videos: "grid",
      skin: 1,
      order: [
        "intro",
        "process",
        "cost",
        "why",
        "whyBfi",
        "eligibility",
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

export function naturalMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "conceive-naturally-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Natural Conception Care",

    keywordTargets: [
      { term: "how to get pregnant fast naturally", volume: 590, note: "Keyword Planner, Dec 2026, India. The urgency in the phrasing is answered honestly rather than exploited." },
      { term: "how to get pregnant naturally", volume: 320 },
      { term: "how to boost fertility in your 30s naturally", volume: 50, note: "Age-related intent - the spine of this page." },
      { term: "how to conceive naturally after 40", volume: 30 },
    ],

    meta: {
      title: "How to Get Pregnant Naturally | When to Stop Waiting, Mumbai",
      description:
        "How to conceive naturally and when a year of trying is too long to wait. Age-based guidance on seeking help, from Bavishi Fertility Institute's five Mumbai centres.",
    },

    hero: {
      eyebrow: "Natural Conception Care in Mumbai",
      h1: "How to Get Pregnant Naturally - Advice in",
      h1Em: "Mumbai",
      lead:
        "The standard advice is to try for a year before seeking help. That advice was written for couples in their twenties, and following it at thirty-eight can cost more than any treatment will recover.",
      badges: ["Age-based thresholds", "Five centres across Mumbai", "Tested before treated", "No treatment pushed"],
    },

    introHeading: "How to Conceive Naturally - and When a Year Is Too Long to Wait",
    intro: [
      "Advice to try for twelve months before seeking help is sound, and it is sound for a specific group: couples under thirty-five with regular cycles and nothing in the history to suggest a problem. For them, most conceptions happen within a year, and investigating earlier mostly produces anxiety and unnecessary tests. The difficulty is that the same advice is repeated to everyone, including people for whom twelve months is a significant proportion of the time they have left.",
      "Female fertility declines gradually through the thirties and more steeply after about thirty-seven, driven by both the number and the chromosomal quality of the remaining eggs. A woman of thirty-eight who waits a full year before being assessed, then takes three months to complete investigations and another few months to begin treatment, is close to forty before anything happens. Nothing has been done wrong at any single step. The cumulative effect is still substantial, and it is the commonest avoidable loss in fertility care - not a wrong treatment, just a slow start. We cover this in more depth here: [Blocked Fallopian Tubes: How They're Diagnosed and Treated](/blogs/blocked-fallopian-tubes-diagnosis-treatment).",
      "So the useful adjustment is to scale the waiting period to age. Twelve months under thirty-five. Six months at thirty-five and over. Three to six months at thirty-eight and above. Immediately, at any age, if cycles are irregular, periods are severely painful, there have been two or more miscarriages, or there is a known male factor or a history of pelvic surgery or infection. None of that means starting treatment - a first assessment is a few tests and a conversation, and for many couples the result is reassurance and a recommendation to keep trying. The five **Mumbai** centres at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi) make that first step easy to fit around work, which is usually what delays it. See our [natural conception](/treatments/conceive-naturally) page for the full picture. Every Bavishi centre in the city is listed on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Fertility Assessment Across the Mumbai Region",
      blurb: "Consultation and basic fertility testing at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with laboratory work at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "How Long to Wait Before Seeking Help",
      cards: [
        { title: "Under 35 - twelve months", body: "Most couples in this group conceive within a year, and the great majority need nothing. Investigating at three months usually finds nothing and costs peace of mind." },
        { title: "35 to 37 - six months", body: "The decline is real but gradual at this stage. Six months of trying, then an assessment, keeps the options open without rushing into treatment." },
        { title: "38 and above - three to six months", body: "Both egg number and chromosomal quality fall more steeply here. The cost of waiting rises every month, and the assessment itself is quick and non-invasive." },
        { title: "Any age, if something is wrong - now", body: "Irregular cycles, severe period pain, two or more miscarriages, a known male factor, or previous pelvic surgery or infection. These do not improve with waiting." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for Natural Conception Care",
      blurb: "Not everyone who walks into a fertility clinic needs treatment. We will say so.",
      cards: [
        { icon: "award", title: "A fertility unit willing to send you home", points: ["Fertility since 1983 - in Mumbai since 2015", "Many couples need timing and reassurance, not treatment", "Saying so costs us a treatment and saves you one"] },
        { icon: "lab", title: "Four basic tests, read as one picture", points: ["Semen analysis, AMH, thyroid, tubal patency", "All four available through Ghatkopar", "Read together, not as four separate reports"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "A clear line for when to stop waiting", points: ["Under 35 and under a year - waiting is usually right", "Over 35, or a known problem - waiting is expensive", "You get a specific date to come back"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Natural Fertility and Conception Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "A first assessment is a conversation and a few tests. Where everything is normal and you are young enough, the recommendation will be to keep trying - and that is a real outcome, not a soft sell.",
    doctors: doctorsFor("mumbai", "Mumbai", "Natural Conception Care"),

    eligibility: {
      heading: "When to Stop Waiting and Get Assessed in Mumbai",
      intro: "Book an assessment if any of these apply, rather than completing a full year first:",
      items: [
        "Six months of trying at 35 or above",
        "Three to six months of trying at 38 or above",
        "Irregular cycles or fewer than eight periods a year, at any age",
        "Severe period pain, or diagnosed [endometriosis](/treatments/endometriosis)",
        "Two or more miscarriages",
        "A previous abnormal semen analysis",
        "Previous pelvic surgery, pelvic infection or ruptured appendix",
        "A known low AMH result or a family history of early menopause",
      ],
    },

    process: {
      heading: "The Fertility Assessment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "A conversation and a small number of tests - not the start of treatment.",
      steps: [
        { title: "History for both partners", body: "Cycle pattern, duration of trying, previous pregnancies, surgery, infections and medication. Much of what matters is established here rather than by testing." },
        { title: "Confirming ovulation", body: "Cycle history, and a mid-luteal progesterone or a few tracking scans where it is uncertain. Regular cycles usually mean ovulation is occurring." },
        { title: "Ovarian reserve", body: "AMH and an antral follicle count. Not a measure of whether you will conceive naturally, but important for knowing how much time there is." },
        { title: "Semen analysis", body: "Quick, non-invasive, and responsible for a substantial share of all infertility. It should be among the first tests done, not the last." },
        { title: "Tubal assessment where indicated", body: "Usually after the simpler tests, and particularly where there is a history of pelvic infection or surgery." },
        { title: "The honest recommendation", body: "Which may well be to keep trying for a defined further period. Where treatment is advised, the simplest effective option comes first - not [IVF](/treatments/ivf) by default." },
      ],
    },
    cost: {
      heading: "Natural Conception Consultation Cost in Mumbai",
      blurb:
        "Published figure, the same at all five Mumbai centres. Most couples who come to this consultation do not need treatment, and the price reflects that.",
      bands: [
        { label: "Consultation, including personalised medicines", price: "₹6,500" },
      ],
      bandsNote:
        "Covers the consultation and the personalised medication advised with it. The basic tests - semen analysis, AMH, thyroid and tubal patency - are charged separately, and only where they are indicated. A good number of couples leave with timing advice and a review date rather than a treatment plan.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "What follows if natural conception has had a fair trial.",
      items: siblingsFor("mumbai", "Mumbai", "conceive-naturally"),
    },

    faqHeading: "Conceiving Naturally in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "We have been trying for eight months and I am 36. Should we wait?", a: "No. At thirty-five and above, six months is the point at which an assessment is sensible, and you are past it. That does not mean starting treatment - it means a few tests and a conversation, after which the advice may well be to carry on trying. The reason not to wait is that investigations themselves take time." },
      { q: "How can I get pregnant faster naturally?", a: "Cover the fertile window - the six days ending on ovulation - by having intercourse every two to three days across the cycle. Beyond that, the modifiable factors are weight, smoking and alcohol. There is no technique, position or supplement that reliably speeds it up, and most things sold on that promise simply add pressure." },
      { q: "Is 35 really a cliff?", a: "No, it is not a cliff - the decline is gradual through the thirties and steeper after about thirty-seven. What changes at thirty-five is the sensible waiting period, because the cost of a year's delay is higher than it was at twenty-eight. It is the single most misunderstood number among the couples we see in Mumbai. It is a change in strategy, not a change in biology on a birthday." },
      { q: "Will a first appointment push us into IVF?", a: "It should not, and it will not here. A first assessment is a history, a few tests and a recommendation - the consultation including personalised medicines is ₹6,500. For many couples the recommendation is to keep trying with a review date. Where treatment is needed, the simplest effective option comes first: timed cycles or IUI long before IVF for most people." },
      { q: "My husband is reluctant to be tested. Does it matter?", a: "It matters a great deal. Male factor contributes to roughly a third to a half of all cases, and a semen analysis is quick, non-invasive, inexpensive and available at every one of our Mumbai centres. Investigating the woman thoroughly while the man is untested is the commonest asymmetry in fertility care and it wastes months." },
      { q: "Does age affect men too?", a: "Yes, though far more gradually. Sperm quality and DNA fragmentation worsen with age, and paternal age has a measurable effect on conception rates and on some outcomes. It is not comparable in scale to the female decline, but it is not nothing." },
      { q: "Can the fertility tests be done at a Mumbai centre near us?", a: "Yes. Consultation, scans, bloods and semen analysis can all be arranged at Ghatkopar, Thane, Vile Parle, Borivali or Vashi, whichever is nearest. Only treatment requiring the embryology laboratory needs Ghatkopar." },
      { q: "What if everything comes back normal?", a: "That happens in a meaningful proportion of couples - unexplained infertility is a real category, not a failure of testing. It is not bad news: couples with unexplained infertility have good outcomes with simple treatment, and a number conceive naturally while waiting." },
    ],

    cta: {
      heading: "Book a first fertility assessment in Mumbai",
      subtitle: "A conversation and a few tests at your nearest centre. If the answer is to keep trying, we will say so.",
    },

    layout: {
      hero: "band", why: "band", areas: "grouped", centres: "mapCards", doctors: "tiles",
      eligibility: "rail", process: "cards", cost: "cards", siblings: "cards", whyBfi: "cards", videos: "carousel",
      skin: 2,
      order: [
        "intro",
        "process",
        "eligibility",
        "cost",
        "why",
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

export function naturalSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "conceive-naturally-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Natural Conception Care",

    keywordTargets: [
      { term: "how to conceive naturally", volume: 1000, note: "Keyword Planner Dec 2026, India. GSC 22 Sep-20 Dec 2026: 'how to conceive naturally with low amh' 66 impressions, 3 clicks, avg position 3.5." },
      { term: "how to conceive naturally with pcos", volume: 170, note: "GSC 22 Sep-20 Dec 2026: 'how to get pregnant with pcos quickly' 152 impressions, avg position 19.3; 'how to induce ovulation naturally in pcos' 101 impressions, avg position 6.2." },
      { term: "how to get pregnant with endometriosis naturally", volume: 90 },
      { term: "how to get pregnant with irregular periods naturally", volume: 40 },
    ],

    meta: {
      title: "How to Conceive Naturally | Basic Fertility Tests in Surat",
      description:
        "How to conceive naturally, and the basic tests both partners should have before assuming nothing is wrong. Natural fertility guidance from Bavishi Fertility Institute, Surat.",
    },

    hero: {
      eyebrow: "Natural Conception Care in Surat",
      h1: "How to Conceive Naturally - Guidance in",
      h1Em: "Surat",
      lead:
        "Before deciding that nothing is wrong, it is worth confirming that nothing is wrong. Four basic tests answer most of the question, and two of them are for the husband.",
      badges: ["Lal Darwaja centre", "Both partners tested", "Four tests, not a panel", "No treatment pushed"],
    },

    introHeading: "How to Conceive Naturally - The Basic Tests Worth Doing First",
    intro: [
      "A great deal of advice about conceiving naturally assumes that both partners are fertile and the only variable is timing. For most couples that assumption is correct, and better timing is all that is needed. But it is an assumption, and when a year has passed without a pregnancy it is worth replacing with evidence - because the alternative is another year of optimised timing applied to a problem that timing cannot fix.",
      "The basic assessment is smaller than most people expect. Is she ovulating, which cycle history and a single blood test usually answer. What is her ovarian reserve, from AMH and a follicle count on a scan. Is his semen analysis normal, which is quick, non-invasive and accounts for a third to a half of all cases. And are her tubes open, which is checked where the history suggests it may matter. Four questions. They can be answered in a couple of weeks and they divide couples into those who need nothing, those who need something simple, and the smaller number who need more. If you want to read further: [How Diabetes Affects Fertility — Not Just Pregnancy](/blogs/diabetes-and-fertility).",
      "The semen analysis is the one most often skipped, and in **Surat** as elsewhere it is usually the woman who is investigated first and most thoroughly. That pattern costs months. A sample takes one visit and no procedure, and if it is abnormal it changes the entire direction of the work-up. At the Lal Darwaja centre both partners are assessed together from the start, and where the results are normal and you are young enough, the recommendation will be to carry on trying with a date to review - which is a legitimate outcome, not a way of declining to help. We explain it in full on our [natural conception](/treatments/conceive-naturally) page. You can see each centre, with maps, on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Fertility Testing Across Surat",
      blurb: "Consultation, hormone profile, scanning and semen analysis at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "The Four Basic Fertility Tests",
      cards: [
        { title: "Is she ovulating?", body: "Cycle history answers this for most women; a mid-luteal progesterone or a few tracking scans settle it where cycles are irregular. No ovulation means timing advice cannot work." },
        { title: "What is her ovarian reserve?", body: "AMH with an antral follicle count. It does not predict natural conception well, but it tells you how much time is available - which changes how long it is reasonable to wait." },
        { title: "Is his semen analysis normal?", body: "One visit, no procedure, and responsible for a third to a half of all infertility. It should be among the first tests done rather than an afterthought." },
        { title: "Are her tubes open?", body: "Checked where the history suggests it - previous pelvic infection, surgery, a ruptured appendix or severe period pain. Blocked tubes cannot be overcome by timing." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for Natural Conception Care",
      blurb: "Not everyone who walks into a fertility clinic needs treatment. We will say so.",
      cards: [
        { icon: "award", title: "A fertility unit willing to send you home", points: ["Fertility since 1983 - in Surat since 2019", "Many couples need timing and reassurance, not treatment", "Saying so costs us a treatment and saves you one"] },
        { icon: "lab", title: "Four basic tests, read as one picture", points: ["Semen analysis, AMH, thyroid, tubal patency", "All four available through Lal Darwaja", "Read together, not as four separate reports"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of natural conception care"] },
        { icon: "shield", title: "A clear line for when to stop waiting", points: ["Under 35 and under a year - waiting is usually right", "Over 35, or a known problem - waiting is expensive", "You get a specific date to come back"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Natural Fertility and Conception Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "Both partners are assessed from the start. Investigating one thoroughly while the other remains untested is the commonest way months are lost in fertility care.",
    doctors: doctorsFor("surat", "Surat", "Natural Conception Care"),

    eligibility: {
      heading: "When Basic Fertility Tests Are Worth Doing in Surat",
      intro: "Testing is sensible in these situations rather than waiting longer:",
      items: [
        "Twelve months of trying under the age of 35",
        "Six months of trying at 35 or above",
        "Irregular cycles or fewer than eight periods a year",
        "Severe period pain or a diagnosis of [endometriosis](/treatments/endometriosis)",
        "Two or more miscarriages",
        "Previous pelvic infection, pelvic surgery or a ruptured appendix",
        "A husband with previous testicular surgery, injury or undescended testis",
        "Any situation where only one partner has so far been tested",
    ],
    },

    process: {
      heading: "The Fertility Assessment Process at Bavishi Fertility Institute, Surat",
      blurb: "Four questions, answered in about two weeks, for both partners together.",
      steps: [
        { title: "Joint consultation", body: "Both partners seen together. Cycle history, duration of trying, previous pregnancies, surgery, infections and medication for each." },
        { title: "Confirming ovulation", body: "Cycle pattern, with a mid-luteal progesterone or tracking scans where cycles are irregular or ovulation is uncertain." },
        { title: "Ovarian reserve and pelvic scan", body: "AMH with an antral follicle count on a day 2 to 5 scan, which also shows fibroids, endometriomas and other structural findings." },
        { title: "Semen analysis", body: "Arranged at the same visit where possible. Count, motility and morphology, with a repeat if the first is abnormal." },
        { title: "Tubal assessment where indicated", body: "Where the history suggests tubal damage. Not required for every couple, and usually done after the simpler tests." },
        { title: "The recommendation", body: "Keep trying with a review date, a simple intervention such as ovulation induction, or something more. The simplest effective option first." },
      ],
    },
    cost: {
      heading: "Natural Conception Consultation Cost in Surat",
      blurb:
        "Published figure, the same at the Lal Darwaja centre. Most couples who come to this consultation do not need treatment, and the price reflects that.",
      bands: [
        { label: "Consultation, including personalised medicines", price: "₹6,500" },
      ],
      bandsNote:
        "Covers the consultation and the personalised medication advised with it. The basic tests - semen analysis, AMH, thyroid and tubal patency - are charged separately, and only where they are indicated. A good number of couples leave with timing advice and a review date rather than a treatment plan.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What follows if the basic tests show something, or if natural conception has had a fair trial.",
      items: siblingsFor("surat", "Surat", "conceive-naturally"),
    },

    faqHeading: "Conceiving Naturally in Surat - Frequently Asked Questions",
    faqs: [
      { q: "Which tests should we have first in Surat?", a: "Four, and they can be completed at Lal Darwaja in about two weeks: confirmation that she is ovulating, her [ovarian reserve](/treatments/ovarian-reserve) on AMH with a follicle count, his semen analysis, and tubal patency where the history suggests it. That short list separates the couples who need nothing at all from those who need something simple, and it is the reason we do not start with an opinion." },
      { q: "Does my husband need to be tested if he is healthy?", a: "Yes. Male factor contributes to a third to a half of all cases, and there are usually no symptoms at all - a man with a very low count feels entirely well. The test is one visit, requires no procedure, and skipping it is the commonest reason couples spend months investigating only one partner." },
      { q: "We conceived before without difficulty. Why is it not happening now?", a: "Secondary infertility is as common as primary and is taken less seriously - by families, and sometimes by clinics. The usual explanations are simply that time has passed, since both ovarian reserve and sperm parameters move with it, or that something has changed since: a caesarean or other pelvic surgery, an infection, a miscarriage with curettage, weight gain, or a new medical problem. A previous pregnancy is reassuring about your anatomy at that time. It is not evidence about now, and the same four tests apply." },
      { q: "Can I conceive naturally with endometriosis?", a: "Many women do. It depends on the stage and on whether the tubes and ovaries are affected. Both the staging scan and the AMH can be done at Lal Darwaja, and the decision about how long to keep trying should be made with those two things known rather than by waiting indefinitely and hoping." },
      { q: "My periods are irregular. Does the fertile window advice still apply?", a: "Not reliably. With irregular cycles, ovulation is unpredictable and may not be happening at all, so counting days does not work. Ovulation prediction kits help somewhat; a proper assessment helps more, because irregular cycles are a reason to be seen rather than to keep counting." },
      { q: "We have been trying for two years and been told to keep waiting. Is that right?", a: "No. Twelve months without conception on regular unprotected intercourse is the point at which an assessment is indicated under thirty-five, and six months at thirty-five and above. Two years is well past either. Being told to keep trying when nobody has checked ovulation, ovarian reserve, semen parameters or tubal patency is not advice, it is a delay - and the tests themselves take about two weeks at Lal Darwaja. An assessment does not commit you to treatment: a good proportion of couples are told, with results in hand, to carry on trying." },
      { q: "Which supplements or home remedies actually help conception?", a: "Folic acid before conception and in early pregnancy is well established, though its purpose is preventing neural tube defects rather than helping you conceive. Correcting a documented deficiency - vitamin D, iron, thyroid - is worth doing. Beyond that the evidence for fertility supplements is weak, and the preparations sold locally for conception have none at all. Tell us what you are taking and we will check it for interactions. We will not sell you a stack, and we will not count one as treatment." },
      { q: "How much do the first fertility tests cost in Surat?", a: "A consultation at Lal Darwaja, including personalised medicines, is ₹6,500. The four first-line investigations are charged separately and are modest next to any form of treatment. We would far rather you spent that and were told to keep trying than spent nothing and lost another two years, which is by some distance the commoner outcome." },
    ],

    cta: {
      heading: "Book basic fertility tests in Surat",
      subtitle: "Both partners assessed together at Lal Darwaja. Four tests, about two weeks, and an honest recommendation - which may well be to keep trying.",
    },

    layout: {
      hero: "marquee", why: "band", areas: "band", centres: "rows", doctors: "grid",
      eligibility: "checklist", process: "timeline", cost: "panel", siblings: "cards", whyBfi: "rows", videos: "tint",
      skin: 3,
      order: [
        "intro",
        "process",
        "centres",
        "whyBfi",
        "eligibility",
        "why",
        "cost",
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
