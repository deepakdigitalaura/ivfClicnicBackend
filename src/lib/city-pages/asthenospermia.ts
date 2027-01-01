/* =====================================================================
 * Asthenospermia (low sperm motility) city pages.
 * Listed as "NA" on the cost sheet - a diagnosis, not a priced
 * procedure - so on the client's instruction these pages carry no cost
 * section. Deliberately written to stay distinct from the oligospermia
 * pages: count and motility are different findings with different causes.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function asthenoAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "asthenospermia-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Low Sperm Motility Treatment",

    keywordTargets: [
      { term: "low sperm motility treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "asthenospermia treatment ahmedabad", volume: 0 },
      { term: "sperm motility badhane ka upay", volume: 0, note: "High-intent informational phrase." },
      { term: "semen analysis test in ahmedabad", volume: 0 },
    ],

    meta: {
      title: "Low Sperm Motility Treatment in Ahmedabad | Asthenospermia",
      description:
        "Asthenospermia treatment in Ahmedabad. Motility assessed properly, causes investigated, and the right route chosen - at Paldi, Sindhu Bhavan Road and Nikol.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Low Sperm Motility (Asthenospermia) Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Counting sperm is easy. Judging whether they can swim well enough to reach an egg is the part that decides treatment - and it depends heavily on how the sample was handled.",
      badges: ["Motility assessed in house", "Causes investigated", "Washed count matters most", "Paldi · SBR · Nikol"],
    },

    introHeading: "Asthenospermia Treatment in Ahmedabad - Movement, Not Numbers",
    intro: [
      "Asthenospermia means reduced sperm motility: the sperm are present but too few of them move well enough, or progressively enough, to reach and fertilise an egg. It frequently occurs alongside a low count, but it can exist on its own, and when it does the count on the report can look perfectly reassuring while the sample is in fact poorly functional.",
      "How the sample was handled matters more here than for any other parameter. Motility falls with time, with cold, and with exposure to anything the sperm should not meet. A sample produced at home and carried across the city in winter will read worse than the same sample produced in the clinic's collection room, and men are routinely told their motility is poor on the strength of a badly handled specimen. We repeat the analysis with the sample produced on site. We cover this in more depth here: [Asthenospermia: Understanding the condition and Exploring Assisted Reproductive Technologies (ART) options](/blogs/asthenospermia-understanding-the-condition-and-exploring-assisted-reproductive-technologies-art-options).",
      "If reduced motility is confirmed, the causes overlap with but are not identical to those of a low count: [varicocele](/treatments/varicocele), genital infection and leucocytospermia, antisperm antibodies, prolonged abstinence, oxidative stress, smoking, heat exposure, and in a minority a structural defect of the sperm tail. The practical number for treatment planning is not the raw motility but the total motile count after washing - which is what [IUI](/treatments/iui), and the decision between IUI and [ICSI](/treatments/icsi), actually depends on. See our [Low Sperm Motility Treatment](/treatments/asthenospermia) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Semen Analysis and Andrology Across Ahmedabad",
      blurb: "Sample production and analysis at Paldi, Sindhu Bhavan Road or Nikol - on site, so motility is assessed on a fresh specimen.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why the Laboratory Matters for Motility",
      cards: [
        { title: "Fresh samples, assessed on site", body: "Motility deteriorates with delay and temperature change. Producing the sample at the centre removes the commonest reason for a falsely poor result." },
        { title: "We report the washed motile count", body: "The number that decides between IUI and ICSI is what survives preparation, not what the raw report says. We give you both." },
        { title: "Infection is looked for", body: "Leucocytospermia - white cells in the semen - impairs motility and is treatable. It is easy to find if anyone bothers to look." },
        { title: "Antisperm antibodies considered", body: "Sperm clumping or a history of vasectomy reversal, trauma or infection raises this possibility, which changes the treatment route." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Male Infertility Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "The andrology laboratory and your consultant interpret the sample together, because what the preparation yields matters more than the headline figure.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Low Sperm Motility Treatment"),

    eligibility: {
      heading: "What Causes Reduced Motility",
      intro: "These are the causes worth excluding before accepting poor motility as unexplained:",
      items: [
        "A badly handled or delayed sample - the first thing to rule out",
        "Varicocele, which raises scrotal temperature",
        "Genital tract infection or leucocytospermia",
        "Antisperm antibodies, often after trauma, infection or vasectomy reversal",
        "Very long abstinence, which increases the dead and immotile fraction",
        "Oxidative stress, smoking and heavy alcohol use",
        "Occupational heat exposure",
        "Structural defects of the sperm tail, including primary ciliary dyskinesia",
      ],
    },

    process: {
      heading: "The Low Sperm Motility Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "The order is: confirm it properly, find the cause, then choose the route on the washed count.",
      steps: [
        { title: "Repeat on site", body: "A fresh sample produced at the centre, with a two to five day abstinence, assessed immediately." },
        { title: "Look for infection and antibodies", body: "White cell count, semen culture where indicated, and antisperm antibody testing where the history or clumping suggests it." },
        { title: "Examine for varicocele", body: "Clinical examination with scrotal ultrasound where a varicocele is suspected." },
        { title: "Treat the cause", body: "Antibiotics for proven infection, varicocele treatment where indicated, antioxidants where oxidative stress is likely, plus heat and lifestyle changes." },
        { title: "Choose on the washed count", body: "If the prepared sample clears the threshold, IUI is reasonable. If it does not, [IVF](/treatments/ivf) with ICSI is the honest recommendation." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Where reduced motility leads, depending on what the prepared sample yields.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "asthenospermia"),
    },

    faqHeading: "Low Sperm Motility in Ahmedabad - Common Questions",
    faqs: [
      { q: "Can sperm motility be improved?", a: "Where there is a treatable cause, yes. Clearing a genital infection, treating a varicocele, reducing heat exposure, stopping smoking and addressing oxidative stress with antioxidants all help in the right men. Shortening a very long abstinence period can improve motility on its own. Where no cause is found, improvement is less reliable." },
      { q: "My count is normal but motility is low. Is that serious?", a: "It can be more limiting than a modestly low count, because sperm that cannot swim progressively will not reach the egg however many of them there are. The number that matters for planning is the total motile count after washing - that is what we measure and what decides between IUI and ICSI." },
      { q: "Could my sample have been handled badly?", a: "It is the first thing we consider. Motility falls with delay, with cold and with contamination from containers or lubricants. A sample produced at home and brought in can read significantly worse than the same man's sample produced on site. We repeat it properly before accepting the result." },
      { q: "How long before treatment shows an effect?", a: "Sperm take around seventy-four days to develop, so a fair reassessment is three to four months after treating the cause. Infection treatment can show an effect sooner, but a full retest before three months usually tells you little." },
      { q: "Will IUI work with low motility?", a: "It depends entirely on the washed motile count. Washing concentrates the motile fraction and removes the rest, and if what remains clears the laboratory's threshold, IUI is a reasonable attempt. If it falls short, IUI tends to produce repeated disappointment and ICSI is the straightforward answer." },
      { q: "What are antisperm antibodies?", a: "They are antibodies against a man's own sperm, which can follow trauma, infection, surgery or vasectomy reversal. They make sperm clump together and impair movement. Where they are found in significant amounts, ICSI usually bypasses the problem effectively." },
    ],

    cta: {
      heading: "Have the motility re-tested properly",
      subtitle: "A fresh sample produced on site, with the washed motile count reported - that is the number that matters.",
    },

    layout: {
      hero: "split", why: "cards", areas: "grouped", centres: "mapCards", doctors: "grid",
      eligibility: "split", process: "stepper", cost: "table", siblings: "cards",
      order: ["intro", "eligibility", "why", "process", "centres", "doctors", "areas", "siblings", "proof", "calculators", "blogs", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function asthenoMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "asthenospermia-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Low Sperm Motility Treatment",

    keywordTargets: [
      { term: "low sperm motility treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "asthenospermia treatment mumbai", volume: 0 },
      { term: "semen analysis in mumbai", volume: 0 },
      { term: "sperm motility test navi mumbai", volume: 0 },
    ],

    meta: {
      title: "Low Sperm Motility Treatment in Mumbai | Asthenospermia",
      description:
        "Asthenospermia treatment in Mumbai. Samples produced and assessed on site at five centres, with the washed motile count reported - the number that decides treatment.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Asthenospermia and Low Motility Treatment in",
      h1Em: "Mumbai",
      lead:
        "In a city where a sample can spend an hour in traffic before it reaches a laboratory, a poor motility report is sometimes a transport problem rather than a medical one.",
      badges: ["Produced on site, not in transit", "Washed motile count reported", "Infection screened", "5 centres across MMR"],
    },

    introHeading: "Low Sperm Motility in Mumbai - Start by Checking the Sample",
    intro: [
      "Motility is the most fragile thing a semen report measures. It falls with time, with temperature change, and with contact with anything the sperm should not meet. In **Mumbai** that matters practically: a sample produced at home in Borivali and brought to a laboratory an hour away will read worse than the same man's sample produced in a collection room on site. We see poor motility reports from exactly this cause regularly.",
      "So the first step is a properly produced sample, at the centre, assessed immediately. If reduced motility is confirmed on that, the investigation looks for genital infection and leucocytospermia, varicocele, antisperm antibodies, very long abstinence, oxidative stress, heat exposure and smoking - and, rarely, a structural defect of the sperm tail that no treatment will change. If you want to read further: [Asthenospermia: Understanding the condition and Exploring Assisted Reproductive Technologies (ART) options](/blogs/asthenospermia-understanding-the-condition-and-exploring-assisted-reproductive-technologies-art-options).",
      "What decides treatment is not the percentage on the report but the total motile count after preparation. Washing concentrates the motile fraction and discards the rest; if what remains clears the laboratory threshold, [IUI](/treatments/iui) is worth attempting. If it does not, repeated IUI cycles are an expensive way to arrive at the same conclusion, and [ICSI](/treatments/icsi) is the honest recommendation. All five centres run the assessment; the embryology work is at [Ghatkopar](/locations/mumbai/ghatkopar). We explain it in full on our [Low Sperm Motility Treatment](/treatments/asthenospermia) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Semen Analysis Across Mumbai and Navi Mumbai",
      blurb: "Produce the sample at the centre nearest you - Ghatkopar, Thane, Vile Parle, Borivali or Vashi - so motility is measured on a fresh specimen.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "Why Our Reports Read Differently",
      cards: [
        { title: "Collection rooms at every centre", body: "A sample assessed within minutes of production gives a true motility. One that travelled across the city does not, and the difference can change your treatment." },
        { title: "We report what survives washing", body: "The total motile count after preparation is the number that predicts whether IUI can work. We give it to you rather than only the raw percentage." },
        { title: "Infection is screened, not assumed away", body: "Leucocytospermia impairs motility and responds to treatment. It is easily found when the laboratory looks for it." },
        { title: "Honest about structural causes", body: "A small number of men have a tail defect that no treatment improves. Where that is the finding, ICSI is the answer and we will not sell you months of supplements first." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Male Infertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Your consultant reads the prepared-sample result with the andrology team, because that is what determines whether IUI is realistic.",
    doctors: doctorsFor("mumbai", "Mumbai", "Low Sperm Motility Treatment"),

    eligibility: {
      heading: "Causes of Reduced Motility We Look For",
      intro: "In this order, because the first is the most commonly missed:",
      items: [
        "Sample handling - delay, cold, or an unsuitable container",
        "Genital tract infection and leucocytospermia",
        "Varicocele",
        "Antisperm antibodies, suggested by clumping or a relevant history",
        "Abstinence periods longer than five to seven days",
        "Oxidative stress, smoking and heavy alcohol use",
        "Occupational or lifestyle heat exposure",
        "Structural defects of the sperm tail",
      ],
    },

    process: {
      heading: "The Low Sperm Motility Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "Re-test properly, investigate, treat, then decide on the prepared sample.",
      steps: [
        { title: "Fresh sample at the centre", body: "Two to five days of abstinence, produced on site, assessed within minutes." },
        { title: "Screen for infection and antibodies", body: "White cell count, culture where indicated, and antisperm antibody testing where the picture suggests it." },
        { title: "Examine and image", body: "Clinical examination for [varicocele](/treatments/varicocele), with scrotal ultrasound to confirm." },
        { title: "Treat what is treatable", body: "Antibiotics, varicocele treatment, antioxidants, abstinence adjustment and heat reduction - then retest at three to four months." },
        { title: "Decide on the washed count", body: "IUI if the prepared sample clears the threshold; [IVF](/treatments/ivf) with ICSI if it does not." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The routes available once the prepared sample has been measured.",
      items: siblingsFor("mumbai", "Mumbai", "asthenospermia"),
    },

    faqHeading: "Low Sperm Motility in Mumbai - Questions We Are Asked",
    faqs: [
      { q: "My report says 20 per cent motility. What does that mean?", a: "On its own, less than you would think. What matters is progressive motility, the total count alongside it, and above all the total motile count after washing. Those together decide whether IUI is realistic or whether ICSI is the sensible route. We would repeat the sample on site before interpreting any of it." },
      { q: "Does it matter where I produce the sample?", a: "Considerably. Motility falls with delay and with temperature change, and a sample that spent an hour in Mumbai traffic can read markedly worse than the same sample produced at the centre. All five of our centres have collection facilities for exactly this reason." },
      { q: "Can motility be improved with treatment?", a: "Where there is a cause, often. Treating a genital infection, addressing a varicocele, reducing heat exposure, stopping smoking, correcting a very long abstinence period and using antioxidants where oxidative stress is likely all help in the right men. Reassessment is at three to four months, because sperm take that long to develop." },
      { q: "Should we try IUI first?", a: "Only if the washed motile count supports it. IUI with a prepared sample below the working threshold rarely succeeds, and three such cycles cost money and months. We measure the prepared sample and tell you which side of the line you are on." },
      { q: "What if the motility is zero?", a: "Complete immotility needs a viability test, because immotile does not always mean dead. Where live but immotile sperm are present - as in some structural tail defects - ICSI can still work, with the embryologist selecting viable sperm for injection." },
      { q: "Will antioxidant supplements help?", a: "There is reasonable evidence in men with oxidative stress, and we may recommend them as an adjunct. They are not a substitute for treating an infection or a varicocele, and taking them for a year while your partner's reserve declines is the mistake we try to prevent." },
    ],

    cta: {
      heading: "Have your sample re-tested on site",
      subtitle: "At whichever Mumbai centre is nearest. The washed motile count is the number to ask for.",
    },

    layout: {
      hero: "gradient", why: "band", areas: "chips", centres: "feature", doctors: "rows",
      eligibility: "checklist", process: "cards", cost: "table", siblings: "list",
      order: ["intro", "why", "centres", "eligibility", "process", "areas", "doctors", "siblings", "blogs", "calculators", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function asthenoSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "asthenospermia-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Low Sperm Motility Treatment",

    keywordTargets: [
      { term: "low sperm motility treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "asthenospermia treatment surat", volume: 0 },
      { term: "semen analysis test in surat", volume: 0 },
      { term: "male fertility test surat", volume: 0 },
    ],

    meta: {
      title: "Low Sperm Motility Treatment in Surat | Asthenospermia",
      description:
        "Asthenospermia treatment at our Surat centre. Fresh on-site semen analysis at Lal Darwaja, with infection, varicocele and heat exposure investigated.",
    },

    hero: {
      eyebrow: "Low Sperm Motility Treatment at Lal Darwaja",
      h1: "Low Sperm Motility Treatment in",
      h1Em: "Surat",
      lead:
        "Motility is the first thing a sample loses on the way to a laboratory. Before anything is treated, the test should be repeated with the sample produced on site.",
      badges: ["On-site collection", "Infection screened", "Heat exposure assessed", "Lal Darwaja centre"],
    },

    introHeading: "Asthenospermia Treatment at Our Surat Centre",
    intro: [
      "Reduced motility means the sperm are there but not moving well enough to get where they need to go. It is the parameter most easily damaged by how a sample is collected and carried, which is why a report from a sample produced at home and brought in later should always be treated with caution - and why we repeat it with the sample produced at Lal Darwaja and examined within minutes.",
      "Where poor motility is genuine, the causes are specific and several are treatable. Genital infection with white cells in the semen impairs movement and responds to treatment. A varicocele raises scrotal temperature and affects motility as much as count. Antisperm antibodies make sperm clump. A very long abstinence period increases the dead and immotile fraction, and shortening it alone can improve the report. Sustained occupational heat - common in **Surat**'s industrial and textile workforce - contributes too. Related reading: [Asthenospermia: Understanding the condition and Exploring Assisted Reproductive Technologies (ART) options](/blogs/asthenospermia-understanding-the-condition-and-exploring-assisted-reproductive-technologies-art-options).",
      "The figure that actually governs treatment is the total motile count after washing. If the prepared sample clears the laboratory threshold, [IUI](/treatments/iui) is a reasonable first attempt. If it does not, repeated IUI is a slow and expensive way to reach the same conclusion, and [IVF](/treatments/ivf) with [ICSI](/treatments/icsi) is what we would recommend. Both routes run at Lal Darwaja. Full detail sits on our [Low Sperm Motility Treatment](/treatments/asthenospermia) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Sample production, andrology analysis and any treatment cycle all at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "What We Check in Surat",
      cards: [
        { title: "The sample is produced here", body: "Motility measured on a fresh specimen is the only motility worth acting on. A delayed sample under-reports it, sometimes badly." },
        { title: "Heat exposure is part of the history", body: "Long shifts in hot industrial settings affect motility, and reducing exposure is one of the few changes that genuinely works." },
        { title: "Infection is screened for", body: "White cells in semen are common, impair motility and are treatable. Finding them requires only that someone looks." },
        { title: "We report the washed count", body: "That number, not the raw percentage, decides between IUI and ICSI - and you should be told it before choosing." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Male Infertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja consultants and andrology laboratory interpret the prepared sample together before recommending a route.",
    doctors: doctorsFor("surat", "Surat", "Low Sperm Motility Treatment"),

    eligibility: {
      heading: "What We Investigate",
      intro: "Before accepting poor motility as unexplained, these are excluded:",
      items: [
        "A delayed or poorly handled sample",
        "Genital infection and leucocytospermia",
        "Varicocele",
        "Antisperm antibodies",
        "Abstinence longer than five to seven days",
        "Occupational heat exposure and long shifts",
        "Smoking, alcohol and oxidative stress",
      ],
    },

    process: {
      heading: "The Low Sperm Motility Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "Re-test on site, investigate, treat the cause, reassess at three to four months.",
      steps: [
        { title: "Fresh on-site analysis", body: "Two to five days of abstinence, produced at Lal Darwaja, examined immediately." },
        { title: "Screen for infection", body: "White cell count and culture where indicated, with antisperm antibody testing where clumping or history suggests it." },
        { title: "Examine for varicocele", body: "Clinical examination with scrotal ultrasound confirmation." },
        { title: "Treat and adjust", body: "Antibiotics, [varicocele](/treatments/varicocele) treatment, antioxidants, shorter abstinence and reduced heat exposure." },
        { title: "Reassess and choose", body: "Retest at three to four months; IUI if the washed count clears the threshold, otherwise IVF with ICSI." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The routes that follow once the prepared sample is known.",
      items: siblingsFor("surat", "Surat", "asthenospermia"),
    },

    faqHeading: "Low Sperm Motility in Surat - Common Questions",
    faqs: [
      { q: "Can poor motility be treated?", a: "Where there is a cause, frequently. Treating a genital infection, addressing a varicocele, shortening a very long abstinence period, reducing heat exposure and stopping smoking all improve motility in the right men. Antioxidants help where oxidative stress is a factor. Where a structural tail defect is the cause, no treatment improves it and ICSI is the route." },
      { q: "Does working in a hot environment affect motility?", a: "Yes, sustained scrotal heat affects both motility and count, and the effect improves when exposure falls. In Surat this comes up often given the industrial and textile workforce. It is rarely the sole cause, so we look for infection and varicocele too, but it is worth acting on because you can." },
      { q: "Why repeat the test?", a: "Because motility is the parameter most affected by how the sample was produced and transported. A specimen that travelled for an hour, or got cold, under-reports motility. We repeat it with the sample produced at the centre so that the number we treat is real." },
      { q: "What is the washed motile count?", a: "It is the number of progressively motile sperm recovered after the sample is prepared in the laboratory. It predicts whether IUI can work far better than the raw percentage does, and it is the figure we use when recommending between IUI and ICSI. Ask for it." },
      { q: "Should we go to Ahmedabad for better testing?", a: "No. The analysis, the infection screening, the varicocele assessment and the treatment all run at Lal Darwaja to the institute's protocols. What matters for motility is that the sample is fresh - which argues for testing locally, not travelling." },
      { q: "How long should we wait before IVF?", a: "If a treatable cause is found, three to four months to treat it and reassess is reasonable. If none is found and the washed count is low, waiting rarely helps and your partner's age becomes the deciding factor. We will be direct about which situation you are in." },
    ],

    cta: {
      heading: "Re-test your sample at Lal Darwaja",
      subtitle: "Produced on site and assessed fresh - with the washed motile count reported to you.",
    },

    layout: {
      hero: "centred", why: "splitList", areas: "grouped", centres: "rows", doctors: "tiles",
      eligibility: "split", process: "timeline", cost: "table", siblings: "cards",
      order: ["intro", "eligibility", "centres", "process", "why", "doctors", "areas", "siblings", "calculators", "blogs", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
