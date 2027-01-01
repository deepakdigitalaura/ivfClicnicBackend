/* =====================================================================
 * Erectile dysfunction city pages. Listed "NA" on the clinic's cost
 * sheet, so on the client's instruction (19 Dec 2026) these pages carry
 * no cost section at all.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function edAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  return {
    slug: "erectile-dysfunction-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "Erectile Dysfunction Treatment",

    keywordTargets: [
      { term: "erectile dysfunction treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "ed treatment ahmedabad", volume: 0 },
      { term: "sexual dysfunction and infertility", volume: 0 },
      { term: "male sexual health clinic ahmedabad", volume: 0 },
    ],

    meta: {
      title: "Erectile Dysfunction Treatment in Ahmedabad | Bavishi",
      description:
        "Erectile dysfunction treatment in Ahmedabad. Assessed as a medical problem with real causes - cardiovascular, hormonal, medication or psychological - in private.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "Erectile Dysfunction Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Difficulty with erections is a medical problem with identifiable causes, not a character failing. It is also sometimes the first warning sign of something else, which is why it deserves a proper assessment rather than a pharmacy counter.",
      badges: ["Private consultation", "Causes investigated", "Cardiac risk checked", "Paldi · SBR · Nikol"],
    },

    introHeading: "Erectile Dysfunction Treatment in Ahmedabad - Finding the Cause",
    intro: [
      "Erectile dysfunction means persistent difficulty achieving or maintaining an erection sufficient for intercourse. Occasional difficulty is normal and happens to every man; the word applies when it is consistent over months and is interfering with your relationship or with trying to conceive. It is extremely common and almost always treatable once somebody establishes why it is happening.",
      "The causes divide broadly into physical and psychological, and in most men both are present. The physical ones matter medically: erections depend on healthy blood vessels, so ED is often the earliest sign of cardiovascular disease, appearing years before chest pain. Diabetes, high blood pressure, raised cholesterol, low testosterone, thyroid disease, smoking and a long list of prescription medicines - blood pressure drugs and antidepressants in particular - all contribute. The psychological side, from performance anxiety to the specific pressure of timed intercourse during fertility treatment, is equally real and frequently the dominant factor in younger men. Related reading: [Male infertility treatment options in Ahmedabad: What you should know](/blogs/male-infertility-treatment-options-in-ahmedabad-what-you-should-know).",
      "In a fertility setting ED has a particular significance. It can make natural conception impossible even when the semen report is perfectly normal, and the pressure of scheduled intercourse around ovulation can create or worsen it. Many couples come to us having been told they have unexplained infertility when the actual obstacle is that intercourse is not happening reliably - something nobody asked about. We ask, in private, and we treat it. Full detail sits on our [Erectile Dysfunction Treatment](/treatments/erectile-dysfunction) page. Addresses and timings for all our centres are on the [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "Private Consultations Across Ahmedabad",
      blurb: "Consultation and investigation at Paldi, Sindhu Bhavan Road or Nikol, with andrology laboratory support at Paldi.",
      areas: areasFor("ahmedabad"),
    },

    why: {
      heading: "Why a Proper Assessment Matters",
      cards: [
        { title: "It can be the first cardiac warning", body: "The penile arteries are small and narrow before the coronary ones. ED often precedes heart disease by several years, so we check blood pressure, sugar and lipids rather than only writing a prescription." },
        { title: "Medication is a common culprit", body: "Antihypertensives, antidepressants, finasteride and several other common drugs cause ED. Reviewing what you are taking is often the single most useful step." },
        { title: "Testosterone is worth measuring", body: "Low testosterone causes reduced desire alongside erectile difficulty. It is a simple morning blood test and it changes the treatment entirely." },
        { title: "Timed intercourse makes it worse", body: "Being told to have sex on specific days turns it into a performance. We recognise this pattern and work around it, including by using [IUI](/treatments/iui) with a home-collected sample." },
      ],
    },

    centres: centresFor("ahmedabad", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "Male Sexual Health and Fertility Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb: "Consultations are private and unhurried. Nothing about a sexual history is discussed in a shared space.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "Erectile Dysfunction Treatment"),

    eligibility: {
      heading: "When to Come In",
      intro: "Any of these is a good reason to have an assessment:",
      items: [
        "Difficulty with erections persisting for three months or more",
        "Erections that are adequate on some occasions but not during timed intercourse",
        "Reduced morning erections, which points towards a physical cause",
        "Reduced desire alongside erectile difficulty, suggesting low testosterone",
        "Diabetes, hypertension or raised cholesterol with new erectile difficulty",
        "A new medication started shortly before the problem began",
        "Infertility where intercourse is not happening reliably",
        "Difficulty with ejaculation as well as erection",
      ],
    },

    process: {
      heading: "The Erectile Dysfunction Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb: "History, examination, blood work and an honest discussion about what is driving it.",
      steps: [
        { title: "A private, detailed history", body: "Onset, whether morning erections persist, whether the difficulty is situational, relationship context, medications and recreational habits. The answers usually point to the cause before any test is run." },
        { title: "Examination and blood pressure", body: "General cardiovascular examination, genital examination, and blood pressure - because ED and vascular disease travel together." },
        { title: "Blood tests", body: "Fasting glucose or HbA1c, lipid profile, morning testosterone, thyroid function and prolactin where indicated." },
        { title: "Medication review", body: "Every drug you take is reviewed. Where one is the likely cause, we discuss alternatives with the doctor who prescribed it." },
        { title: "Treatment and review", body: "Treating the underlying cause, addressing the psychological component, and reviewing at six to eight weeks to see what has changed." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "Routes to conception where erectile difficulty is part of the picture.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "erectile-dysfunction"),
    },

    faqHeading: "Erectile Dysfunction in Ahmedabad - Common Questions",
    faqs: [
      { q: "Is the consultation private?", a: "Yes. It is a one-to-one consultation in a closed room, and nothing about a sexual history is discussed in a shared space or recorded anywhere others can see. You can attend alone or with your partner, whichever you prefer - many men come alone the first time and bring their partner later." },
      { q: "Does erectile dysfunction mean I am infertile?", a: "No. They are quite separate. ED is about achieving an erection; fertility is about the sperm. Your semen report can be entirely normal with significant ED - but the two combine in practice, because if intercourse is not happening, conception cannot either. That is why we assess both." },
      { q: "Could it be my medication?", a: "Very possibly. Several widely prescribed drugs cause ED - particularly beta blockers and thiazide diuretics for blood pressure, SSRI antidepressants, and finasteride. If the problem started within a few months of a new prescription, that is the first thing we look at. Never stop a prescribed drug yourself; we will discuss an alternative with your prescriber." },
      { q: "Should I be worried about my heart?", a: "It is worth checking, not worth panicking about. The arteries supplying the penis are narrower than the coronary arteries, so they show the effects of vascular disease earlier - which makes ED a genuine early marker. We check blood pressure, blood sugar and cholesterol as part of the standard assessment for exactly this reason." },
      { q: "The problem only happens during our fertility treatment. Is that real?", a: "It is extremely real and extremely common. Being instructed to have intercourse on particular days converts something spontaneous into a test, and the anxiety is self-reinforcing. We see it constantly. Managing it includes taking the pressure off the timed cycle itself - IUI with a sample collected at home on your own schedule removes the deadline entirely." },
      { q: "Can we still conceive if the ED does not fully resolve?", a: "Yes. If a sample can be produced by any means, IUI or [IVF](/treatments/ivf) can be used, and the sample can be collected at home and brought in. Where collection itself is impossible, sperm can be retrieved surgically. ED does not close the route to a pregnancy; it changes which route you take." },
    ],

    cta: {
      heading: "Talk to someone about it properly",
      subtitle: "A private consultation, the right blood tests, and an honest answer about what is causing it.",
    },

    layout: {
      hero: "split", why: "cards", areas: "chips", centres: "mapCards", doctors: "grid",
      eligibility: "checklist", process: "timeline", cost: "table", siblings: "cards",
      order: ["intro", "why", "eligibility", "centres", "process", "doctors", "areas", "siblings", "calculators", "blogs", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function edMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  return {
    slug: "erectile-dysfunction-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "Erectile Dysfunction Treatment",

    keywordTargets: [
      { term: "erectile dysfunction treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "ed specialist doctor in mumbai", volume: 0 },
      { term: "sexologist in mumbai for erectile dysfunction", volume: 0, note: "High-intent but crowded by non-medical clinics." },
      { term: "erectile dysfunction clinic thane", volume: 0 },
    ],

    meta: {
      title: "Erectile Dysfunction Treatment in Mumbai | Male Health",
      description:
        "Erectile dysfunction treatment in Mumbai across 5 centres. Medically assessed - cardiovascular, hormonal, medication and psychological causes - in confidence.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "Erectile Dysfunction Treatment Across",
      h1Em: "Mumbai",
      lead:
        "There are a great many places in this city willing to sell a man a cure without asking a single question. We would rather find out what is actually causing it - including the things that matter for more than your sex life.",
      badges: ["Medical assessment, not a sales pitch", "Confidential", "5 centres across MMR", "Partner involved if you wish"],
    },

    introHeading: "Erectile Dysfunction in Mumbai - A Medical Problem, Treated Medically",
    intro: [
      "Erectile dysfunction is persistent difficulty achieving or keeping an erection adequate for intercourse. Occasional difficulty is universal and means nothing. The term applies when it has been consistent over months, and when it is affecting your relationship or your attempts to conceive. It is common, and in most men it is treatable - but only once somebody has established the cause.",
      "That last point is where most men in this city are let down. ED is heavily marketed to, and a great deal of what is sold involves no examination, no blood test and no medication review. The problem with that is not only that it often does not work; it is that erectile difficulty is one of the earliest markers of vascular disease. The arteries supplying the penis are narrower than the coronary arteries and show atherosclerosis sooner, which means ED frequently precedes a cardiac event by several years. A man sold a remedy without a blood pressure reading has been sold a missed diagnosis. We cover this in more depth here: [How male infertility affects IVF treatment?](/blogs/how-male-infertility-affects-ivf-treatment).",
      "The causes worth looking for are specific: diabetes and insulin resistance, hypertension, dyslipidaemia, low testosterone, thyroid disease, smoking, and a long list of ordinary prescription drugs - beta blockers, thiazides, SSRIs, finasteride. Alongside those sit the psychological factors, which are not lesser causes: performance anxiety, relationship strain, and the particular pressure created by timed intercourse during fertility treatment. In most men both are operating, and treating only one is why treatment fails. See our [Erectile Dysfunction Treatment](/treatments/erectile-dysfunction) page for the full picture. Every Bavishi centre in the city is listed on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Confidential Consultations Across Mumbai",
      blurb: "Private consultation at Ghatkopar, Thane, Vile Parle, Borivali or Vashi, with andrology laboratory work at Ghatkopar.",
      areas: areasFor("mumbai"),
    },

    why: {
      heading: "What Makes Our Assessment Different",
      cards: [
        { title: "Blood pressure, sugar and lipids every time", body: "Because ED is an early vascular marker. Treating the symptom and missing the cardiovascular risk is the most consequential mistake made in this area." },
        { title: "Your medication list is reviewed", body: "Beta blockers, thiazides, SSRIs and finasteride are frequent causes. Changing a drug, in discussion with your prescriber, often resolves it." },
        { title: "Testosterone measured, not guessed", body: "A morning testosterone level, with LH, FSH and prolactin where indicated. Low testosterone needs different treatment and should not be assumed either way." },
        { title: "We ask about the fertility context", body: "Timed intercourse creates ED in men who had none. If that is the pattern, removing the deadline - often by moving to [IUI](/treatments/iui) - is part of the treatment." },
      ],
    },

    centres: centresFor("mumbai", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "Erectile Dysfunction and Male Fertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb: "Private, unhurried consultations. You may attend alone or with your partner, and nothing is discussed in a shared space.",
    doctors: doctorsFor("mumbai", "Mumbai", "Erectile Dysfunction Treatment"),

    eligibility: {
      heading: "Reasons to Have It Assessed",
      intro: "Any one of these justifies a consultation:",
      items: [
        "Persistent erectile difficulty for three months or longer",
        "Loss of morning erections, which suggests a physical cause",
        "Difficulty that appears only during timed intercourse",
        "Reduced libido alongside the erectile difficulty",
        "Diabetes, hypertension or raised cholesterol",
        "A new prescription starting shortly before the problem",
        "Infertility where intercourse is not reliably occurring",
        "Premature or absent ejaculation alongside erectile difficulty",
      ],
    },

    process: {
      heading: "The Erectile Dysfunction Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb: "History, examination, blood work, medication review - then treatment aimed at the actual cause.",
      steps: [
        { title: "Private history", body: "Onset, situational pattern, morning erections, libido, relationship context, medications, alcohol and tobacco. This alone identifies the likely cause in most men." },
        { title: "Examination and cardiovascular check", body: "Blood pressure, pulses, general and genital examination, body mass index and waist circumference." },
        { title: "Laboratory work", body: "HbA1c or fasting glucose, lipid profile, morning testosterone, thyroid function, and prolactin where libido is reduced." },
        { title: "Medication and lifestyle review", body: "Every drug reviewed; smoking, alcohol and sleep addressed, since all three have a direct and reversible effect." },
        { title: "Treatment, and review at six weeks", body: "Cause-directed treatment plus psychological support where relevant, with a review to confirm it is working rather than assuming it." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "Where ED is part of an infertility picture, these are the routes that follow.",
      items: siblingsFor("mumbai", "Mumbai", "erectile-dysfunction"),
    },

    faqHeading: "Erectile Dysfunction in Mumbai - Questions Men Ask",
    faqs: [
      { q: "Will this stay confidential?", a: "Yes. Consultations are one-to-one in a closed room and nothing about a sexual history is discussed in a shared space. You can come alone; many men do the first time and bring their partner to a later visit." },
      { q: "I have been to a clinic that gave me treatment without any tests. Was that wrong?", a: "It was incomplete. Treating ED without checking blood pressure, blood sugar, cholesterol and testosterone means the cause has not been established - and because ED is an early marker of vascular disease, it can mean a cardiac risk has been missed. We would want to do those tests even if the treatment you were given is working." },
      { q: "Does this mean I cannot father a child?", a: "No. Erectile function and sperm quality are independent. Your semen report may be entirely normal. The practical difficulty is that conception needs intercourse to actually happen - which is why ED shows up in fertility clinics. We assess both, and there are routes to a pregnancy regardless." },
      { q: "It only happens when we are trying to conceive on the right days. Why?", a: "Because an instruction to perform on a given date removes the spontaneity and introduces performance anxiety, which is self-reinforcing - each difficult occasion makes the next more likely to fail. It is one of the most common patterns we see. Part of the answer is clinical, and part is removing the deadline: with IUI the sample can be produced at home, on your own time." },
      { q: "Could my blood pressure tablets be causing it?", a: "They can, particularly beta blockers and thiazide diuretics. Several alternatives have much less effect on erectile function. Do not stop anything yourself - uncontrolled blood pressure is considerably more dangerous - but bring the list and we will raise a change with your physician." },
      { q: "Is low testosterone the usual cause?", a: "It is a cause, not the usual one, and it is over-diagnosed. Low testosterone typically reduces desire as well as erections, so if your libido is intact the cause is more likely vascular, medication-related or psychological. We measure it rather than assuming, because treating a man who does not need testosterone carries its own risks - including suppressing his sperm production, which matters a great deal here." },
    ],

    cta: {
      heading: "Get it assessed, not just medicated",
      subtitle: "A private consultation, the right blood tests, and treatment aimed at the real cause.",
    },

    layout: {
      hero: "gradient", why: "splitList", areas: "grouped", centres: "feature", doctors: "rows",
      eligibility: "split", process: "stepper", cost: "table", siblings: "list",
      order: ["intro", "eligibility", "why", "centres", "doctors", "process", "areas", "siblings", "blogs", "calculators", "proof", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}

export function edSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  return {
    slug: "erectile-dysfunction-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "Erectile Dysfunction Treatment",

    keywordTargets: [
      { term: "erectile dysfunction treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "ed doctor in surat", volume: 0 },
      { term: "male sexual problem treatment surat", volume: 0 },
      { term: "sexologist surat", volume: 0, note: "Dominated by non-medical clinics; we compete on the medical assessment." },
    ],

    meta: {
      title: "Erectile Dysfunction Treatment in Surat | Bavishi Fertility",
      description:
        "Erectile dysfunction treatment at our Surat centre. Private medical assessment covering cardiovascular, hormonal, medication and psychological causes.",
    },

    hero: {
      eyebrow: "ED Treatment at Lal Darwaja",
      h1: "Erectile Dysfunction Treatment in",
      h1Em: "Surat",
      lead:
        "Most men who come to us have already tried something bought over a counter. What they have not had is anybody measure their blood pressure, check their sugar, or read their medication list.",
      badges: ["Private consultation", "Blood pressure, sugar, lipids, testosterone", "Lal Darwaja centre", "No treatment without a cause"],
    },

    introHeading: "Erectile Dysfunction Treatment at Our Surat Centre",
    intro: [
      "Erectile dysfunction means persistent difficulty achieving or maintaining an erection sufficient for intercourse, over a period of months. Occasional difficulty is normal and universal. When it becomes consistent, it is a medical problem with a cause that can usually be found - and that is the part most men never get.",
      "There is a great deal sold for this in **Surat**, much of it by people who never take a blood pressure reading. That matters for two reasons. The first is that untargeted treatment often simply does not work. The second is more serious: the arteries supplying the penis are narrower than the coronary arteries and show vascular disease earlier, so erectile difficulty is frequently the first sign of a cardiovascular problem, appearing years before any chest symptom. Treating the symptom and missing that is the costliest error in this field. If you want to read further: [The DFI test: A crucial diagnostic tool for male infertility](/blogs/the-dfi-test-a-crucial-diagnostic-tool-for-male-infertility).",
      "So we look for the actual cause. Diabetes and insulin resistance, hypertension, cholesterol, low testosterone, thyroid disease, smoking and tobacco use, and ordinary prescription drugs - blood pressure medicines and antidepressants above all. Alongside these the psychological contributors are genuine and often dominant, especially the performance pressure of timed intercourse during fertility treatment. In most men both sides are present, and treatment that addresses only one is why it fails. We explain it in full on our [Erectile Dysfunction Treatment](/treatments/erectile-dysfunction) page. You can see each centre, with maps, on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb: "Consultation, examination, blood work, semen analysis and treatment all at Lal Darwaja.",
      areas: areasFor("surat"),
    },

    why: {
      heading: "How We Approach It in Surat",
      cards: [
        { title: "Nothing is prescribed without a cause", body: "Blood pressure, HbA1c, lipids and a morning testosterone come first. If we cannot say why it is happening, we have not finished the assessment." },
        { title: "Tobacco is addressed directly", body: "Chewing tobacco and smoking both damage the vascular supply that erections depend on. It is uncomfortable to raise and it is one of the most reversible factors." },
        { title: "The fertility context is part of it", body: "Where timed intercourse has created the problem, taking the deadline away - often by moving to [IUI](/treatments/iui) - is as much the treatment as anything prescribed." },
        { title: "Private and unhurried", body: "A closed room, as long as it takes, and nothing recorded or discussed where anyone else can see it." },
      ],
    },

    centres: centresFor("surat", f.labCentreSlug),
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Male Sexual Health Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb: "The Lal Darwaja team handles the consultation, with institute andrology support where the picture needs it.",
    doctors: doctorsFor("surat", "Surat", "Erectile Dysfunction Treatment"),

    eligibility: {
      heading: "When You Should Come In",
      intro: "Any one of these is enough:",
      items: [
        "Erectile difficulty persisting three months or more",
        "Morning erections reduced or absent",
        "Difficulty confined to timed intercourse during fertility treatment",
        "Reduced desire as well as erectile difficulty",
        "Diabetes, high blood pressure or raised cholesterol",
        "Regular tobacco use, chewed or smoked",
        "A new medication started around the time it began",
        "Intercourse not occurring reliably in a couple trying to conceive",
      ],
    },

    process: {
      heading: "The Erectile Dysfunction Treatment Process at Bavishi Fertility Institute, Surat",
      blurb: "A private history, a cardiovascular check, blood work, and treatment aimed at the cause.",
      steps: [
        { title: "Private consultation", body: "Onset, pattern, morning erections, libido, relationship context, tobacco, alcohol and medication - in a closed room, taking as long as it needs." },
        { title: "Examination", body: "Blood pressure, pulses, body mass index, waist circumference and genital examination." },
        { title: "Blood tests", body: "HbA1c or fasting glucose, lipid profile, morning testosterone, thyroid function and prolactin where desire is reduced." },
        { title: "Review of medication and tobacco", body: "Drugs that commonly cause ED identified and alternatives discussed with your prescriber; tobacco cessation addressed properly rather than mentioned in passing." },
        { title: "Treatment and reassessment", body: "Cause-directed treatment, psychological support where relevant, and a review at six to eight weeks to confirm it has worked." },
      ],
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The conception routes available where erectile difficulty is part of the picture.",
      items: siblingsFor("surat", "Surat", "erectile-dysfunction"),
    },

    faqHeading: "Erectile Dysfunction in Surat - Common Questions",
    faqs: [
      { q: "Can I come alone?", a: "Yes. Most men do for the first visit. The consultation is one-to-one in a closed room, and nothing is discussed in a shared space. If you are being seen as part of a couple's fertility assessment, we can arrange a separate private slot for this." },
      { q: "I tried medicine from a shop and it did not work. What now?", a: "That is common, and it usually means the cause was never identified. Untargeted treatment fails when the problem is low testosterone, a prescription drug, uncontrolled diabetes, or predominantly psychological. We establish which it is and treat that - and we check your cardiovascular risk, which nobody selling over a counter will have done." },
      { q: "Does chewing tobacco affect it?", a: "Yes, directly. Erections depend on healthy blood vessels and nicotine in any form damages them. It is one of the clearest reversible factors we see here, and in men who stop, erectile function often improves measurably over a few months." },
      { q: "Will it stop us having a baby?", a: "Not by itself. Sperm quality and erectile function are independent - your semen report may be entirely normal. The practical obstacle is that conception requires intercourse to happen, and where it is not happening reliably we can use IUI or [IVF](/treatments/ivf) with a sample collected at home. The route changes; the destination does not." },
      { q: "It only happens on the days we are told to try. Is that normal?", a: "Very. An instruction to perform on a particular date turns something spontaneous into a test, and each failure raises the anxiety for the next attempt. We see this constantly in couples under fertility treatment. Part of the solution is removing the deadline - with IUI the sample is produced at home, on your own schedule, which for many men resolves it entirely." },
      { q: "Should I be checked for diabetes?", a: "Yes, and it is part of our standard assessment. Diabetes is one of the leading physical causes of ED, and in a meaningful number of men the erectile difficulty is what leads to the diagnosis. We check HbA1c or fasting glucose along with blood pressure and cholesterol at the first visit." },
    ],

    cta: {
      heading: "Have it assessed properly in Surat",
      subtitle: "A private consultation, the right blood tests, and treatment aimed at the cause rather than the symptom.",
    },

    layout: {
      hero: "centred", why: "band", areas: "chips", centres: "rows", doctors: "tiles",
      eligibility: "checklist", process: "cards", cost: "table", siblings: "cards",
      order: ["intro", "centres", "why", "eligibility", "process", "doctors", "areas", "siblings", "proof", "blogs", "calculators", "faqs"],
    },
    reviewsKey: f.reviewsKey,
  };
}
