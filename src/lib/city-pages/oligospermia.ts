/* =====================================================================
 * Oligospermia (low sperm count) city pages.
 * Cost sheet lists this as "NA" - a diagnosis, not a priced procedure -
 * and on the client's instruction (19 Dec 2026) these pages carry no
 * cost section. Treatment prices live on the treatment pages themselves.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function oligoAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "oligospermia-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Low Sperm Count Treatment",

    keywordTargets: [
      { term: "low sperm count treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "oligospermia treatment ahmedabad", volume: 0 },
      { term: "sperm count badhane ka ilaj ahmedabad", volume: 0, note: "Hindi-transliterated intent is common for this term." },
      { term: "male infertility doctor in ahmedabad", volume: 0 },
    ],

    meta: {
      title: "Low Sperm Count Treatment in Ahmedabad | Oligospermia",
      description:
        "Oligospermia treatment in Ahmedabad. Causes investigated properly - hormonal, varicocele, infection, lifestyle - at Paldi, Sindhu Bhavan Road and Nikol.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Low Sperm Count (Oligospermia) Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "A low count has a cause often enough to be worth looking for. Treating the cause can improve the sample itself - which helps every future attempt, not just the next cycle.",
      badges: ["Cause investigated first", "Hormone and scrotal assessment", "Lifestyle factors addressed", "Paldi · SBR · Nikol"],
    },

    introHeading: "Oligospermia Treatment in Ahmedabad - Finding the Cause First",
    intro: [
      "Oligospermia means fewer sperm in the ejaculate than the reference range allows. It is graded: mild, moderate and severe, with severe meaning very few sperm indeed. The grade matters because it changes what is realistic - a mildly low count with good motility may still achieve a natural pregnancy or respond to IUI, while a severe count usually points towards IVF with ICSI.",
      "What should not happen is a count being treated as a verdict without anybody asking why it is low. A varicocele, an untreated genital infection, a hormonal problem, undescended testes in childhood, certain medications, anabolic steroid use, heat exposure at work, obesity, smoking or heavy alcohol all produce low counts, and several of them are correctable. In those men, treating the cause improves the sample - which improves every option afterwards. We cover this in more depth here: [When to consider sperm DNA fragmentation testing in low sperm count cases?](/blogs/when-to-consider-sperm-dna-fragmentation-testing-in-low-sperm-count-cases).",
      "At our **Ahmedabad** centres the work-up is a repeat semen analysis done properly, a clinical examination including testicular volume and a check for [varicocele](/treatments/varicocele), hormone profile where indicated, and scrotal ultrasound. Only then do we discuss treatment - and the recommendation depends as much on your partner's age and [ovarian reserve](/treatments/ovarian-reserve) as on the count itself. See our [Low Sperm Count Treatment](/treatments/oligospermia) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Male Fertility Consultations Across Ahmedabad",
      blurb: "Andrology assessment at Paldi, Sindhu Bhavan Road or Nikol, with laboratory work at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "How We Approach a Low Count",
      cards: [
        { title: "The sample is repeated before anything", body: "Counts vary considerably between samples. A single low result, particularly after illness or an unusual abstinence period, is not a diagnosis." },
        { title: "We look for a correctable cause", body: "Varicocele, infection, hormonal deficiency and medication effects are all worth finding. Correcting one of them improves the sample for every future attempt." },
        { title: "Lifestyle advice that is specific", body: "Heat exposure at work, smoking, alcohol, weight and certain supplements have measurable effects. Vague advice to be healthier does not help anybody." },
        { title: "Treatment matched to the couple", body: "The same count means different things at 28 and at 38. Your partner's age and ovarian reserve are part of the decision, not an afterthought." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Male Infertility and Andrology Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "Both partners are assessed together, because the treatment decision depends on the whole couple rather than on one report.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Low Sperm Count Treatment"),

    eligibility: {
      heading: "Causes We Look For",
      intro: "A low count is a finding, not a diagnosis. These are the causes worth excluding:",
      items: [
        "Varicocele - dilated scrotal veins, the commonest correctable cause",
        "Hormonal deficiency, including low testosterone with low gonadotropins",
        "Genital tract infection, past or present",
        "Anabolic steroid or testosterone supplement use, which suppresses production",
        "Medications including certain antibiotics, antidepressants and chemotherapy agents",
        "Occupational heat exposure and prolonged sitting",
        "Obesity, smoking, heavy alcohol intake and poorly controlled diabetes",
        "Undescended testes in childhood, or previous testicular surgery or trauma",
      ],
    },

    process: {
      heading: "The Low Sperm Count Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Confirm the finding, look for a cause, treat what is treatable, then choose the route.",
      steps: [
        { title: "Repeat the semen analysis", body: "With correct abstinence and complete collection, because counts fluctuate and one result is not enough." },
        { title: "Examination", body: "Testicular volume, the vas deferens and epididymis, and a careful check for varicocele." },
        { title: "Hormones and imaging", body: "FSH, LH, testosterone and prolactin where indicated, with scrotal ultrasound to confirm a varicocele or other abnormality." },
        { title: "Treat the cause", body: "Varicocele treatment, antibiotics for infection, hormone treatment for a pituitary cause, and specific lifestyle change where it applies." },
        { title: "Choose the fertility route", body: "Timed intercourse, IUI, or IVF with [ICSI](/treatments/icsi) - decided by the post-treatment sample and by your partner's age and reserve." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Where a low count leads, depending on how low it is and what is behind it.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "oligospermia"),
    },

    faqHeading: "Low Sperm Count in Ahmedabad - Common Questions",
    faqs: [
      { q: "Can a low sperm count be improved?", a: "Often, yes - if there is a correctable cause. Treating a varicocele, clearing an infection, correcting a hormonal deficiency, stopping anabolic steroids, losing weight, giving up smoking and reducing heat exposure all have measurable effects. Where no cause is found, improvement is less predictable, and we would say so rather than prescribe supplements indefinitely." },
      { q: "How long before a treated sample improves?", a: "Sperm production takes about seventy-four days, so no change should be expected before three months and a fair reassessment is usually at three to four months. That delay matters: if your partner is in her late thirties, spending a year on sequential attempts to improve the count may cost more than it gains." },
      { q: "Will I need IVF?", a: "Not necessarily. A mildly low count with good motility may still allow natural conception, or respond well to [IUI](/treatments/iui). A severe count generally points to [IVF](/treatments/ivf) with ICSI, where a single sperm is injected into each egg. The decision also depends on your partner's age and ovarian reserve, not on the count alone." },
      { q: "Do supplements help?", a: "Antioxidant supplements have some evidence behind them, particularly where oxidative stress is a factor, and we may suggest them. They are an adjunct, not a treatment - taking them for a year in place of investigating a varicocele or a hormonal cause is how time gets lost." },
      { q: "Is testosterone treatment a good idea?", a: "Taking testosterone suppresses the body's own signalling to the testes and makes sperm production worse, sometimes severely and occasionally for a long time. If someone has prescribed testosterone for a low count, come and talk to us. The hormonal treatments that genuinely help low counts work in a different way." },
      { q: "Does heat at work really matter?", a: "It can. Sustained scrotal heat - foundry and industrial work, long-distance driving, prolonged sitting - is associated with reduced counts, and the effect is reversible when exposure falls. It is worth mentioning your occupation at the consultation, because it is one of the few factors you can act on directly." },
    ],

    cta: {
      heading: "Get the cause of a low count investigated",
      subtitle: "Bring the semen report. The repeat test and the examination come before any treatment plan.",
    },

    layout: {
      hero: "centred", why: "cards", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "checklist", process: "stepper", cost: "table", siblings: "list",
      order: ["intro", "eligibility", "process", "why", "centres", "doctors", "areas", "siblings", "calculators", "blogs", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function oligoMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "oligospermia-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Low Sperm Count Treatment",

    keywordTargets: [
      { term: "low sperm count treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "oligospermia treatment mumbai", volume: 0 },
      { term: "sperm count specialist mumbai", volume: 0 },
      { term: "male fertility clinic thane", volume: 0 },
    ],

    meta: {
      title: "Low Sperm Count Treatment in Mumbai | Oligospermia Clinic",
      description:
        "Oligospermia treatment in Mumbai across five centres. Varicocele, hormonal and lifestyle causes investigated before any treatment is recommended.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Oligospermia and Low Sperm Count Treatment in",
      h1Em: "Mumbai",
      lead:
        "Counts vary from sample to sample, and a single low report proves very little. What matters is whether the pattern is real, what is causing it, and how much time you have.",
      badges: ["Repeat before concluding", "Varicocele checked", "5 centres across MMR", "Couple assessed together"],
    },

    introHeading: "Low Sperm Count in Mumbai - What the Report Does and Does Not Say",
    intro: [
      "Semen parameters fluctuate more than most men realise. Illness six weeks earlier, a fever, an unusual abstinence period, an incomplete collection or simply natural variation can all move a count substantially. That is why a single low result is a reason to repeat the test, not a reason to start treatment.",
      "Where a genuinely low count is confirmed, the useful question is what is behind it. Varicocele is the commonest correctable cause. Hormonal deficiency, past or present genital infection, anabolic steroid use, several prescription medicines, obesity, smoking, heavy drinking and occupational heat exposure all contribute. In **Mumbai** we see the lifestyle contributors frequently, and they are among the few things a man can act on directly. If you want to read further: [Is ICSI better for men with low sperm count?](/blogs/is-icsi-better-for-men-with-low-sperm-count).",
      "The assessment runs at any of our five centres - [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi) - and includes a properly repeated analysis, clinical examination with a check for [varicocele](/treatments/varicocele), hormone profile where indicated and scrotal ultrasound. The route that follows depends on the count after treatment and, just as importantly, on your partner's age and [ovarian reserve](/treatments/ovarian-reserve). We explain it in full on our [Low Sperm Count Treatment](/treatments/oligospermia) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Male Fertility Consultations Across Mumbai and Navi Mumbai",
      blurb: "Assessment at whichever centre is convenient; andrology laboratory work and any IVF cycle at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "What We Do Differently",
      cards: [
        { title: "One report is not a diagnosis", body: "We repeat the analysis with proper conditions before anyone is labelled. Treating a count that was never truly low wastes months." },
        { title: "Varicocele is actively looked for", body: "It is the most common correctable cause of a low count and is found by examination and confirmed on ultrasound - not by assumption." },
        { title: "We ask about the whole picture", body: "Occupation, medication, supplements, gym use, smoking and drinking. Several of the commonest causes never appear on a blood test." },
        { title: "The clock is part of the decision", body: "Spending a year improving a count is reasonable at 29 and often unwise at 39. We put your partner's reserve into the conversation from the start." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Oligospermia and Male Infertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Both partners are seen and the plan is made jointly, because the right route depends on the couple rather than on one number.",
    doctors: doctorsFor("mumbai", "Mumbai", "Low Sperm Count Treatment"),

    eligibility: {
      heading: "Causes Worth Excluding",
      intro: "Before accepting a low count as unexplained, these should all have been considered:",
      items: [
        "Varicocele on examination or scrotal ultrasound",
        "Hormonal deficiency - low testosterone with low LH and FSH",
        "Current or previous genital tract infection",
        "Testosterone or anabolic steroid use, including gym supplements",
        "Prescription medicines known to suppress sperm production",
        "Obesity, poorly controlled diabetes, smoking and heavy alcohol use",
        "Occupational heat exposure or very long periods of sitting",
        "Previous testicular surgery, trauma or undescended testes",
      ],
    },

    process: {
      heading: "The Low Sperm Count Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Confirm, investigate, treat the cause, then decide the fertility route.",
      steps: [
        { title: "Repeat analysis", body: "Proper abstinence and complete collection, processed in our own andrology laboratory." },
        { title: "Clinical examination", body: "Testicular volume, vas deferens, epididymis and a careful varicocele assessment." },
        { title: "Blood tests and ultrasound", body: "FSH, LH, testosterone and prolactin where indicated; scrotal ultrasound to confirm clinical findings." },
        { title: "Treat what can be treated", body: "Varicocele, infection, hormonal deficiency, medication review and specific lifestyle change - then reassess after about three months." },
        { title: "Decide the route together", body: "Natural conception, IUI or IVF with ICSI, based on the reassessed sample and on your partner's age and reserve." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The options a low count usually leads to, depending on its severity.",
      items: siblingsFor("mumbai", "Mumbai", "oligospermia"),
    },

    faqHeading: "Low Sperm Count in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "My count was low once. Should I worry?", a: "Not yet. Counts vary between samples, and illness, fever, abstinence length and an incomplete collection all affect the result. We repeat the test under proper conditions before drawing any conclusion. If the second test is normal, the first was probably a blip." },
      { q: "Can we conceive naturally with a low count?", a: "It depends on how low, and on motility and morphology alongside it. Mild oligospermia with good motility is compatible with natural conception, particularly if your partner is young with good ovarian reserve. Moderate and severe counts make it progressively less likely, and that is when IUI or IVF with ICSI enters the discussion." },
      { q: "Should I have varicocele surgery?", a: "If a clinically significant varicocele is present and the count is low, treating it improves the sample in a reasonable proportion of men. Whether it is the right move depends on its size, your count, your partner's age and how much time you have. We will go through the trade-off rather than recommend it automatically." },
      { q: "I take protein and testosterone at the gym. Does that matter?", a: "Testosterone and anabolic steroids matter a great deal - they suppress the signals that drive sperm production, and counts can fall to zero. Recovery after stopping takes months and is not always complete. Please tell us if you are taking anything, including things bought without a prescription. We are not there to judge, and it changes the plan." },
      { q: "How long should we try before moving to treatment?", a: "That depends more on your partner's age than on your count. Under 30 with mild oligospermia, a few months of treating the cause and trying naturally is reasonable. Over 35, we would move faster, because her reserve is the part of the equation that cannot be improved." },
      { q: "Which centre should I attend?", a: "Whichever is nearest - Ghatkopar, Thane, Vile Parle, Borivali or Vashi all run the male assessment. Andrology laboratory processing and any IVF cycle take place at Ghatkopar." },
    ],

    cta: {
      heading: "Have the low count properly investigated",
      subtitle: "A repeat test, an examination and the right blood tests - before any treatment is recommended.",
    },

    layout: {
      hero: "split", why: "band", areas: "grouped", centres: "rows", doctors: "grid",
      eligibility: "split", process: "timeline", cost: "table", siblings: "cards",
      order: ["intro", "why", "eligibility", "centres", "process", "doctors", "areas", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function oligoSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "oligospermia-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Low Sperm Count Treatment",

    keywordTargets: [
      { term: "low sperm count treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "oligospermia treatment surat", volume: 0 },
      { term: "male infertility specialist in surat", volume: 0 },
      { term: "sperm count test surat", volume: 0 },
    ],

    meta: {
      title: "Low Sperm Count Treatment in Surat | Oligospermia | Bavishi",
      description:
        "Oligospermia treatment at our Surat centre. Varicocele, hormonal, infective and occupational causes investigated at Lal Darwaja before treatment.",
    },

    hero: {
      eyebrow: "Low Sperm Count Treatment at Lal Darwaja",
      h1: "Low Sperm Count (Oligospermia) Treatment in",
      h1Em: "Surat",
      lead:
        "In a city built on industry, heat exposure and long shifts are genuine contributors to a low count - and they are among the few causes a man can act on himself.",
      badges: ["Cause looked for first", "Occupational factors assessed", "Lal Darwaja centre", "Both partners seen"],
    },

    introHeading: "Oligospermia Treatment at Our Surat Centre",
    intro: [
      "Most men come to us with a single report and a number they have already looked up. The first thing worth knowing is that one sample tells you less than it appears to. Counts move with illness, fever, abstinence period and collection quality, and a repeat test under proper conditions is the minimum before anyone is treated.",
      "If a low count is confirmed, the useful work is finding out why. Varicocele is the commonest correctable cause and is found by examination. Hormonal deficiency, past genital infection, anabolic steroid use, several prescription medicines, obesity, smoking and alcohol all contribute. So does sustained heat - and in **Surat**, where a large part of the workforce is in textiles, diamond processing and industrial settings with long shifts and high ambient temperatures, this comes up more than it does elsewhere. Related reading: [Understanding male fertility: Azoospermia vs Oligospermia](/blogs/understanding-male-fertility-azoospermia-vs-oligospermia).",
      "The whole assessment runs at Lal Darwaja: a properly repeated analysis in our own andrology laboratory, clinical examination with a [varicocele](/treatments/varicocele) check, hormone profile where indicated and scrotal ultrasound. What follows depends on the reassessed sample and on your partner's age and [ovarian reserve](/treatments/ovarian-reserve), which we assess at the same time rather than separately. Full detail sits on our [Low Sperm Count Treatment](/treatments/oligospermia) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Male assessment, andrology laboratory work and any treatment cycle all at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "Our Approach in Surat",
      cards: [
        { title: "Occupation is part of the history", body: "Heat exposure, long shifts and prolonged sitting affect sperm production and are reversible. We ask, because the answer is often actionable." },
        { title: "Varicocele is examined for, every time", body: "It is the commonest correctable cause of a low count, found clinically and confirmed on ultrasound." },
        { title: "No treatment on a single report", body: "The test is repeated under proper conditions before any plan is made. Counts vary far more than most men are told." },
        { title: "Your partner is assessed in parallel", body: "A low count means something different depending on her age and reserve. Running both assessments together avoids losing months." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Male Infertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja team runs the male and female assessments together, with institute andrology support for complex cases.",
    doctors: doctorsFor("surat", "Surat", "Low Sperm Count Treatment"),

    eligibility: {
      heading: "What We Investigate",
      intro: "A confirmed low count deserves these to be excluded before it is called unexplained:",
      items: [
        "Varicocele on examination and ultrasound",
        "Hormonal deficiency on FSH, LH, testosterone and prolactin",
        "Current or past genital tract infection",
        "Anabolic steroid or testosterone use",
        "Occupational heat exposure and long shifts",
        "Obesity, diabetes, smoking and heavy alcohol intake",
        "Previous testicular surgery, trauma or undescended testes",
      ],
    },

    process: {
      heading: "The Low Sperm Count Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Four to five months end to end if the cause is treated and the sample reassessed - which is why we do not wait to start.",
      steps: [
        { title: "Repeat the test", body: "Correct abstinence, complete collection, processed in our andrology laboratory at Lal Darwaja." },
        { title: "Examine", body: "Testicular volume, vas deferens, epididymis and varicocele assessment." },
        { title: "Test and image", body: "Hormone profile where indicated, plus scrotal ultrasound to confirm clinical findings." },
        { title: "Treat the cause", body: "Varicocele treatment, antibiotics for infection, hormone treatment for a pituitary cause, and specific occupational and lifestyle changes." },
        { title: "Reassess at three to four months", body: "Sperm production takes about seventy-four days, so a fair retest is not sooner than that - and the route is decided on the new sample." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The options that follow a confirmed low count.",
      items: siblingsFor("surat", "Surat", "oligospermia"),
    },

    faqHeading: "Low Sperm Count in Surat - Common Questions",
    faqs: [
      { q: "Can a low sperm count be increased?", a: "Where there is a correctable cause, often yes. Treating a varicocele, clearing an infection, correcting a hormonal deficiency, stopping anabolic steroids, reducing heat exposure, losing weight and giving up smoking all have measurable effects. Where no cause is found, improvement is less predictable and we will tell you that honestly." },
      { q: "I work long shifts in a hot factory. Is that the reason?", a: "It may be contributing. Sustained scrotal heat is associated with reduced sperm production, and the effect improves when exposure falls. It is rarely the whole explanation, so we still look for a varicocele, infection and hormonal causes - but it is one of the few factors you can change yourself, and worth taking seriously." },
      { q: "How soon will we know if treatment worked?", a: "Sperm production takes around seventy-four days, so a fair reassessment is three to four months after treating the cause. Testing earlier usually just produces an inconclusive result and more anxiety." },
      { q: "Do we need to go to Ahmedabad?", a: "No. The repeat analysis, examination, hormone tests and ultrasound all run at Lal Darwaja, and so does any treatment cycle that follows. Travelling adds cost and delay to an assessment that is entirely available here." },
      { q: "Will we need IVF?", a: "Not necessarily. Mild oligospermia with good motility may allow natural conception or respond to IUI. Severe oligospermia usually points to IVF with [ICSI](/treatments/icsi). Your partner's age and ovarian reserve weigh as heavily on that decision as the count does." },
      { q: "Are ayurvedic or herbal treatments worth trying?", a: "There is no reliable evidence that they raise sperm counts, and the real cost is the months spent. If there is a treatable cause we would rather treat it directly. Antioxidant supplements have some evidence in specific situations and we will say where they may help." },
    ],

    cta: {
      heading: "Get your report reviewed at Lal Darwaja",
      subtitle: "A repeat test and an examination first - treatment follows the cause, not the number.",
    },

    layout: {
      hero: "gradient", why: "splitList", areas: "chips", centres: "mapCards", doctors: "tiles",
      eligibility: "checklist", process: "cards", cost: "table", siblings: "list",
      order: ["intro", "centres", "why", "eligibility", "process", "areas", "doctors", "siblings", "blogs", "proof", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
