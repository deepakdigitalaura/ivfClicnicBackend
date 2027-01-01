/* =====================================================================
 * Fibroids × city pages.
 * ---------------------------------------------------------------------
 * The defining fact about this topic is that most fibroids do not need
 * treating, and most do not cause infertility. Roughly seven in ten
 * women develop fibroids by fifty; only a minority are symptomatic, and
 * only those distorting the uterine cavity have a clear, established
 * effect on implantation. The commercial incentive runs the other way -
 * "fibroid removal" is a billable operation - so these pages are written
 * around which fibroids actually matter.
 *
 * Classification is the spine of all three pages: submucosal (inside the
 * cavity) matters most, intramural distorting the cavity matters, and
 * subserosal almost never does for fertility. Where a page says surgery
 * is indicated, it says why.
 *
 * Per-city angle:
 *   Ahmedabad - which fibroids affect fertility, and which do not.
 *   Mumbai - surgery or IVF first, for women already offered myomectomy.
 *   Surat - heavy bleeding and anaemia, which is how referrals arrive.
 *
 * Cost: the 17 Dec 2026 cost sheet carries no myomectomy figure, so no
 * cost section on any of the three.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

/* ---------------------------------------------------------------- AHMEDABAD */

export function fibroidAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "fibroid-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Fibroid Treatment",

    keywordTargets: [
      { term: "fibroid treatment in ahmedabad", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect. Singular 'fibroid' used in the slug as the commoner search form." },
      { term: "fibroid operation in ahmedabad", volume: 0 },
      { term: "fibroid and pregnancy", volume: 0, note: "GSC 22 Sep-20 Dec 2026: 'tips on getting pregnant with fibroids' 423 impressions, 3 clicks, avg position 6.5 - we already rank here, so this page must not cannibalise it." },
      { term: "uterine fibroid specialist in ahmedabad", volume: 0, note: "Carried by the doctors H2." },
    ],

    meta: {
      title: "Fibroid Treatment in Ahmedabad | Which Fibroids Affect Fertility",
      description:
        "Fibroid treatment in Ahmedabad at Bavishi Fertility Institute. Which fibroids actually affect fertility, which can safely be left alone, and when surgery is genuinely worth it.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Fibroid Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Most fibroids never need removing, and most do not cause infertility. The ones that do are identifiable by where they sit - and knowing which kind you have should come before any talk of an operation.",
      badges: ["Classified before treated", "Cavity assessed properly", "Surgery only where it helps", "Paldi · SBR · Nikol"],
    },

    introHeading: "Fibroid Treatment in Ahmedabad - Which Fibroids Affect Fertility",
    intro: [
      "Fibroids are benign muscular growths in the wall of the uterus, and they are extremely common - by the age of fifty, something like seven in ten women have had one. The great majority cause no symptoms at all and are discovered incidentally on a scan done for some other reason. Being told you have a fibroid is therefore not, by itself, a diagnosis of a problem, and it is certainly not an indication for surgery.",
      "What determines whether a fibroid matters is its position. A submucosal fibroid, bulging into the cavity of the uterus, interferes with implantation and is clearly associated with reduced fertility and increased miscarriage. An intramural fibroid that distorts the cavity has a smaller but real effect. A subserosal fibroid on the outer surface - even a large one - has little or no established effect on conception. Size gets all the attention and position does almost all the work. If you want to read further: [Fibroids and IVF: Should you remove them before treatment?](/blogs/fibroids-and-ivf-should-you-remove-them-before-treatment).",
      "At the **Ahmedabad** centres the first step is therefore classification, not treatment. A transvaginal scan locates the fibroid and measures it; where the cavity is in question, a saline infusion sonography or hysteroscopy answers it definitively, because an ordinary scan cannot always tell a cavity-distorting fibroid from one that merely sits close. Only once we know the type does the question of removal arise - and for many women the answer is that the fibroid can be left exactly where it is while we look for the real reason conception is not happening. We explain it in full on our [Fibroid Treatment](/treatments/female-infertility) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Fibroid Assessments Across Ahmedabad",
      blurb: "Consultation, scanning and cavity assessment at Paldi, Sindhu Bhavan Road or Nikol, with the laboratory and hysteroscopy work at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "How Fibroids Are Assessed at Bavishi Fertility Institute, Ahmedabad",
      cards: [
        { title: "Position decides, not size", body: "A 2 cm submucosal fibroid affects implantation more than an 8 cm subserosal one. The classification comes first and it changes the recommendation completely." },
        { title: "The cavity is checked properly", body: "Where it matters, saline infusion sonography or hysteroscopy is used rather than relying on a standard scan, which cannot always distinguish a fibroid indenting the cavity from one lying next to it." },
        { title: "Most fibroids are left alone", body: "Removing a fibroid that was never affecting your fertility costs you an operation, a scar in the uterine wall and several months of waiting before you can try." },
        { title: "Other causes are looked for in parallel", body: "A fibroid found on a scan is often incidental. Tubal patency, ovulation, [ovarian reserve](/treatments/ovarian-reserve) and a semen analysis are assessed alongside rather than after." },
      ],
    },
    whyBfi: {
      heading: "Why Choose Bavishi for Fibroid Treatment in Ahmedabad",
      blurb: "Most fibroids never need surgery. The point of coming here is being told which kind you have.",
      cards: [
        { icon: "award", title: "Judged by position, not by size", points: ["Fertility since 1983 - in Ahmedabad since 1998", "A 2 cm submucous fibroid can matter more than a 7 cm one", "Position against your fertility history, every time"] },
        { icon: "lab", title: "Proper imaging before any operation", points: ["Mapping done through our own service at Paldi", "Read against your history, not as a one-line report", "No surgical decision from an outside scan alone"] },
        { icon: "map", title: "Three centres, one protocol", points: ["Paldi, Sindhu Bhavan Road, Nikol - the same fibroid treatment protocol at each", "Shared records - begin at one centre, continue at another", "Laboratory stays at Paldi - one standard, whichever you choose"] },
        { icon: "shield", title: "We recommend leaving fibroids alone", points: ["Myomectomy carries real risk and real recovery time", "Not distorting the cavity, no symptoms - leave it", "We do not operate because something is visible"] },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Uterine Fibroid Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The consultation covers the fibroid and the rest of the fertility picture together, because in a large proportion of cases the fibroid turns out not to be the reason for the difficulty.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Fibroid Treatment"),

    eligibility: {
      heading: "Who Should Have a Fibroid Assessed in Ahmedabad",
      intro: "A proper assessment is worth doing in these situations:",
      items: [
        "A fibroid found on any scan while trying to conceive",
        "Heavy periods, or periods lasting more than seven days",
        "Anaemia with no other explanation",
        "Pressure symptoms - frequent urination, abdominal fullness, constipation",
        "Two or more miscarriages with a known fibroid",
        "A fibroid described as submucosal or as indenting the cavity",
        "Rapid growth of a known fibroid",
        "Surgery recommended elsewhere without a cavity assessment having been done",
      ],
    },

    process: {
      heading: "The Fibroid Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Locate it, classify it, check the cavity, and only then decide whether it needs to go.",
      steps: [
        { title: "History and examination", body: "Bleeding pattern, pressure symptoms, pain and duration. Heavy bleeding and fertility are separate questions with different thresholds for treatment." },
        { title: "Transvaginal ultrasound", body: "Number, size and - most importantly - position of each fibroid, and its relationship to the uterine cavity." },
        { title: "Cavity assessment where it matters", body: "Saline infusion sonography or hysteroscopy where the scan leaves the cavity in doubt. This is the test that converts a guess into a decision." },
        { title: "The rest of the fertility work-up", body: "Tubal patency, ovarian reserve, ovulation and a semen analysis. Done in parallel, because treating a fibroid while missing a blocked tube helps nobody." },
        { title: "The recommendation, with reasoning", body: "Remove, treat the bleeding, or leave alone and proceed with fertility treatment - with the evidence for each stated plainly." },
        { title: "If surgery is chosen, the recovery is planned", body: "Myomectomy means a wait of several months before trying, and sometimes a recommendation for caesarean delivery later. Both are discussed before, not after." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What a fibroid assessment commonly leads to once the cavity is known to be clear.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "fibroids"),
    },

    faqHeading: "Fibroid Treatment in Ahmedabad - Frequently Asked Questions",
    faqs: [
      { q: "Do fibroids always have to be removed?", a: "No, and most should not be. The majority cause no symptoms and have no effect on fertility. Removal is indicated for fibroids distorting the uterine cavity, for heavy bleeding not controlled by other means, for significant pressure symptoms, and occasionally for rapid growth. A fibroid found incidentally on a scan, in a woman with normal periods, usually needs nothing at all." },
      { q: "What is the FIGO classification of fibroids, and why does my report mention it?", a: "FIGO grades fibroids from 0 to 8 by position rather than by size. Types 0, 1 and 2 involve the cavity of the uterus - type 0 lies entirely within it, types 1 and 2 progressively more within the wall. Types 3 to 5 sit in the muscle, types 6 and 7 on the outer surface, and type 8 covers other sites such as cervical fibroids. It matters because the type, not the measurement in centimetres, is what predicts the effect on fertility: a type 0 or 1 fibroid clearly reduces implantation, while a type 6 on the outer surface has little established effect at any size. If your scan report gives only a size, ask for the type." },
      { q: "Does size matter?", a: "Less than people expect. A small fibroid in the cavity is far more consequential for fertility than a large one on the outer surface. Size matters more for pressure symptoms and for heavy bleeding than it does for conception." },
      { q: "How soon can I try to conceive after a myomectomy?", a: "Usually three to six months, depending on how deeply the uterine wall was entered. The scar needs time to heal properly, because a scar that has not healed carries a risk in labour. That waiting period is one reason not to operate on a fibroid that was not causing a problem." },
      { q: "Will I need a caesarean after fibroid surgery?", a: "Often, where the surgery entered the full thickness of the uterine wall. It is not automatic and depends on the operation performed. It is worth knowing before consenting to surgery rather than discovering it in the third trimester." },
      { q: "Can fibroids be treated with medicine?", a: "Medication controls symptoms - particularly heavy bleeding - and can shrink fibroids temporarily. It is often the right first step for a woman in Ahmedabad who came in about her periods rather than about fertility. It does not remove them, and the effect generally reverses when treatment stops. Most hormonal options also prevent pregnancy, so they suit a woman managing bleeding rather than one trying to conceive." },
      { q: "Do fibroids grow back after removal?", a: "New fibroids can develop, and roughly a quarter of women have a recurrence over several years - which is why the follow-up scans matter and why they can be done at whichever of the three Ahmedabad centres is nearest. It is another reason to be selective about operating: a fibroid removed unnecessarily may simply be replaced by another one." },
      { q: "Where should I have a fibroid assessed in Ahmedabad?", a: "Consultation and the initial scan run at Paldi, [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol). What actually decides the advice, though, is a cavity assessment - saline infusion sonography or hysteroscopy - and that is done at Paldi. It is a short outpatient test and it is the step most commonly skipped before a myomectomy is recommended, which is why we do it before giving an opinion on whether removal would help your fertility rather than afterwards." },
    ],

    cta: {
      heading: "Book a fibroid assessment in Ahmedabad",
      subtitle: "A scan, a proper cavity assessment and a straight answer on whether your fibroid actually needs treating.",
    },

    layout: {
      hero: "mosaic", why: "splitList", areas: "chips", centres: "rows", doctors: "rows",
      eligibility: "rail", process: "stepper", cost: "panel", siblings: "cards", whyBfi: "rows", videos: "grid",
      skin: 13,
      order: [
        "intro",
        "centres",
        "process",
        "why",
        "whyBfi",
        "eligibility",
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

export function fibroidMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "fibroid-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Fibroid Treatment",

    keywordTargets: [
      { term: "fibroid treatment in mumbai", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "myomectomy in mumbai", volume: 0, note: "Surgical intent - the dominant Mumbai pattern, since most referrals arrive already offered an operation." },
      { term: "fibroid removal cost in mumbai", volume: 0, note: "No figure on the clinic cost sheet, so the page carries no cost section." },
      { term: "fibroid specialist in mumbai", volume: 0 },
    ],

    meta: {
      title: "Fibroid Treatment in Mumbai | Myomectomy or IVF First?",
      description:
        "Fibroid treatment in Mumbai across five Bavishi centres. If you have been offered a myomectomy, a second look at whether the fibroid is actually the reason you are not conceiving.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Fibroid Treatment and Myomectomy Advice in",
      h1Em: "Mumbai",
      lead:
        "Being offered an operation is not the same as needing one. Before a myomectomy, the question worth answering is whether this fibroid is affecting your uterine cavity at all - and surprisingly often, nobody has checked.",
      badges: ["Second opinions on myomectomy", "Cavity assessed before surgery", "Five centres across Mumbai", "Ghatkopar laboratory"],
    },

    introHeading: "Fibroid Treatment in Mumbai - Myomectomy or Fertility Treatment First",
    intro: [
      "Most women who come to our **Mumbai** centres about fibroids have already been offered surgery. That is not a criticism of the clinicians who offered it: a [fibroid](/treatments/female-infertility) is visible, measurable and removable, and when a couple is not conceiving it is a satisfying thing to act on. But a fibroid being present is not evidence that it is the cause, and myomectomy is not a small undertaking - it means an operation, a scar in the uterine muscle, three to six months of waiting before trying again, and often a recommendation for caesarean delivery later.",
      "The test that settles it is a cavity assessment. Saline infusion sonography or hysteroscopy shows definitively whether the fibroid is distorting the inside of the uterus, and that single finding separates the fibroids that genuinely reduce implantation from those sitting harmlessly in or on the uterine wall. It is a short outpatient procedure. It is also, in our experience, the step most often skipped before a myomectomy is recommended. Related reading: [Fibroids in young women and Teenagers: Early Symptoms and Myths](/blogs/fibroids-in-young-women-and-teenagers-early-symptoms-and-myths).",
      "So the [Mumbai](/locations/mumbai) consultation is deliberately a second look. What is the fibroid's position, has the cavity been imaged properly, and what else in the fertility picture has been examined? In a meaningful proportion of cases the cavity is clear, the real factor is elsewhere - tubal, ovulatory, male, or age-related - and the right move is fertility treatment with the fibroid left where it is. Where surgery is genuinely indicated, we say so and explain exactly what it buys. Consultations and scans run at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi), with laboratory and hysteroscopy work at Ghatkopar.",
    ],

    areasServed: {
      heading: "Fibroid Care Across the Mumbai Region",
      blurb: "Consultation, scanning and cavity assessment at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, with hysteroscopy and laboratory work at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "How the Myomectomy Decision Is Reviewed",
      cards: [
        { title: "The cavity is imaged before any operation is agreed", body: "Saline infusion sonography or hysteroscopy, not a standard scan. It is the finding that determines whether this fibroid has any bearing on implantation at all." },
        { title: "The rest of the work-up is completed first", body: "Tubes, ovulation, [ovarian reserve](/treatments/ovarian-reserve) and a semen analysis. A fibroid is often the most visible finding rather than the operative one." },
        { title: "What surgery actually costs is spelled out", body: "Three to six months before trying again, a uterine scar, and frequently a caesarean recommendation. Those are real costs and they belong in the decision." },
        { title: "Where surgery is right, we say so", body: "A submucosal fibroid distorting the cavity should come out, and correcting it improves implantation enough to justify the wait. The recommendation follows the finding, not the reverse." },
      ],
    },
    whyBfi: {
      heading: "Why Mumbai Patients Choose Bavishi for Fibroid Treatment",
      blurb: "Most fibroids never need surgery. The point of coming here is being told which kind you have.",
      cards: [
        { icon: "award", title: "Judged by position, not by size", points: ["Fertility since 1983 - in Mumbai since 2015", "A 2 cm submucous fibroid can matter more than a 7 cm one", "Position against your fertility history, every time"] },
        { icon: "lab", title: "Proper imaging before any operation", points: ["Mapping done through our own service at Ghatkopar", "Read against your history, not as a one-line report", "No surgical decision from an outside scan alone"] },
        { icon: "map", title: "Five centres across the city", points: ["Ghatkopar, Thane, Vile Parle, Borivali, Vashi", "Monitoring near home or work - the commute never decides your care", "Laboratory at Ghatkopar - one standard for all five"] },
        { icon: "shield", title: "We recommend leaving fibroids alone", points: ["Myomectomy carries real risk and real recovery time", "Not distorting the cavity, no symptoms - leave it", "We do not operate because something is visible"] },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Fibroid and Myomectomy Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Bring any scan reports and the opinion you have already been given. The review is of the whole picture, not just of the fibroid someone has already measured.",
    doctors: doctorsFor("mumbai", "Mumbai", "Fibroid Treatment"),

    eligibility: {
      heading: "Who Should Get a Second Opinion on Fibroid Surgery in Mumbai",
      intro: "A second opinion is likely to change the plan in these situations:",
      items: [
        "A myomectomy recommended without a hysteroscopy or saline scan",
        "A fibroid described only by size, with no stated position",
        "Surgery advised for infertility with no tubal or semen assessment done",
        "A subserosal fibroid proposed for removal on fertility grounds",
        "Repeat myomectomy suggested after a previous one",
        "A fibroid found incidentally with normal periods and no symptoms",
        "Heavy bleeding with anaemia, where surgery may be justified on that basis alone",
        "[IVF](/treatments/ivf) planned with a fibroid whose relation to the cavity is unknown",
      ],
    },

    process: {
      heading: "The Fibroid Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Re-read the imaging, settle the cavity question, finish the work-up, then decide.",
      steps: [
        { title: "Reviewing what you have been told", body: "Previous scan reports and the operative plan already proposed. What position was documented, and was the cavity ever specifically assessed?" },
        { title: "A targeted transvaginal scan", body: "Number, size and position of each fibroid, with particular attention to the distance from the endometrial cavity." },
        { title: "Cavity assessment", body: "Saline infusion sonography or outpatient hysteroscopy where the scan is not conclusive. Short, done at Ghatkopar, and definitive." },
        { title: "Completing the fertility work-up", body: "Tubal patency, ovarian reserve, ovulation tracking and a semen analysis - so the decision is made against the full picture." },
        { title: "A recommendation with the trade-offs stated", body: "Operate, treat the bleeding, or proceed to fertility treatment with the fibroid in situ. Each option stated with what it costs in time." },
        { title: "Treatment near where you live", body: "Fertility treatment monitoring runs at your nearest centre; hysteroscopy, egg collection and embryology at Ghatkopar." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "What follows once the cavity question is settled.",
      items: siblingsFor("mumbai", "Mumbai", "fibroids"),
    },

    faqHeading: "Fibroid Treatment in Mumbai - Frequently Asked Questions",
    faqs: [
      { q: "I have been told I need a myomectomy. Should I get a second opinion?", a: "If a cavity assessment has not been done, yes. Saline infusion sonography or hysteroscopy settles whether the fibroid is distorting the uterine cavity, and that finding largely determines whether removing it will help your fertility. It is a short outpatient test, it is available at our Mumbai centres, and it is frequently skipped before surgery is recommended." },
      { q: "What is the difference between a submucosal and an intramural fibroid?", a: "A submucosal fibroid bulges into the cavity of the uterus and interferes directly with implantation. An intramural fibroid sits within the muscular wall; it matters if it distorts the cavity and much less if it does not. A subserosal fibroid sits on the outer surface and has little established effect on fertility at any size." },
      { q: "Can I have IVF without removing the fibroid?", a: "If the cavity is clear, yes - and usually that is the better plan, because it avoids three to six months of post-surgical waiting. Where the fibroid indents the cavity, correcting it first improves implantation sufficiently to justify the delay." },
      { q: "How long after myomectomy before I can try?", a: "Typically three to six months, depending on how deeply the uterine wall was opened. The scar must heal fully before a pregnancy, and that interval is a genuine cost of the operation - particularly if ovarian reserve is already falling." },
      { q: "Can a fibroid be removed by hysteroscopy or laparoscopy rather than open surgery?", a: "Often, and the route depends largely on the FIGO type. Cavity fibroids of type 0 and 1 are usually removed hysteroscopically, through the cervix, with no abdominal incision and a short recovery. Fibroids within the muscle may be approachable laparoscopically depending on number, size and position, and some still require an open myomectomy. The route affects recovery, how deeply the uterine wall is entered, and therefore both the waiting period before trying and the delivery discussion later - so it is worth settling before you consent rather than on the day." },
      { q: "My fibroid is 7 cm. Surely that is too big to leave?", a: "Size alone does not decide it. A 7 cm subserosal fibroid on the outer surface may have no bearing on conception at all, while a 2 cm submucosal one clearly does. Size matters most for pressure symptoms and heavy bleeding - which are perfectly valid reasons to treat, just not fertility reasons." },
      { q: "Can fibroids cause miscarriage?", a: "Those distorting the cavity are associated with an increased miscarriage risk. Those that do not distort it have a much weaker association. Recurrent loss with a known fibroid is a clear indication for a proper cavity assessment, and it is the commonest reason women are referred to us in Mumbai with a fibroid already on the scan report." },
      { q: "Can the fibroid scans be done near my home in Mumbai?", a: "Scanning and consultation run at Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Hysteroscopy and laboratory work are at Ghatkopar - generally a single visit rather than a series." },
    ],

    cta: {
      heading: "Get a second opinion on fibroid surgery in Mumbai",
      subtitle: "Bring your scan reports. A proper cavity assessment and a complete fertility work-up before any operation is agreed.",
    },

    layout: {
      hero: "overlap", why: "splitList", areas: "grouped", centres: "feature", doctors: "tiles",
      eligibility: "checklist", process: "cards", cost: "cards", siblings: "cards", whyBfi: "panel", videos: "carousel",
      skin: 14,
      order: [
        "intro",
        "centres",
        "doctors",
        "whyBfi",
        "why",
        "process",
        "eligibility",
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

export function fibroidSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "fibroid-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Fibroid Treatment",

    keywordTargets: [
      { term: "fibroid treatment in surat", volume: 0, note: "No impressions in GSC for the 90 days to 20 Dec 2026 - new ground, no existing ranking to protect." },
      { term: "heavy periods treatment in surat", volume: 0, note: "The symptom most Surat referrals present with; carried by the eligibility H2." },
      { term: "fibroid operation in surat", volume: 0 },
      { term: "bachedani me gath treatment", volume: 0, note: "The commonest lay phrasing locally. Not used in headings; the meaning is covered in the intro and an FAQ." },
    ],

    meta: {
      title: "Fibroid Treatment in Surat | Heavy Bleeding, Anaemia & Fertility",
      description:
        "Fibroid treatment in Surat at Lal Darwaja. Heavy periods and anaemia treated properly, the fibroid classified before any surgery, and fertility assessed at the same visit.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "Fibroid Treatment in",
      h1Em: "Surat",
      lead:
        "Periods heavy enough to cause anaemia are worth treating whether or not you are planning a pregnancy. But the fibroid causing the bleeding is often not the one affecting fertility, and the two need separate answers.",
      badges: ["Lal Darwaja centre", "Anaemia treated, not overlooked", "Position classified before surgery", "Fertility assessed together"],
    },

    introHeading: "Fibroid Treatment in Surat - Heavy Bleeding, Anaemia and Fertility",
    intro: [
      "Most women who come to the **Surat** centre about fibroids come because of bleeding. Periods lasting eight or nine days, clots, flooding, and the tiredness and breathlessness that follow from months of iron loss. Many have a haemoglobin well below normal and have grown so used to it that they no longer describe themselves as unwell. In Gujarat this is often called a gaanth in the uterus, and the word covers everything from a tiny incidental finding to a [fibroid](/treatments/female-infertility) large enough to be felt abdominally.",
      "Two things need doing, and they are not the same thing. The anaemia and the bleeding need treating in their own right - that is a health problem regardless of whether children are planned, and it is frequently left untreated for years while the fertility question is debated. Separately, the fibroid needs classifying, because whether it affects conception depends on its position rather than its size. A fibroid can cause severe bleeding and have no effect on fertility; another can be silent and sit in the cavity where it prevents implantation. We cover this in more depth here: [Fibroids and Diet: Foods that may help manage symptoms naturally](/blogs/fibroids-and-diet-foods-that-may-help-manage-symptoms-naturally).",
      "At Lal Darwaja both are addressed at the same visit. Haemoglobin and iron studies, a transvaginal scan to locate and measure every fibroid, and - where the cavity is in doubt - a saline infusion scan or hysteroscopy to settle it. From there the bleeding is treated on its own merits, and the fertility recommendation is made on the position of the fibroid and on the rest of the work-up, not on the fact that something was found. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Fibroid Assessments Across Surat",
      blurb: "Consultation, blood tests, scanning and cavity assessment at the Lal Darwaja centre, serving Surat city and the surrounding district.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "How Fibroids and Heavy Bleeding Are Treated in Surat",
      cards: [
        { title: "Anaemia is treated as a problem in itself", body: "Haemoglobin and iron studies at the first visit. Years of heavy periods leave a real deficit, and correcting it should not wait for the fertility decision to be settled." },
        { title: "Position is established before any surgery", body: "A fibroid causing heavy bleeding and a fibroid affecting fertility are frequently not the same fibroid. Classification separates the two questions." },
        { title: "The cavity question is answered definitively", body: "Saline infusion sonography or hysteroscopy where the scan leaves it open, rather than operating on the basis of an assumption." },
        { title: "Bleeding can often be controlled without surgery", body: "Where fertility is not the immediate goal, medical management frequently controls the bleeding and corrects the anaemia without an operation." },
      ],
    },
    whyBfi: {
      heading: "Why Surat Patients Choose Bavishi for Fibroid Treatment",
      blurb: "Most fibroids never need surgery. The point of coming here is being told which kind you have.",
      cards: [
        { icon: "award", title: "Judged by position, not by size", points: ["Fertility since 1983 - in Surat since 2019", "A 2 cm submucous fibroid can matter more than a 7 cm one", "Position against your fertility history, every time"] },
        { icon: "lab", title: "Proper imaging before any operation", points: ["Mapping done through our own service at Lal Darwaja", "Read against your history, not as a one-line report", "No surgical decision from an outside scan alone"] },
        { icon: "map", title: "The whole pathway stays in Surat", points: ["Consultation, scans and procedure all at Lal Darwaja", "Laboratory on site - samples do not leave the city", "No trip to Ahmedabad for any part of fibroid treatment"] },
        { icon: "shield", title: "We recommend leaving fibroids alone", points: ["Myomectomy carries real risk and real recovery time", "Not distorting the cavity, no symptoms - leave it", "We do not operate because something is visible"] },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fibroid Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "Bleeding, anaemia and fertility are assessed together at one visit by the same team, rather than being split between separate referrals that each address one part.",
    doctors: doctorsFor("surat", "Surat", "Fibroid Treatment"),

    eligibility: {
      heading: "Who Should Be Assessed for Heavy Periods or Fibroids in Surat",
      intro: "An assessment is clearly warranted in these situations:",
      items: [
        "Periods lasting more than seven days, or with large clots",
        "Needing to change protection every hour or two at the heaviest",
        "Tiredness, breathlessness or palpitations with heavy periods",
        "A haemoglobin below normal with no other explanation",
        "A uterine gaanth or fibroid reported on any scan",
        "Abdominal fullness, frequent urination or pressure symptoms",
        "Trying to conceive with a known fibroid",
        "Recurrent miscarriage with a fibroid present",
      ],
    },

    process: {
      heading: "The Fibroid Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Treat the anaemia, classify the fibroid, settle the cavity, then separate the bleeding plan from the fertility plan.",
      steps: [
        { title: "Bleeding history and blood tests", body: "Duration, flow, clots and the effect on daily life, with haemoglobin, ferritin and thyroid function. The anaemia is quantified at the first visit." },
        { title: "Transvaginal ultrasound", body: "Every fibroid located, measured and described by position - submucosal, intramural or subserosal - rather than reported only as a size." },
        { title: "Cavity assessment where needed", body: "Saline infusion sonography or hysteroscopy when the scan cannot settle whether the cavity is involved." },
        { title: "Treating the anaemia", body: "Iron replacement started immediately where indicated, alongside medical control of the bleeding. This does not wait for the fertility decision." },
        { title: "The fertility assessment", body: "Tubal patency, [ovarian reserve](/treatments/ovarian-reserve), ovulation and a semen analysis, so the fibroid is judged in the context of everything else." },
        { title: "Two separate recommendations", body: "One for the bleeding, one for the fertility. They sometimes point to the same action and frequently do not." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What follows once the fibroid has been classified and the cavity assessed.",
      items: siblingsFor("surat", "Surat", "fibroids"),
    },

    faqHeading: "Fibroid Treatment in Surat - Frequently Asked Questions",
    faqs: [
      { q: "My periods are very heavy. Is it definitely the fibroid?", a: "Often, but not always. Fibroids are a common cause of heavy bleeding, particularly submucosal ones, but adenomyosis, thyroid dysfunction, clotting disorders and endometrial problems also cause it. At Lal Darwaja we check for those rather than assuming the fibroid seen on the scan is responsible." },
      { q: "Is a uterine gaanth the same as a fibroid?", a: "The word is used for any lump found in the uterus, and in most cases it does mean a fibroid. It can also refer to a polyp or to adenomyosis, which are managed quite differently. That is why the scan report matters more than the term used." },
      { q: "Can heavy bleeding be treated without an operation?", a: "Very often, yes. Medical treatment controls bleeding well in many women, and iron replacement corrects the anaemia. Where fertility is not the immediate priority, this avoids surgery altogether. Where bleeding is severe and not controlled medically, surgery becomes the better option." },
      { q: "Will my fibroid stop me having children?", a: "Only if it is affecting the cavity of the uterus. Submucosal fibroids clearly reduce implantation; subserosal ones on the outer surface have little effect whatever their size. We classify the fibroid before answering, because the honest answer differs completely between the two." },
      { q: "I feel tired all the time. Is that related?", a: "Very likely. Months or years of heavy periods cause iron deficiency anaemia, and tiredness, breathlessness on stairs and palpitations are its usual symptoms. Many women have lived with it long enough to consider it normal. It is checked and treated at the first visit at our Surat centre rather than left for later." },
      { q: "Do fibroids turn into cancer?", a: "Malignant change is rare. Rapid growth, particularly after menopause, warrants prompt assessment - but the overwhelming majority of fibroids are and remain benign, and the presence of one is not a reason for alarm." },
      { q: "Will the fibroid grow during pregnancy?", a: "Some do, particularly in the first half of pregnancy, and some cause pain if they outgrow their blood supply. Most pregnancies with fibroids proceed without difficulty. Knowing the position in advance allows the pregnancy to be monitored sensibly rather than anxiously." },
      { q: "Should the fibroid be removed before trying to conceive, and can the cavity assessment be done in Surat?", a: "It should be removed only if it distorts the cavity, or if the bleeding is severe enough to need surgery in its own right. Otherwise removal costs you an operation and three to six months of waiting without improving your chances. The cavity assessment is what decides it, and it is done at the Lal Darwaja centre - a short outpatient test, no admission, and the single most useful thing to have before anyone recommends an operation to you." },
    ],

    cta: {
      heading: "Book a fibroid and heavy bleeding assessment in Surat",
      subtitle: "Blood tests, a scan and a cavity assessment at Lal Darwaja - with the anaemia treated straight away and the fertility question answered separately.",
    },

    layout: {
      hero: "rule", why: "splitList", areas: "band", centres: "mapCards", doctors: "grid",
      eligibility: "split", process: "timeline", cost: "table", siblings: "cards", whyBfi: "cards", videos: "tint",
      skin: 15,
      order: [
        "intro",
        "doctors",
        "why",
        "process",
        "eligibility",
        "centres",
        "whyBfi",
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
