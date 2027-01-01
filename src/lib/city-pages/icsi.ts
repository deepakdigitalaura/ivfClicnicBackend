/* =====================================================================
 * ICSI city pages - Ahmedabad, Mumbai, Surat.
 * ---------------------------------------------------------------------
 * The cost sheet (18 Dec 2026) lists ICSI at 30,000, "Included in IVF
 * Charges", identically at every centre. That is the single most useful
 * fact these pages carry: many clinics quote a low IVF headline and then
 * bill ICSI on top. Each page states it plainly rather than burying it.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function icsiAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  const centres = centresFor("ahmedabad", f.labCentreSlug);
  const areas = areasFor("ahmedabad");

  return {
    slug: "icsi-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "ICSI",

    keywordTargets: [
      { term: "icsi treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "icsi cost in ahmedabad", volume: 0, note: "The answer - included in the IVF charge - is the page's main hook." },
      { term: "best icsi centre in ahmedabad", volume: 0 },
      { term: "icsi specialist in ahmedabad", volume: 0 },
      { term: "ivf icsi treatment ahmedabad", volume: 0 },
    ],

    meta: {
      title: "ICSI Treatment in Ahmedabad | ICSI Cost Included in IVF",
      description:
        "ICSI treatment in Ahmedabad at Paldi, Sindhu Bhavan Road and Nikol. ICSI is included in our IVF charge, not billed on top. ART-registered since 1998.",
    },

    hero: {
      eyebrow: "ICSI Centre in Ahmedabad",
      h1: "ICSI Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Intracytoplasmic sperm injection at our three Ahmedabad centres - and at Bavishi the ₹30,000 ICSI charge is already inside the IVF price, not added to your bill afterwards.",
      badges: ["Included in the IVF charge", "Paldi IVF laboratory", "Class 1000 embryology lab", "Paldi · SBR · Nikol"],
    },

    introHeading: "ICSI Treatment in Ahmedabad - What It Is and What It Costs",
    intro: [
      "In conventional IVF the eggs and the prepared sperm are placed together in a dish and fertilisation is left to happen on its own. ICSI replaces that with a single deliberate act: one selected sperm is picked up in a glass needle finer than a hair and injected directly into the centre of one egg, under a microscope, by an embryologist. Everything else about the cycle - the stimulation, the egg collection, the transfer - stays the same.",
      "The reason to do it is almost always the semen report. When the count is low, motility is poor, morphology is abnormal, or DNA fragmentation is high, leaving fertilisation to chance wastes the eggs that were collected. ICSI is also used where sperm has been retrieved surgically, where a previous IVF cycle fertilised poorly or not at all, and in cycles where the embryos will be biopsied for genetic testing. We cover this in more depth here: [PICSI, IMSI, MACS & Spindle View ICSI: Which Technique, and When](/blogs/picsi-imsi-macs-spindle-view-icsi-compared).",
      "On cost, the sheet is unambiguous and worth reading carefully: ICSI is listed at ₹30,000 and marked as included in the [IVF](/treatments/ivf) charge at [Paldi](/locations/ahmedabad/paldi), [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol). So if your **Ahmedabad** cycle needs ICSI, the IVF figure you were quoted is the figure you pay. That is not universal - a low headline IVF price with ICSI billed separately is a common way for a quote to grow after you have committed. If you are comparing the **best ICSI centre in Ahmedabad**, the fee structure and the laboratory behind it are the two things worth asking about. See our [ICSI](/treatments/icsi) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "ICSI Across Ahmedabad",
      blurb:
        "Consultations and monitoring run at whichever of the three centres suits you. The injection itself happens in the Paldi embryology laboratory.",
      areas,
    },

    why: {
      heading: "Why Have ICSI Done at Bavishi Fertility Institute",
      cards: [
        {
          title: "ICSI is inside the IVF price",
          body: "₹30,000 on the cost sheet, included in the IVF charge at all three Ahmedabad centres. If ICSI turns out to be needed on the day of egg collection, your estimate does not change.",
        },
        {
          title: "The embryologist decides, not a package",
          body: "Whether a cycle needs conventional insemination or ICSI is a laboratory judgement made on the semen sample that morning. It is not a tier you buy in advance.",
        },
        {
          title: "Class 1000 embryology laboratory",
          body: "ICSI is a micromanipulation performed on a living cell; air quality, temperature stability and the operator's hands all show up in the fertilisation rate. The Paldi laboratory runs to Class 1000.",
        },
        {
          title: "Experience that predates most clinics here",
          body: "The institute has run assisted fertilisation in Ahmedabad since 1998, through every generation of the technique - a longer run than most centres in the city have existed.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "ICSI and IVF Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb:
      "Your clinician plans the cycle; the embryology team performs the injection. Both sit inside the same unit, which is why the two decisions stay joined up.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "ICSI"),

    eligibility: {
      heading: "When ICSI Is the Right Choice",
      intro:
        "ICSI is not a better grade of IVF to be bought as an upgrade. It is the correct technique in these specific situations:",
      items: [
        "Low sperm count (oligospermia), where too few sperm reach the egg unaided",
        "Poor motility (asthenospermia), where the sperm cannot complete the journey",
        "Abnormal morphology, where few sperm are structurally capable of fertilising",
        "High [sperm DNA fragmentation](/treatments/male-infertility) on a specialised test",
        "Sperm retrieved surgically through PESA, TESA, TESE or micro-TESE",
        "Failed or very low fertilisation in a previous conventional IVF cycle",
        "Cycles where embryos will be biopsied for PGT, which requires ICSI",
        "Frozen or very limited sperm samples, where nothing can be wasted",
      ],
    },

    process: {
      heading: "The ICSI Process at Bavishi Fertility Institute, Ahmedabad",
      blurb:
        "ICSI changes one step of the IVF month - the hours after egg collection. The rest of your cycle is unchanged.",
      steps: [
        { title: "Stimulation and monitoring", body: "Nine to twelve days of injections with scans, exactly as in a standard IVF cycle, to bring a cohort of follicles to maturity." },
        { title: "Egg collection and sperm preparation", body: "Eggs are collected under sedation. The semen sample is produced or surgically retrieved the same morning, then washed and assessed." },
        { title: "Selecting the sperm", body: "The embryologist examines the prepared sample at high magnification and selects individual sperm on motility and shape. Where indicated, [PICSI](/treatments/picsi), [IMSI](/treatments/imsi) or spindle-view selection refines this further." },
        { title: "The injection", body: "Each mature egg is held steady and a single sperm is injected into its cytoplasm. This is done one egg at a time, by hand, on a micromanipulation rig." },
        { title: "Fertilisation check and culture", body: "Fertilisation is confirmed the next morning. Embryos are cultured to day 3 or day 5 before transfer or freezing." },
      ],
    },

    cost: {
      heading: "ICSI Cost in Ahmedabad",
      blurb:
        "The figure below is what ICSI is valued at on our cost sheet - and where it sits in your bill.",
      bands: [{ label: "ICSI", price: "₹30,000" }],
      bandsNote:
        "Included in the IVF charge at Paldi, Sindhu Bhavan Road and Nikol - it is not added on top. The IVF cycle itself is ₹1,93,000 under 35, ₹2,17,000 between 35 and 40 and ₹2,41,000 over 40, medicines included. When you compare a cheaper quote elsewhere, check whether ICSI and medicines are inside their number or outside it.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "ICSI is one step inside an IVF cycle. These are the techniques and routes most often discussed alongside it.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "icsi"),
    },

    faqHeading: "ICSI in Ahmedabad - Common Questions",
    faqs: [
      {
        q: "How much does ICSI cost in Ahmedabad?",
        a: "ICSI is valued at ₹30,000 on our cost sheet and is included in the IVF charge at all three Ahmedabad centres - you are not billed for it separately. The IVF cycle including medicines is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40. If another clinic's IVF quote is lower, the first thing to check is whether ICSI and medicines sit inside it.",
      },
      {
        q: "What is the difference between IVF and ICSI?",
        a: "They are not alternatives. ICSI is a step inside an IVF cycle. In conventional IVF the sperm are left to fertilise the egg themselves in a dish; in ICSI a single sperm is injected into the egg by an embryologist. Everything before and after - stimulation, egg collection, embryo culture, transfer - is the same.",
      },
      {
        q: "Does ICSI improve the chance of a baby?",
        a: "It improves the chance of fertilisation where the sperm could not have managed it alone. It does not improve embryo quality, implantation or the live birth rate in couples whose semen parameters are normal - which is why we do not apply it to every cycle. Where the male factor is the limiting problem, it is often the difference between some embryos and none.",
      },
      {
        q: "Is ICSI safe for the baby?",
        a: "ICSI has been in clinical use worldwide since the early 1990s and is one of the most studied techniques in fertility medicine. The large registries show a small absolute increase in certain congenital conditions compared with natural conception, and the evidence suggests this relates largely to the underlying male infertility rather than to the injection. Your consultant will go through this with you, and genetic screening is offered where the history warrants it.",
      },
      {
        q: "Who decides whether my cycle needs ICSI?",
        a: "The embryology team, on the morning of egg collection, using the prepared sample in front of them. A semen analysis weeks earlier indicates what is likely, but the sample on the day is what counts. Because ICSI is already inside your IVF charge here, that decision is a clinical one and has no effect on what you pay.",
      },
      {
        q: "Can ICSI be done with surgically retrieved sperm?",
        a: "Yes, and in azoospermia it is the only way forward. Sperm recovered by PESA, TESA, TESE or micro-TESE is usually too few and too immotile for conventional insemination, so each one has to be injected. The retrieval itself is charged separately - PESA, TESA and TESE at ₹25,000, micro-TESE at ₹80,000.",
      },
    ],

    cta: {
      heading: "Discuss whether your cycle needs ICSI",
      subtitle: "Bring the semen analysis. The recommendation follows the report, and the cost does not change either way.",
    },

    layout: {
      hero: "split",
      why: "band",
      areas: "chips",
      centres: "rows",
      doctors: "tiles",
      eligibility: "checklist",
      process: "stepper",
      cost: "panel",
      siblings: "list",
      order: ["intro", "process", "eligibility", "cost", "why", "doctors", "centres", "areas", "siblings", "proof", "calculators", "blogs", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function icsiMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  const centres = centresFor("mumbai", f.labCentreSlug);
  const areas = areasFor("mumbai");

  return {
    slug: "icsi-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "ICSI",

    keywordTargets: [
      { term: "icsi treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "icsi cost in mumbai", volume: 0 },
      { term: "best icsi centre in mumbai", volume: 0 },
      { term: "icsi treatment in thane", volume: 0 },
      { term: "icsi clinic in navi mumbai", volume: 0, note: "Vashi serves this." },
      { term: "male infertility treatment mumbai", volume: 0, note: "ICSI is the treatment most of this intent ends at." },
    ],

    meta: {
      title: "ICSI Treatment in Mumbai | ICSI Cost & Centres | Bavishi",
      description:
        "ICSI treatment in Mumbai at Ghatkopar, Thane, Vile Parle, Borivali and Vashi. ICSI is included in the IVF charge, not billed extra. Embryology at Ghatkopar.",
    },

    hero: {
      eyebrow: "ICSI Centres in Mumbai",
      h1: "ICSI Treatment Across",
      h1Em: "Mumbai",
      lead:
        "Five centres for consultation and monitoring, one embryology laboratory at Ghatkopar where the injection is performed - and an ICSI charge that is already inside the IVF price.",
      badges: ["Ghatkopar embryology lab", "Included in the IVF charge", "5 centres across MMR", "Surgical sperm handled here"],
    },

    introHeading: "ICSI in Mumbai - The Technique, the Laboratory and the Bill",
    intro: [
      "Most couples who end up at an ICSI page arrived through a semen report. The numbers on it - count, motility, morphology, sometimes DNA fragmentation - are what decide whether fertilisation can be left to happen in a dish or has to be performed deliberately, one egg and one sperm at a time, under a micromanipulator.",
      "Two things about ICSI in **Mumbai** are worth being blunt about. The first is that it is not an upgrade: injecting sperm into eggs that would have fertilised anyway does not produce better embryos, so a clinic that applies ICSI to every cycle is not being more thorough. The second is the bill. On our cost sheet ICSI is ₹30,000 and marked as included in the IVF charge at all five Mumbai centres - so a cycle that turns out to need it costs what you were quoted. If you want to read further: [IVF vs ICSI: Why We Use ICSI for All Patients — and the Male Partner's Role](/blogs/ivf-vs-icsi-why-we-use-icsi-and-the-male-partners-role).",
      "Consultation, scans and monitoring run at [Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi). The embryology work - the injection itself, the fertilisation check and the culture - is centralised at the Ghatkopar laboratory, which is the right way round: you travel locally for the many short visits and the delicate work stays in one controlled unit. Couples comparing the **best ICSI centre in Mumbai** should ask where the embryology is actually done, because the address you visit and the laboratory that handles your eggs are not always the same place. We explain it in full on our [ICSI](/treatments/icsi) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "Where Our Mumbai Patients Come From",
      blurb:
        "From Borivali in the north-west to Panvel in the east, the monitoring visits happen near you and the laboratory work happens at Ghatkopar.",
      areas,
    },

    why: {
      heading: "Why Mumbai Couples Choose Bavishi Fertility Institute for ICSI",
      cards: [
        {
          title: "No surprise line on the bill",
          body: "ICSI is ₹30,000 on the sheet and included in the IVF charge at every Mumbai centre. A quote that looks cheaper elsewhere often has ICSI, and sometimes medicines, sitting outside it.",
        },
        {
          title: "One laboratory, not five",
          body: "Micromanipulation quality depends on the team doing it every day. Centralising embryology at Ghatkopar means the same experienced hands perform every injection, rather than the work being spread thin.",
        },
        {
          title: "Selection techniques available when indicated",
          body: "Where the sample warrants it, [PICSI](/treatments/picsi), [IMSI](/treatments/imsi) and spindle-view ICSI refine which sperm is chosen and how the egg is entered. They are offered on the report, not sold as a premium tier.",
        },
        {
          title: "Surgical sperm is handled in house",
          body: "Where no sperm is present in the ejaculate, retrieval by PESA, TESA, TESE or micro-TESE and the ICSI that follows happen within the same unit, on the same timetable.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "ICSI Doctors and Fertility Specialists at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb:
      "Clinicians across the five centres plan and monitor your cycle; the Ghatkopar embryology team performs the injection and reports fertilisation to them directly.",
    doctors: doctorsFor("mumbai", "Mumbai", "ICSI"),

    eligibility: {
      heading: "Do You Need ICSI?",
      intro:
        "We recommend ICSI where fertilisation is unlikely to happen on its own. The indication comes from the laboratory, not from a package:",
      items: [
        "A low total motile count after the sample has been washed and prepared",
        "Poor progressive motility, where sperm cannot reach or penetrate the egg",
        "Severely abnormal morphology on a strict-criteria assessment",
        "Raised sperm DNA fragmentation",
        "Azoospermia, with sperm obtained surgically",
        "Total or near-total fertilisation failure in an earlier conventional IVF cycle",
        "Any cycle where embryos are to be biopsied for genetic testing",
        "Thawed sperm samples, or very small numbers where nothing can be risked",
      ],
    },

    process: {
      heading: "The ICSI Process at Bavishi Fertility Institute, Mumbai",
      blurb:
        "Your stimulation is monitored at your local centre. Everything below happens at Ghatkopar on the day of egg collection and the days after.",
      steps: [
        { title: "Egg collection", body: "Under sedation, taking about twenty minutes. You go home the same day." },
        { title: "Sample preparation", body: "The semen sample is produced, or sperm is retrieved surgically, and prepared in the andrology laboratory within the hour." },
        { title: "Assessment and selection", body: "The embryologist assesses what the preparation has yielded and selects individual sperm at high magnification, using PICSI, IMSI or spindle view where indicated." },
        { title: "Injection of each mature egg", body: "Each egg is injected individually. Immature eggs cannot be injected, which is one reason the number of eggs collected and the number fertilised are never the same." },
        { title: "Fertilisation report, then culture", body: "You are told the following morning how many fertilised. Embryos are then cultured to day 3 or blastocyst before transfer or vitrification." },
      ],
    },

    cost: {
      heading: "ICSI Cost in Mumbai",
      blurb:
        "What ICSI is worth on the sheet, and where it sits relative to the IVF charge at our five Mumbai centres.",
      bands: [{ label: "ICSI", price: "₹30,000" }],
      bandsNote:
        "Included in the IVF charge at Ghatkopar, Thane, Vile Parle, Borivali and Vashi - not an addition to it. The IVF cycle with medicines is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40. Sperm retrieval, if needed, is charged separately.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The techniques and investigations most often discussed in the same consultation as ICSI.",
      items: siblingsFor("mumbai", "Mumbai", "icsi"),
    },

    faqHeading: "ICSI in Mumbai - Questions We Are Asked",
    faqs: [
      {
        q: "What is the cost of ICSI in Mumbai?",
        a: "₹30,000 on our cost sheet, and included in the IVF charge at all five Mumbai centres rather than added to it. The IVF cycle including medicines is ₹1,93,000 under 35, ₹2,17,000 between 35 and 40, and ₹2,41,000 over 40 - the same figures as our Gujarat centres.",
      },
      {
        q: "Where is the ICSI actually performed?",
        a: "In the embryology laboratory at Ghatkopar. Consultations, scans and monitoring happen at whichever of the five centres is convenient for you, but the micromanipulation is centralised so that the same experienced embryologists perform every injection.",
      },
      {
        q: "Should I ask for ICSI even if my report is normal?",
        a: "No, and we would advise against it. Where the semen parameters are adequate, conventional insemination gives the same fertilisation and the same embryo quality. ICSI bypasses a natural selection step for no gain when nothing needed bypassing. We apply it where the laboratory finds a reason to.",
      },
      {
        q: "What are PICSI, IMSI and spindle-view ICSI?",
        a: "They are refinements of the selection and injection, not separate treatments. PICSI selects sperm by their ability to bind hyaluronan, IMSI examines them at much higher magnification, and spindle view locates the egg's spindle so the needle avoids it. Each is priced on top of IVF - PICSI at ₹15,000, IMSI and spindle view at ₹10,000 each - and each is offered only where the report supports it.",
      },
      {
        q: "How many eggs will fertilise with ICSI?",
        a: "Not all of them, and anyone promising otherwise is overselling. Only mature eggs can be injected, and not every injected egg fertilises normally. A reasonable expectation is that a majority of mature eggs fertilise, but the exact proportion depends on egg quality and on the sperm available. You get the real number the morning after collection.",
      },
      {
        q: "Can you do ICSI if there is no sperm in the semen?",
        a: "Yes. Sperm is retrieved surgically - PESA, TESA or TESE at ₹25,000, or micro-TESE at ₹80,000 where those fail - and the few sperm recovered are injected directly. Our Mumbai unit performs both the retrieval and the ICSI, so the timing of the two is coordinated rather than left to chance.",
      },
    ],

    cta: {
      heading: "Book an ICSI consultation in Mumbai",
      subtitle: "Ghatkopar, Thane, Vile Parle, Borivali or Vashi. Bring the semen analysis and we will tell you what the laboratory would do with it.",
    },

    layout: {
      hero: "gradient",
      why: "splitList",
      areas: "grouped",
      centres: "feature",
      doctors: "grid",
      eligibility: "split",
      process: "cards",
      cost: "table",
      siblings: "cards",
      order: ["intro", "eligibility", "centres", "process", "cost", "doctors", "areas", "why", "siblings", "calculators", "proof", "blogs", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function icsiSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  const centres = centresFor("surat", f.labCentreSlug);
  const areas = areasFor("surat");

  return {
    slug: "icsi-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "ICSI",

    keywordTargets: [
      { term: "icsi treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "icsi cost in surat", volume: 0 },
      { term: "best icsi centre in surat", volume: 0 },
      { term: "male infertility doctor in surat", volume: 0 },
      { term: "low sperm count treatment in surat", volume: 0, note: "ICSI is where this intent lands." },
    ],

    meta: {
      title: "ICSI Treatment in Surat | ICSI Cost at Lal Darwaja | Bavishi",
      description:
        "ICSI treatment in Surat at our Lal Darwaja centre. ICSI is included in the IVF charge, not billed on top. Same price as our Ahmedabad and Mumbai centres.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "ICSI Treatment at Our",
      h1Em: "Surat Centre",
      lead:
        "When the semen report means fertilisation cannot be left to chance, each egg is injected individually. At Lal Darwaja that work is priced inside the IVF charge, exactly as it is in Ahmedabad and Mumbai.",
      badges: ["Lal Darwaja, Surat", "Included in the IVF charge", "Same price as Ahmedabad", "ART-registered centre"],
    },

    introHeading: "ICSI at Bavishi Fertility Institute, Surat",
    intro: [
      "ICSI exists for one reason: some sperm cannot fertilise an egg unaided, however many of them are placed beside it. Rather than hope, an embryologist selects a single sperm, draws it into a needle a fraction of the width of a human hair, and injects it into the egg's cytoplasm. One egg, one sperm, one deliberate act, repeated for every mature egg collected.",
      "In **Surat** the question we are asked most is not what ICSI is but whether it is worth going to Ahmedabad for. For the ICSI decision itself, no. The indication comes from your semen analysis, and the price is identical: ₹30,000 on the cost sheet, included in the IVF charge at Lal Darwaja just as at Paldi. Three weeks of travel buys you nothing except fares and time away from work. Related reading: [ICSI vs IVF: Do you actually need ICSI or is it being upsold to you?](/blogs/icsi-vs-ivf-do-you-actually-need-icsi-or-is-it-being-upsold-to-you).",
      "What we will tell you honestly is that ICSI belongs inside an [IVF cycle](/treatments/ivf), so the conversation is never only about the injection. It is about whether IVF is the right route at all, whether your sample needs a selection technique such as [PICSI](/treatments/picsi) or [IMSI](/treatments/imsi) on top, and whether anything about the male side should be investigated before a cycle is booked. If you are looking for the **best ICSI centre in Surat**, those are the questions to take into the first consultation. Full detail sits on our [ICSI](/treatments/icsi) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb:
        "One centre at Lal Darwaja, reachable from across Surat and the surrounding towns - with the consultation, the work-up and the cycle all run here.",
      areas,
    },

    why: {
      heading: "ICSI in Surat Without the Trip to Ahmedabad",
      cards: [
        {
          title: "The price is identical, so travel buys nothing",
          body: "₹30,000, included in the IVF charge, the same at Lal Darwaja as at Paldi and Ghatkopar. There is no Surat premium and no Ahmedabad discount - only fares and days off work to be added if you travel.",
        },
        {
          title: "The indication comes from your report",
          body: "Whether ICSI is needed is settled by the semen analysis and the sample on the day, not by which city you are in. We assess both here.",
        },
        {
          title: "Institute protocol since 1998",
          body: "Lal Darwaja runs the institute's own embryology and andrology protocols, not a locally improvised version, and is ART-registered under GJ/ST/ART/I.2/2024/28.",
        },
        {
          title: "Straight advice about the male side",
          body: "ICSI gets around a poor sample; it does not explain it. Where a [varicocele](/treatments/varicocele), an infection or a hormonal cause is treatable, we would rather investigate it first than inject around it for three cycles.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "ICSI and Male Infertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb:
      "The Lal Darwaja consultants assess the male and female sides together, with the institute's senior embryology team available for review of difficult samples.",
    doctors: doctorsFor("surat", "Surat", "ICSI"),

    eligibility: {
      heading: "When We Recommend ICSI",
      intro:
        "We use ICSI where the laboratory can show that conventional fertilisation is unlikely to work - and not as a default:",
      items: [
        "Low count after washing, where too few motile sperm remain",
        "Poor motility, where sperm cannot reach or enter the egg",
        "Abnormal morphology on strict criteria",
        "High DNA fragmentation on a specialised sperm test",
        "Sperm retrieved surgically in [azoospermia](/treatments/azoospermia)",
        "Previous poor or failed fertilisation in conventional IVF",
        "Cycles in which embryos will be genetically tested",
      ],
    },

    process: {
      heading: "The ICSI Process at Bavishi Fertility Institute, Surat",
      blurb:
        "ICSI occupies a few hours of one day in a cycle that runs for about three weeks. Here is where it fits.",
      steps: [
        { title: "Work-up and decision", body: "Semen analysis, hormone profile and the female assessment. The decision on ICSI is made here and confirmed on the day." },
        { title: "Stimulation and scans", body: "Nine to twelve days of injections with monitoring at Lal Darwaja, to bring the follicles to maturity together." },
        { title: "Collection and preparation", body: "Eggs are collected under sedation; the sample is produced and prepared the same morning, and assessed for what it will support." },
        { title: "Injection under the microscope", body: "Each mature egg is injected with one selected sperm on a micromanipulation rig. Immature eggs cannot be injected." },
        { title: "Fertilisation, culture, transfer", body: "Fertilisation is confirmed the next morning; embryos are cultured and then transferred or frozen as the cycle plan dictates." },
      ],
    },

    cost: {
      heading: "ICSI Cost in Surat",
      blurb:
        "Published as it stands at Lal Darwaja, identical to our Ahmedabad and Mumbai centres.",
      bands: [{ label: "ICSI", price: "₹30,000" }],
      bandsNote:
        "Included in the IVF charge at Lal Darwaja rather than added to it. The IVF cycle with medicines is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 - the same at every Bavishi centre. Your written itemised estimate follows the work-up.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "What else comes up in the same conversation, depending on what the reports show.",
      items: siblingsFor("surat", "Surat", "icsi"),
    },

    faqHeading: "ICSI in Surat - Common Questions",
    faqs: [
      {
        q: "What does ICSI cost in Surat?",
        a: "₹30,000 on the cost sheet, included in the IVF charge at Lal Darwaja rather than billed separately. The IVF cycle with medicines is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40. These are the same figures our Ahmedabad and Mumbai centres publish.",
      },
      {
        q: "Should I go to Ahmedabad for ICSI instead?",
        a: "There is no price or protocol reason to. The charge is identical, the embryology protocol is the institute's own, and the indication is decided by your semen report either way. Travelling adds fares, accommodation and time off work to a cycle that already needs you at the centre on specific days.",
      },
      {
        q: "Is ICSI the same as IVF?",
        a: "No - ICSI is a step within an IVF cycle. In standard IVF the sperm fertilise the egg themselves in a dish. In ICSI an embryologist injects one sperm into each mature egg. The stimulation, egg collection, embryo culture and transfer are identical.",
      },
      {
        q: "My husband's count is low. Does ICSI fix that?",
        a: "ICSI works around a low count; it does not treat it. That distinction matters, because some causes of a low count - a varicocele, an infection, a hormonal problem, certain medications - are treatable, and treating them can improve the sample for this cycle and for the future. We investigate before assuming ICSI is the whole answer.",
      },
      {
        q: "What if no sperm can be found in the sample?",
        a: "Then sperm is retrieved surgically - PESA, TESA or TESE at ₹25,000, or micro-TESE at ₹80,000 - and the sperm recovered is injected directly into the eggs. These charges are separate from the IVF and ICSI figures above.",
      },
      {
        q: "Does ICSI guarantee fertilisation?",
        a: "No. Only mature eggs can be injected, and not every injected egg fertilises normally - egg quality matters as much as sperm quality here. ICSI removes one specific barrier very effectively. We will give you the actual fertilisation number the morning after your egg collection, not a promise beforehand.",
      },
    ],

    cta: {
      heading: "Talk to us about ICSI at Lal Darwaja",
      subtitle: "Bring the semen analysis. We will tell you whether ICSI is needed, and whether anything should be treated first.",
    },

    layout: {
      hero: "centred",
      why: "cards",
      areas: "chips",
      centres: "mapCards",
      doctors: "rows",
      eligibility: "split",
      process: "timeline",
      cost: "cards",
      siblings: "list",
      order: ["intro", "why", "centres", "eligibility", "cost", "process", "areas", "doctors", "siblings", "blogs", "calculators", "proof", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}
