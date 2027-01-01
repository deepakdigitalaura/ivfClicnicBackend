/* =====================================================================
 * Azoospermia (zero sperm count) city pages.
 * ---------------------------------------------------------------------
 * The cost sheet (18 Dec 2026) lists azoospermia as "NA" at every centre
 * - it is a diagnosis rather than a priced procedure. On the client's
 * instruction (19 Dec 2026) these pages carry NO cost section at all.
 * The retrieval procedures that treat it are priced on their own page.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function azooAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "azoospermia-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Azoospermia Treatment",

    keywordTargets: [
      { term: "azoospermia treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "zero sperm count treatment ahmedabad", volume: 0, note: "The phrase patients actually type." },
      { term: "nil sperm count doctor in ahmedabad", volume: 0 },
      { term: "male infertility specialist in ahmedabad", volume: 0 },
    ],

    meta: {
      title: "Azoospermia Treatment in Ahmedabad | Zero Sperm Count",
      description:
        "Zero sperm count treatment in Ahmedabad. Azoospermia confirmed, classified and treated at Paldi, Sindhu Bhavan Road and Nikol - often with sperm still found.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Zero Sperm Count (Azoospermia) Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "A report reading nil sperm is not a conclusion. It has to be confirmed, then classified - because blocked and not-produced are different conditions with very different outlooks.",
      badges: ["Confirmed before concluding", "Obstructive vs non-obstructive", "Genetic work-up", "Paldi · SBR · Nikol"],
    },

    introHeading: "Azoospermia Treatment in Ahmedabad - Confirm, Classify, Then Treat",
    intro: [
      "Azoospermia means no sperm is found in the ejaculate. It affects roughly one per cent of men and about one in ten men investigated for infertility. The first thing we do with such a report is not treat it - it is repeat it. A properly produced sample, correct abstinence, and a laboratory that centrifuges the specimen and examines the pellet carefully will occasionally find sperm where the first report found none.",
      "Once confirmed, everything depends on which kind it is. Obstructive azoospermia means production is normal and the sperm cannot get out: a blockage, a previous vasectomy, scarring from infection, or congenitally absent vas deferens. Non-obstructive azoospermia means production itself is failing - a hormonal cause, a genetic cause, the consequence of chemotherapy, mumps orchitis, or a long-standing varicocele. If you want to read further: [Azoospermia: Can you have a baby with zero sperm count?](/blogs/azoospermia-can-you-have-a-baby-with-zero-sperm-count).",
      "The distinction is made from examination, testicular volume, FSH and testosterone, scrotal ultrasound and, where production is in question, karyotype and Y-chromosome microdeletion testing. In obstruction the outlook is good and sperm can almost always be recovered. In non-obstruction it is harder, and we would rather give you an honest estimate before any procedure than a reassuring one afterwards. We explain it in full on our [Azoospermia Treatment](/treatments/azoospermia) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Azoospermia Consultations Across Ahmedabad",
      blurb: "Work-up and andrology at Paldi, Sindhu Bhavan Road or Nikol; retrieval procedures and the laboratory work are at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why This Needs a Proper Andrology Work-Up",
      cards: [
        { title: "A second sample before any plan", body: "One report is not a diagnosis. We repeat it with correct abstinence and full pellet examination before telling anyone they have no sperm." },
        { title: "Some causes are reversible", body: "Hypogonadotropic hypogonadism responds to hormone treatment. Certain obstructions can be corrected surgically. Treating the cause beats working around it." },
        { title: "Genetics matters here", body: "Karyotype and Y-microdeletion testing explain some cases, predict whether retrieval will succeed, and reveal findings a couple should know about before conceiving a son." },
        { title: "Retrieval with ICSI when it is the answer", body: "Where sperm cannot reach the ejaculate, recovering it surgically and injecting it directly is well-established work - and it is done in the same unit as the [IVF cycle](/treatments/ivf)." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Azoospermia and Male Infertility Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The male and female assessments are run together, because the treatment plan depends on both and the timing has to match.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Azoospermia Treatment"),

    eligibility: {
      heading: "What We Look For in the Work-Up",
      intro: "These findings point towards one kind of azoospermia or the other, and shape what can be offered:",
      items: [
        "Normal testicular volume with a normal FSH - suggests obstruction",
        "Small testes with a raised FSH - suggests impaired production",
        "A history of vasectomy, hernia repair or genital infection",
        "Absent vas deferens on examination, which warrants cystic fibrosis gene testing",
        "A low testosterone with low gonadotropins - a treatable hormonal cause",
        "Chemotherapy, radiotherapy, mumps orchitis or undescended testes in the history",
        "A [varicocele](/treatments/varicocele) on examination or ultrasound",
      ],
    },

    process: {
      heading: "The Azoospermia Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The sequence matters: confirm it, explain it, then treat what is treatable.",
      steps: [
        { title: "Repeat and confirm", body: "A second semen analysis with proper abstinence, centrifugation and examination of the pellet." },
        { title: "Examine and measure", body: "Testicular volume, the vas deferens, the epididymis, and a scrotal ultrasound where needed." },
        { title: "Hormones and genetics", body: "FSH, LH, testosterone and prolactin; karyotype and Y-microdeletion testing where production is in doubt." },
        { title: "Treat a reversible cause", body: "Hormonal azoospermia can respond to medical treatment, and some obstructions can be corrected. This is attempted before retrieval where it is realistic." },
        { title: "Retrieval with ICSI where needed", body: "PESA, TESA, TESE or micro-TESE, timed to your partner's egg collection, with the sperm found injected the same day." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Where an azoospermia diagnosis usually leads, depending on the cause.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "azoospermia"),
    },

    faqHeading: "Azoospermia in Ahmedabad - Common Questions",
    faqs: [
      { q: "Does zero sperm count mean we cannot have children?", a: "No, and this is the most important thing to say first. In obstructive azoospermia sperm is being produced normally and can almost always be recovered surgically for [ICSI](/treatments/icsi). Even in non-obstructive azoospermia, sperm is found in a meaningful proportion of men with micro-TESE. There are also cases with a hormonal cause that respond to medical treatment alone." },
      { q: "Can azoospermia be cured with medicine?", a: "Sometimes. Hypogonadotropic hypogonadism - where the pituitary is not signalling the testes - responds well to hormone treatment and sperm can return to the ejaculate. Most other causes do not respond to medication, and we would rather be straight about that than prescribe supplements indefinitely while your partner gets older." },
      { q: "Is it obstructive or non-obstructive in my case?", a: "That is what the work-up answers. Normal testicular volume with a normal FSH usually means obstruction; small testes with a high FSH usually means impaired production. Examination, ultrasound, hormone levels and sometimes genetic testing settle it, and the answer changes both the treatment and the odds." },
      { q: "Will my son inherit this?", a: "It depends on the cause, which is one reason genetic testing matters. Y-chromosome microdeletions are passed to sons conceived by ICSI, who will likely have the same problem. Congenital absence of the vas deferens is associated with cystic fibrosis gene mutations, so your partner should be tested too. We go through this properly before treatment rather than afterwards." },
      { q: "How long does the work-up take?", a: "Usually two to three weeks - a repeat semen analysis, hormone tests, examination and ultrasound, with genetic results taking a little longer. It is worth not rushing, because the classification decides everything that follows." },
      { q: "Should we consider donor sperm?", a: "It is one option and we will discuss it honestly, but not before the work-up is complete. Many men told they need donor sperm turn out to have recoverable sperm of their own. Where retrieval genuinely has little chance, donor sperm is a reasonable route and we will say so plainly." },
    ],

    cta: {
      heading: "Start with a proper azoospermia assessment",
      subtitle: "Bring the semen report. The first step is confirming it, not treating it.",
    },

    layout: {
      hero: "split", why: "cards", areas: "grouped", centres: "rows", doctors: "grid",
      eligibility: "split", process: "timeline", cost: "table", siblings: "cards",
      order: ["intro", "eligibility", "process", "why", "centres", "doctors", "areas", "siblings", "proof", "blogs", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function azooMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "azoospermia-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Azoospermia Treatment",

    keywordTargets: [
      { term: "azoospermia treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "zero sperm count treatment mumbai", volume: 0 },
      { term: "nil sperm count specialist mumbai", volume: 0 },
      { term: "male infertility clinic in mumbai", volume: 0 },
    ],

    meta: {
      title: "Azoospermia Treatment in Mumbai | Zero Sperm Count Clinic",
      description:
        "Zero sperm count treatment in Mumbai. Azoospermia confirmed, classified and treated across our five centres, with retrieval and ICSI at Ghatkopar.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Azoospermia and Zero Sperm Count Treatment in",
      h1Em: "Mumbai",
      lead:
        "Most men handed a nil-sperm report are told very little else. The work-up that follows should answer three questions: is it real, why is it happening, and can sperm still be found?",
      badges: ["Repeat before diagnosis", "Full endocrine work-up", "Genetic testing where indicated", "Retrieval at Ghatkopar"],
    },

    introHeading: "Azoospermia in Mumbai - Three Questions the Work-Up Must Answer",
    intro: [
      "The first question is whether the report is right. Azoospermia is diagnosed only after a second sample, produced with the correct abstinence period and examined properly - centrifuged, with the pellet inspected under high power. Samples are occasionally incomplete, or collected after too short or too long an interval, and both produce misleading results.",
      "The second is why. Obstruction - previous vasectomy, infection scarring, hernia surgery, congenitally absent vas deferens - means sperm is being made and cannot get out. Impaired production means the testis itself is not making it, from a hormonal, genetic, post-chemotherapy, post-infective or varicocele-related cause. Testicular volume, FSH, testosterone, scrotal ultrasound and genetic testing distinguish the two. Related reading: [Understanding male fertility: Azoospermia vs Oligospermia](/blogs/understanding-male-fertility-azoospermia-vs-oligospermia).",
      "The third is whether sperm can still be found, which follows from the second. In obstruction it almost always can. In impaired production the chance is lower and depends on the specific cause, and the honest figure differs considerably between men. Our **Mumbai** centres run the work-up at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi), with retrieval procedures and the [ICSI](/treatments/icsi) that follows performed at Ghatkopar. Full detail sits on our [Azoospermia Treatment](/treatments/azoospermia) page. Addresses and timings for all our centres are on the [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Male Infertility Consultations Across Mumbai",
      blurb: "Work-up at whichever of the five centres suits you; retrieval and embryology at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "What a Thorough Azoospermia Service Looks Like",
      cards: [
        { title: "No diagnosis on a single report", body: "We repeat the sample before anyone is told they have no sperm. It is a conversation that should never be had on incomplete evidence." },
        { title: "Treatable causes are treated", body: "Hormonal azoospermia can respond to medical treatment. Some obstructions can be corrected. We look for those before planning around them." },
        { title: "Genetics done before, not after", body: "Karyotype and Y-microdeletion results change the odds of retrieval and carry implications for a son conceived by ICSI. They belong in the work-up, not in a post-mortem." },
        { title: "Retrieval and ICSI under one roof", body: "Recovered sperm is often scarce and barely motile, so the operating list and the embryology laboratory have to work to one clock. Both are at Ghatkopar." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Azoospermia Specialists and Andrologists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Male and female assessments run in parallel, so that if retrieval is the plan, the two cycles can be timed to each other.",
    doctors: doctorsFor("mumbai", "Mumbai", "Azoospermia Treatment"),

    eligibility: {
      heading: "The Findings That Shape the Plan",
      intro: "Azoospermia is one word covering several different situations. These are what we look for:",
      items: [
        "Normal testicular volume with normal FSH - points to obstruction",
        "Reduced testicular volume with raised FSH - points to impaired production",
        "Previous vasectomy, hernia repair, or genital infection",
        "Absent vas deferens on examination",
        "Low testosterone with low LH and FSH - a treatable pituitary cause",
        "History of chemotherapy, radiotherapy, mumps orchitis or undescended testes",
        "A clinically significant varicocele",
      ],
    },

    process: {
      heading: "The Azoospermia Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Each step narrows what the next one needs to be.",
      steps: [
        { title: "Confirm with a second sample", body: "Correct abstinence, complete collection, centrifugation and pellet examination." },
        { title: "Clinical examination", body: "Testicular volume, the vas deferens and epididymis, and any [varicocele](/treatments/varicocele) - much is settled here." },
        { title: "Hormones", body: "FSH, LH, testosterone and prolactin, which separate testicular failure from a pituitary cause." },
        { title: "Imaging and genetics", body: "Scrotal and, where indicated, transrectal ultrasound; karyotype and Y-microdeletion testing where production is in question." },
        { title: "The plan", body: "Medical treatment where the cause allows it, or surgical retrieval with ICSI timed to your partner's cycle." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The routes that follow from each kind of azoospermia.",
      items: siblingsFor("mumbai", "Mumbai", "azoospermia"),
    },

    faqHeading: "Azoospermia in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "Is zero sperm count permanent?", a: "Not always. Hormonal causes can respond to treatment with sperm returning to the ejaculate. Obstruction can sometimes be corrected surgically, and where it cannot, sperm can almost always be retrieved directly. Impaired production is the hardest situation, and even there micro-TESE finds sperm in a proportion of men." },
      { q: "What tests will be done?", a: "A repeat semen analysis with proper processing, clinical examination including testicular volume, FSH, LH, testosterone and prolactin, scrotal ultrasound, and - where production is in doubt - karyotype and Y-chromosome microdeletion testing. In suspected absent vas deferens, cystic fibrosis gene testing for both partners." },
      { q: "Can supplements or ayurvedic treatment help?", a: "For true azoospermia, no credible evidence supports them, and the real cost is the months spent. If there is a hormonal deficiency we treat it with the appropriate hormone. If the testis is not producing sperm, no supplement will change that, and we would rather tell you so than take payment for hope." },
      { q: "How soon should we act?", a: "Promptly, mainly because the female partner's age is the other half of the equation and does not wait. The work-up takes two to three weeks, and knowing where you stand lets you plan properly rather than losing a year to uncertainty." },
      { q: "Will we definitely need IVF?", a: "If sperm has to be retrieved surgically, then yes - the sperm recovered is injected into eggs by ICSI and that requires an IVF cycle. If a hormonal cause is treated successfully and sperm returns to the ejaculate, natural conception or IUI may become possible." },
      { q: "Where are the procedures done?", a: "Consultations, examination and the work-up can be at Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Retrieval procedures and the ICSI that follows are performed at Ghatkopar, where the operating facility and embryology laboratory are." },
    ],

    cta: {
      heading: "Book an azoospermia work-up in Mumbai",
      subtitle: "Bring the semen report and any previous tests. We confirm first and plan second.",
    },

    layout: {
      hero: "centred", why: "band", areas: "chips", centres: "mapCards", doctors: "tiles",
      eligibility: "checklist", process: "stepper", cost: "table", siblings: "list",
      order: ["intro", "why", "process", "eligibility", "centres", "doctors", "areas", "siblings", "calculators", "proof", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function azooSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "azoospermia-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Azoospermia Treatment",

    keywordTargets: [
      { term: "azoospermia treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "zero sperm count treatment surat", volume: 0 },
      { term: "male infertility doctor in surat", volume: 0 },
      { term: "nil sperm report surat", volume: 0 },
    ],

    meta: {
      title: "Azoospermia Treatment in Surat | Zero Sperm Count | Bavishi",
      description:
        "Zero sperm count treatment at our Surat centre. Azoospermia confirmed, classified and treated at Lal Darwaja, with retrieval and ICSI where needed.",
    },

    hero: {
      eyebrow: "Azoospermia Treatment at Lal Darwaja",
      h1: "Zero Sperm Count Treatment in",
      h1Em: "Surat",
      lead:
        "The report is only the beginning. Whether sperm is blocked or not being produced changes the treatment, the odds and what you should be told - and that assessment can be done here.",
      badges: ["Confirmed on a second sample", "Hormone and genetic work-up", "Lal Darwaja centre", "Honest odds, given early"],
    },

    introHeading: "Azoospermia Treatment at Our Surat Centre",
    intro: [
      "Few reports land as hard as one saying no sperm were seen. The conversation that should follow is usually not had, and men leave with a diagnosis and no explanation. What we do first is repeat the test - a properly produced sample, correct abstinence, centrifuged with the pellet examined. Occasionally that alone changes the answer.",
      "When azoospermia is confirmed, the question is which kind. Obstructive means the testis is producing sperm that cannot escape - a blockage, scarring from an old infection, a previous vasectomy, or vas deferens that never formed. Non-obstructive means production itself is impaired, whether from a hormonal cause, a genetic one, the after-effects of chemotherapy or mumps, or a long-standing varicocele. We cover this in more depth here: [Azoospermia: Can you have a baby with zero sperm count?](/blogs/azoospermia-can-you-have-a-baby-with-zero-sperm-count).",
      "That classification is made from examination, testicular volume, FSH and testosterone, scrotal ultrasound and, where production is in doubt, karyotype and Y-chromosome microdeletion testing. All of it runs at Lal Darwaja. In obstruction the outlook is genuinely good; in impaired production it is harder, and you will get a realistic estimate from us rather than an encouraging one. See our [Azoospermia Treatment](/treatments/azoospermia) page for the full picture. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "The complete male work-up, the counselling and the IVF cycle all run at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Why Begin Here Rather Than Travel",
      cards: [
        { title: "The assessment is the valuable part", body: "Confirming and classifying azoospermia needs a careful laboratory, an examination and the right blood tests - all available here, and all of it decides what follows." },
        { title: "We do not diagnose on one report", body: "A second properly processed sample comes before any conclusion. Nobody should be told they have no sperm on a single incomplete test." },
        { title: "Treatable causes are looked for", body: "A pituitary cause responds to hormone treatment. A [varicocele](/treatments/varicocele) may be worth treating. These are found by examination and blood tests, not by assuming the worst." },
        { title: "Straight answers about the odds", body: "Where retrieval is unlikely to succeed, we will tell you so before you have paid for it, and discuss the alternatives properly." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Male Infertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja team handles the work-up and the counselling, with the institute's andrology seniors consulted on complex cases.",
    doctors: doctorsFor("surat", "Surat", "Azoospermia Treatment"),

    eligibility: {
      heading: "What the Assessment Looks For",
      intro: "These findings separate the two kinds of azoospermia and set the treatment path:",
      items: [
        "Normal testicular volume and normal FSH - usually obstruction",
        "Small testes with a raised FSH - usually impaired production",
        "A history of vasectomy, hernia surgery or genital infection",
        "Absent vas deferens on examination",
        "Low testosterone with low gonadotropins - potentially treatable",
        "Previous chemotherapy, radiotherapy, mumps orchitis or undescended testes",
        "A varicocele that may be contributing",
      ],
    },

    process: {
      heading: "The Azoospermia Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Two or three visits over a couple of weeks, in a deliberate order.",
      steps: [
        { title: "Repeat the semen analysis", body: "With correct abstinence, complete collection and proper laboratory processing." },
        { title: "Examination", body: "Testicular volume, vas deferens, epididymis and any varicocele - much of the answer is clinical." },
        { title: "Blood tests", body: "FSH, LH, testosterone and prolactin, distinguishing testicular failure from a pituitary cause." },
        { title: "Imaging and genetics where needed", body: "Scrotal ultrasound; karyotype and Y-microdeletion testing when production is in question." },
        { title: "Decide the route", body: "Medical treatment where the cause permits, or surgical retrieval with [ICSI](/treatments/icsi) planned around your partner's cycle." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "Where the diagnosis leads, depending on what the work-up shows.",
      items: siblingsFor("surat", "Surat", "azoospermia"),
    },

    faqHeading: "Azoospermia in Surat - Common Questions",
    faqs: [
      { q: "Can we still have our own biological child?", a: "In many cases yes. If the cause is obstruction, sperm is being produced and can almost always be recovered surgically for ICSI. If production is impaired, the chance is lower but not zero - micro-TESE finds sperm in a proportion of men. A hormonal cause can sometimes be treated so that sperm returns to the ejaculate." },
      { q: "Do we have to go to Ahmedabad?", a: "Not for the assessment, which is the part that determines everything. The repeat analysis, examination, hormone tests, ultrasound and genetic testing all run at Lal Darwaja. If a complex retrieval such as micro-TESE is needed, we will tell you honestly where it is best performed and why." },
      { q: "Could the first report have been wrong?", a: "It can happen - an incomplete sample, the wrong abstinence period, or a laboratory that did not centrifuge and examine the pellet. That is precisely why we repeat it before making a diagnosis that changes how a couple sees their future." },
      { q: "Is there medicine that can bring the sperm back?", a: "Only where there is a hormonal cause - a pituitary problem that fails to stimulate the testes responds well to hormone treatment. For other causes, no supplement or tonic has been shown to work, and taking them for months costs time that matters more than money." },
      { q: "Does a varicocele cause azoospermia?", a: "A large, long-standing varicocele can contribute to impaired production, and in selected men treating it improves the sperm picture - occasionally enough for sperm to appear in the ejaculate. It is examined for in every work-up, and whether treating it is worthwhile depends on the overall findings and on how much time you have." },
      { q: "What about donor sperm?", a: "It is a legitimate option and we will discuss it fully - but only after the work-up, not instead of it. Many men told they need donor sperm have recoverable sperm of their own. Where retrieval genuinely has little chance, we will say so clearly so you can decide with real information." },
    ],

    cta: {
      heading: "Bring the report to Lal Darwaja",
      subtitle: "We confirm it first, classify it second, and only then talk about treatment.",
    },

    layout: {
      hero: "gradient", why: "splitList", areas: "grouped", centres: "feature", doctors: "rows",
      eligibility: "split", process: "cards", cost: "table", siblings: "cards",
      order: ["intro", "centres", "eligibility", "why", "process", "doctors", "areas", "siblings", "blogs", "calculators", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
