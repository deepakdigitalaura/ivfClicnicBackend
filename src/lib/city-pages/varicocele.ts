/* =====================================================================
 * Varicocele city pages. Listed "NA" on the cost sheet, so on the
 * client's instruction (19 Dec 2026) these pages carry no cost section.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function varicoceleAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "varicocele-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Varicocele Treatment",

    keywordTargets: [
      { term: "varicocele treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "varicocele surgery ahmedabad", volume: 0 },
      { term: "varicocele and infertility", volume: 0 },
      { term: "male infertility treatment in ahmedabad", volume: 0 },
    ],

    meta: {
      title: "Varicocele Treatment in Ahmedabad | Fertility Assessment",
      description:
        "Varicocele treatment in Ahmedabad. Assessed for grade and effect on the semen report, with honest advice on whether treating it will help your fertility.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Varicocele Assessment and Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Varicoceles are common, and most cause no trouble at all. The question that matters is whether yours is affecting your semen parameters enough to be worth treating - and whether you have the months it takes.",
      badges: ["Graded on examination", "Confirmed on ultrasound", "Semen effect assessed", "Paldi · SBR · Nikol"],
    },

    introHeading: "Varicocele Treatment in Ahmedabad - When It Is Worth Treating",
    intro: [
      "A varicocele is a collection of dilated veins in the scrotum, rather like varicose veins in the leg. Around fifteen per cent of all men have one and most of them father children without ever knowing it exists. Among men attending for infertility the proportion is considerably higher, which is what links the two - but having a varicocele does not by itself mean it is the reason you are not conceiving.",
      "The mechanism is temperature. Pooled blood warms the testis slightly, and sperm production is sensitive to even small sustained rises. That shows up as reduced count, reduced motility and poorer morphology, and sometimes as raised DNA fragmentation. The effect is greater with larger, clinically palpable varicoceles - which is precisely why grade matters and why a small one found incidentally on an ultrasound is usually not the explanation. If you want to read further: [Breaking free from varicocele pain: 3 Innovative ways to find relief](/blogs/breaking-free-from-varicocele-pain-3-innovative-ways-to-find-relief).",
      "We assess it by examination first, with the man standing, and confirm with scrotal ultrasound. Then we look at what it is doing to the semen parameters, and we factor in your partner's age and [ovarian reserve](/treatments/ovarian-reserve). Treatment takes about three to six months to show its effect on the sample, and that delay is the honest centre of the decision: it is time well spent at 28 and frequently time you do not have at 39. We explain it in full on our [Varicocele Treatment](/treatments/varicocele) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Varicocele Assessments Across Ahmedabad",
      blurb: "Examination and ultrasound at Paldi, Sindhu Bhavan Road or Nikol, with andrology laboratory work at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "How We Decide Whether to Treat",
      cards: [
        { title: "Grade and palpability matter", body: "A varicocele you can feel on examination is the one associated with semen effects. A subclinical one visible only on ultrasound rarely justifies an operation." },
        { title: "The semen report has to be abnormal", body: "Treating a varicocele in a man with normal parameters does not improve fertility. The combination of a palpable varicocele and an abnormal sample is what makes treatment reasonable." },
        { title: "Your partner's clock is in the decision", body: "Three to six months to see an effect, plus time to conceive, is a real cost. We put her age and reserve on the table before recommending it." },
        { title: "Pain is a separate indication", body: "A varicocele causing persistent aching is worth treating for that reason alone, whatever the semen report says." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Andrology and Male Infertility Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The varicocele is assessed alongside the whole fertility picture, because the decision to treat depends on both partners.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Varicocele Treatment"),

    eligibility: {
      heading: "When Treatment Is Likely to Help",
      intro: "The evidence supports treating a varicocele in these circumstances, and not in others:",
      items: [
        "A clinically palpable varicocele - grade 2 or 3 on examination",
        "Abnormal semen parameters, particularly count and motility",
        "Infertility of at least a year with no major female factor",
        "A female partner young enough to afford the three to six month wait",
        "Persistent scrotal aching attributable to the varicocele",
        "Adolescents with a varicocele and demonstrably reduced testicular growth",
        "Raised [sperm DNA fragmentation](/treatments/male-infertility) alongside a palpable varicocele",
      ],
    },

    process: {
      heading: "The Varicocele Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Examine, confirm, correlate with the semen report, then decide with the clock in view.",
      steps: [
        { title: "Clinical examination", body: "Examined standing and with a Valsalva manoeuvre, which is how varicoceles are graded. Testicular volume is measured on both sides." },
        { title: "Scrotal ultrasound", body: "Confirms the diagnosis, measures vein diameter and reflux, and documents any difference in testicular size." },
        { title: "Semen analysis and correlation", body: "Count, motility, morphology and, where indicated, DNA fragmentation - to establish whether the varicocele is actually doing anything." },
        { title: "The decision", body: "Weighed against your partner's age and reserve. Where time is short, proceeding directly to IVF with [ICSI](/treatments/icsi) is often the better route." },
        { title: "Treatment and reassessment", body: "Where treatment is chosen, the sample is reassessed at three to four months, since sperm take about seventy-four days to develop." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What else is considered when a varicocele is found during a fertility work-up.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "varicocele"),
    },

    faqHeading: "Varicocele in Ahmedabad - Common Questions",
    faqs: [
      { q: "Does a varicocele always cause infertility?", a: "No. About fifteen per cent of men have one and most father children without difficulty. It becomes relevant when it is clinically palpable and the semen parameters are abnormal. A small varicocele found incidentally on ultrasound, with a normal semen report, is not the explanation for infertility and treating it will not help." },
      { q: "Will treatment improve my sperm count?", a: "In appropriately selected men - palpable varicocele, abnormal parameters - a meaningful proportion see improvement in count and motility, and some go on to conceive naturally. It is not universal, and we will not promise it. In men with normal parameters, or with only a subclinical varicocele, the evidence does not support it." },
      { q: "How long before we see a change?", a: "Three to six months, because sperm take around seventy-four days to develop and the testis needs time to recover. A retest before three months tells you very little. That delay is the main reason the decision depends on your partner's age." },
      { q: "Should we treat the varicocele or go straight to IVF?", a: "It depends mainly on her age and ovarian reserve. If she is in her late twenties, treating first and allowing six months to a year is reasonable and may avoid [IVF](/treatments/ivf) altogether. If she is approaching forty, the months cost more than the potential improvement is worth, and IVF with ICSI directly is usually the better decision." },
      { q: "Is it painful?", a: "Most varicoceles cause no symptoms at all. Some cause a dull dragging ache, worse after standing for long periods or at the end of the day. Persistent pain is itself a reason to treat, independent of any fertility consideration." },
      { q: "Can a varicocele come back?", a: "Recurrence is possible, and the rate depends on the technique used. If parameters improve and then deteriorate again, we would re-examine and re-image rather than assume the original treatment holds indefinitely." },
    ],

    cta: {
      heading: "Have the varicocele assessed properly",
      subtitle: "Examination, ultrasound and a semen report - then an honest conversation about whether treating it is worth the months.",
    },

    layout: {
      hero: "gradient", why: "cards", areas: "chips", centres: "rows", doctors: "tiles",
      eligibility: "checklist", process: "cards", cost: "table", siblings: "list",
      order: ["intro", "eligibility", "why", "process", "centres", "doctors", "areas", "siblings", "blogs", "proof", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function varicoceleMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "varicocele-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Varicocele Treatment",

    keywordTargets: [
      { term: "varicocele treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "varicocele surgery cost mumbai", volume: 0, note: "Cost intent; our sheet carries no figure, so the page does not quote one." },
      { term: "varicocele doctor in mumbai", volume: 0 },
      { term: "varicocele treatment thane", volume: 0 },
    ],

    meta: {
      title: "Varicocele Treatment in Mumbai | Male Fertility Assessment",
      description:
        "Varicocele treatment in Mumbai. Graded on examination, confirmed on ultrasound, and treated only where it is genuinely affecting your semen parameters.",
    },

    hero: {
      eyebrow: "Varicocele Treatment in Mumbai",
      h1: "Varicocele and Male Fertility in",
      h1Em: "Mumbai",
      lead:
        "Finding a varicocele is easy. Deciding whether treating it will help you conceive - rather than simply cost you six months - is the part that needs a proper assessment.",
      badges: ["Examined, then imaged", "Treated only when indicated", "5 centres across MMR", "Decision made as a couple"],
    },

    introHeading: "Varicocele in Mumbai - Treat It, or Move Past It?",
    intro: [
      "Varicoceles are among the most over-treated findings in male infertility. They are common, easy to see on an ultrasound, and the operation is straightforward - which means a great many men have one treated without anybody establishing that it was the problem. That is why our assessment starts with the examination rather than the scan report.",
      "What makes a varicocele clinically relevant is that it can be felt, and that the semen parameters are abnormal alongside it. The mechanism is temperature: pooled venous blood warms the testis, and sperm production is sensitive to small sustained rises in heat. That reduces count and motility, worsens morphology and can raise DNA fragmentation. A subclinical varicocele with a normal semen report is not doing any of that. Related reading: [Understanding varicocele: How serious is the diagnosis?](/blogs/understanding-varicocele-how-serious-is-the-diagnosis).",
      "The second half of the decision is time. Treatment takes three to six months to show its effect, and then conception takes however long it takes. For a couple in their late twenties that is a reasonable investment and may avoid [IVF](/treatments/ivf) entirely. For a woman approaching forty with declining reserve, it is usually the wrong trade, and going directly to IVF with [ICSI](/treatments/icsi) - which works around the sperm problem rather than correcting it - is the better plan. We make that decision with both partners present. Full detail sits on our [Varicocele Treatment](/treatments/varicocele) page. Addresses and timings for all our centres are on the [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Male Fertility Assessments Across Mumbai",
      blurb: "Examination and ultrasound at Ghatkopar, Thane, Vile Parle, Borivali or Vashi; andrology laboratory work at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why We Do Not Treat Every Varicocele",
      cards: [
        { title: "The scan is not the diagnosis", body: "A varicocele that can only be seen on ultrasound rarely affects fertility. We grade by examination, standing, with a Valsalva manoeuvre - the way it should be done." },
        { title: "Parameters must be abnormal", body: "Treating a varicocele in a man with a normal semen report has not been shown to improve fertility. Both findings have to be present." },
        { title: "We count the months honestly", body: "Three to six months to any improvement, plus time to conceive. Whether that is affordable depends on your partner, and we say so plainly." },
        { title: "Not every route is surgical", body: "Where the real obstacle is severe male factor and her reserve is falling, ICSI bypasses the problem now. That is sometimes the better answer even when the varicocele is real." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Varicocele and Male Infertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Both partners are assessed before a varicocele decision, because the right answer depends on her reserve as much as on his veins.",
    doctors: doctorsFor("mumbai", "Mumbai", "Varicocele Treatment"),

    eligibility: {
      heading: "Who Should Have a Varicocele Treated",
      intro: "The indications are specific, and all of them should be present rather than just one:",
      items: [
        "A varicocele palpable on clinical examination",
        "Abnormal semen parameters - count, motility or morphology",
        "At least a year of infertility without a dominant female factor",
        "A partner whose age and [ovarian reserve](/treatments/ovarian-reserve) allow six months or more",
        "Persistent scrotal pain attributable to the varicocele",
        "Reduced testicular volume on the affected side",
      ],
    },

    process: {
      heading: "The Varicocele Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Examination, imaging, semen correlation, then a decision taken with both partners.",
      steps: [
        { title: "Examination first", body: "Standing, with Valsalva, grading the varicocele and measuring testicular volume on both sides." },
        { title: "Ultrasound confirmation", body: "Vein diameter, reflux on Doppler, and any difference in testicular size documented." },
        { title: "Correlate with the semen report", body: "Count, motility, morphology and DNA fragmentation where indicated - to establish whether the varicocele is doing anything measurable." },
        { title: "Assess your partner", body: "AMH, antral follicle count and age. This is not optional; it is half of the decision." },
        { title: "Decide and act", body: "Treat and reassess at three to four months, or proceed to IVF with ICSI where time is the binding constraint." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The routes that follow, whichever way the varicocele decision goes.",
      items: siblingsFor("mumbai", "Mumbai", "varicocele"),
    },

    faqHeading: "Varicocele in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "My ultrasound shows a varicocele. Do I need surgery?", a: "Not on that basis alone. If it cannot be felt on examination and your semen parameters are normal, treating it is unlikely to help you conceive. We examine first and treat the combination of a palpable varicocele with an abnormal semen report - not an incidental scan finding." },
      { q: "Will treating it mean we avoid IVF?", a: "Sometimes. In well-selected men, parameters improve enough for natural conception or IUI to become realistic. It is not guaranteed, and the improvement takes months. Whether that path is open to you depends largely on your partner's age and ovarian reserve." },
      { q: "How long is the recovery?", a: "Varicocele treatment is a day procedure and most men return to desk work within a few days, avoiding heavy lifting and strenuous activity for two to three weeks. The fertility effect, if it comes, is at three to six months - the recovery and the benefit are on quite different timescales." },
      { q: "Does a varicocele affect testosterone?", a: "It can. Some men with a significant varicocele have lower testosterone, and treatment sometimes improves it. That is a secondary consideration in a fertility assessment, but it is worth measuring, particularly if there are symptoms of low testosterone alongside." },
      { q: "We are both 38. Should we still treat it?", a: "Probably not first. At 38 her ovarian reserve is the limiting factor and six months spent waiting for a semen parameter to improve is six months of declining egg quality. In that situation IVF with ICSI, which works around the sperm problem immediately, is usually the better decision - and we will tell you that even though it is the less surgical answer." },
      { q: "Where is the assessment done?", a: "Examination, ultrasound and semen analysis can be arranged at Ghatkopar, Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi). Any IVF cycle that follows runs at Ghatkopar, where the embryology laboratory is." },
    ],

    cta: {
      heading: "Have the varicocele assessed, not just scanned",
      subtitle: "Examination, semen correlation and your partner's reserve - all three decide whether treating it is right.",
    },

    layout: {
      hero: "split", why: "splitList", areas: "grouped", centres: "feature", doctors: "grid",
      eligibility: "split", process: "stepper", cost: "table", siblings: "cards",
      order: ["intro", "why", "centres", "eligibility", "process", "doctors", "areas", "siblings", "calculators", "proof", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function varicoceleSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "varicocele-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Varicocele Treatment",

    keywordTargets: [
      { term: "varicocele treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "varicocele doctor in surat", volume: 0 },
      { term: "varicocele and low sperm count", volume: 0 },
      { term: "male infertility specialist in surat", volume: 0 },
    ],

    meta: {
      title: "Varicocele Treatment in Surat | Male Fertility | Bavishi",
      description:
        "Varicocele assessment and treatment at our Surat centre. Graded on examination, correlated with your semen report, with honest advice on whether to treat.",
    },

    hero: {
      eyebrow: "Varicocele Treatment at Lal Darwaja",
      h1: "Varicocele Assessment and Treatment in",
      h1Em: "Surat",
      lead:
        "A varicocele is worth treating when it can be felt and your semen report is abnormal. Found incidentally on a scan, with normal parameters, it is usually best left alone.",
      badges: ["Graded by examination", "Correlated with semen report", "Both partners assessed", "Lal Darwaja centre"],
    },

    introHeading: "Varicocele Treatment at Our Surat Centre",
    intro: [
      "Men often arrive here having had a scrotal ultrasound somewhere and been told they have a varicocele and should have it operated on. Sometimes that is right. Often it is not, and the difference comes down to two things nobody checked: whether the varicocele can actually be felt, and whether the semen report is abnormal.",
      "The reason a varicocele matters is heat. Blood pools in dilated scrotal veins, the testis runs slightly warmer than it should, and sperm production suffers - count, motility and morphology all fall, and DNA fragmentation can rise. That effect goes with size. A varicocele you can feel standing, especially on a Valsalva manoeuvre, is the one that does this. One visible only on a Doppler image usually is not. We cover this in more depth here: [Can varicocele be treated without surgery? Exploring your options](/blogs/can-varicocele-be-treated-without-surgery-exploring-your-options).",
      "The second half of the decision is how much time you have. Any improvement takes three to six months, because sperm take about seventy-four days to develop and the testis needs to recover. That can be a good investment for a younger couple and a poor one where the female partner's reserve is already falling. We assess both partners at Lal Darwaja before recommending either route. See our [Varicocele Treatment](/treatments/varicocele) page for the full picture. Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Examination, ultrasound, semen analysis and any treatment cycle all run at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "How We Assess It in Surat",
      cards: [
        { title: "Examination before imaging", body: "Grading is a clinical skill done standing, with Valsalva. The scan confirms what the hands find; it does not replace them." },
        { title: "Heat exposure compounds it", body: "A varicocele plus long shifts in a hot industrial setting is a double temperature insult. We take the occupational history seriously here." },
        { title: "The semen report decides", body: "A palpable varicocele with an abnormal sample is a reason to treat. A varicocele with a normal sample is not." },
        { title: "Her reserve is half the answer", body: "Three to six months is a real cost. We assess your partner at the same visit so the decision is made with full information." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Male Infertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja team assesses the varicocele, the semen report and your partner's reserve together, with institute andrology support where needed.",
    doctors: doctorsFor("surat", "Surat", "Varicocele Treatment"),

    eligibility: {
      heading: "When Treatment Is Justified",
      intro: "These should be present together, not individually:",
      items: [
        "A varicocele that is palpable on examination",
        "Abnormal semen parameters",
        "Infertility of a year or more without a dominant female factor",
        "A partner whose age and reserve allow the six-month wait",
        "Scrotal aching attributable to the varicocele",
        "Reduced testicular volume on the affected side",
      ],
    },

    process: {
      heading: "The Varicocele Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Clinical first, imaging second, semen third, and the decision taken with both of you.",
      steps: [
        { title: "Clinical grading", body: "Examined standing and with Valsalva, with testicular volume measured on both sides." },
        { title: "Doppler ultrasound", body: "Confirms vein diameter and reflux and documents any size difference between the testes." },
        { title: "Semen analysis", body: "Count, motility and morphology, with DNA fragmentation where the history suggests it." },
        { title: "Partner assessment", body: "AMH, antral follicle count and age, because the time available is half of the decision." },
        { title: "Treat or proceed", body: "Treatment with reassessment at three to four months, or straight to IVF with [ICSI](/treatments/icsi) where time is short." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The routes that follow from a varicocele assessment.",
      items: siblingsFor("surat", "Surat", "varicocele"),
    },

    faqHeading: "Varicocele in Surat - Common Questions",
    faqs: [
      { q: "I was told I need varicocele surgery. Should I get a second opinion?", a: "If nobody examined you standing, and nobody correlated the finding with a semen report, then yes. A varicocele seen only on ultrasound, with normal parameters, is not a reason to operate. We will examine, image and correlate before giving you an answer either way." },
      { q: "Will it improve my sperm count?", a: "In men with a palpable varicocele and abnormal parameters, a meaningful proportion improve - but not all, and not predictably. The improvement appears at three to six months. In men with normal parameters or a subclinical varicocele, treatment has not been shown to help fertility." },
      { q: "I work long hours in a hot environment. Does that make it worse?", a: "It compounds the same mechanism. A varicocele raises scrotal temperature and so does sustained occupational heat - together the effect on sperm production is greater than either alone. Reducing heat exposure is worth doing regardless of whether the varicocele is treated." },
      { q: "How long is the recovery?", a: "It is a day procedure. Most men are back to light work within a few days and avoid heavy lifting for two to three weeks. The effect on the semen report, if there is one, comes months later - the two timescales are quite different." },
      { q: "Should we just do IVF instead?", a: "If your partner's reserve is falling or she is in her late thirties, often yes - ICSI works around a poor sample immediately, where varicocele treatment asks you to wait six months for an uncertain improvement. If she is younger, treating first is reasonable and may avoid [IVF](/treatments/ivf) altogether." },
      { q: "Can it be assessed in Surat?", a: "Yes - examination, Doppler ultrasound, semen analysis and your partner's assessment all run at Lal Darwaja. The clinical grading is the key step and there is no reason it should happen anywhere else." },
    ],

    cta: {
      heading: "Get the varicocele properly examined",
      subtitle: "Bring the scan report and the semen analysis. The examination is what decides it.",
    },

    layout: {
      hero: "centred", why: "band", areas: "chips", centres: "mapCards", doctors: "rows",
      eligibility: "split", process: "timeline", cost: "table", siblings: "cards",
      order: ["intro", "centres", "eligibility", "process", "why", "areas", "doctors", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
