/* =====================================================================
 * IUI city pages - Ahmedabad, Mumbai, Surat.
 * ---------------------------------------------------------------------
 * Prices come from the clinic's own cost sheet (received 18 Dec 2026).
 * IUI is the first treatment whose price genuinely differs by city:
 * Ahmedabad and Surat are 10,000-12,000 per cycle without medicines,
 * Mumbai is 12,000-15,000. That difference is published honestly on each
 * page rather than averaged into one national figure.
 *
 * Each page picks a layout combination and a section order that no other
 * page in the set uses, so the three IUI pages do not look like each other
 * and do not look like the three IVF pages.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function iuiAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  const centres = centresFor("ahmedabad", f.labCentreSlug);
  const areas = areasFor("ahmedabad");

  return {
    slug: "iui-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "IUI",

    /* Volumes are not filled in: the Search Console connection has been
     * returning invalid_grant since before this page was written, so no
     * number here would be measured. Fill them in once GSC is reconnected.
     * The terms themselves are the obvious city + treatment set. */
    keywordTargets: [
      { term: "iui treatment in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "iui cost in ahmedabad", volume: 0, note: "Cost phrases convert best; the figure is on the page." },
      { term: "best iui centre in ahmedabad", volume: 0 },
      { term: "iui doctor in ahmedabad", volume: 0 },
      { term: "iui success rate in ahmedabad", volume: 0 },
    ],

    meta: {
      title: "IUI Treatment in Ahmedabad | Cost & IUI Centre | Bavishi",
      description:
        "IUI treatment in Ahmedabad at Paldi, Sindhu Bhavan Road and Nikol. ₹10,000-12,000 per cycle without medicines. ART-registered, since 1998.",
    },

    hero: {
      eyebrow: "IUI Centre in Ahmedabad",
      h1: "IUI Treatment and Fertility Care in",
      h1Em: "Ahmedabad",
      lead:
        "Intrauterine insemination at three Ahmedabad centres - a simpler, lower-cost first step than IVF, and the right one only when the tubes are open and the semen sample can support it.",
      badges: ["Paldi · SBR · Nikol", "₹10,000-12,000 per cycle", "Same-day procedure", "IVF lab on site if needed"],
    },

    introHeading: "IUI Treatment in Ahmedabad at Bavishi Fertility Institute",
    intro: [
      "IUI, or intrauterine insemination, places washed and concentrated sperm directly into the uterus around the time the egg is released. It removes the journey through the cervix, which is where a large share of sperm are lost, and it shortens the distance the rest have to travel. It does not do what IVF does - fertilisation still has to happen inside the body, on its own.",
      "That single difference decides who IUI is for. If both fallopian tubes are open, the woman ovulates or can be made to ovulate, and the washed sperm count clears the laboratory threshold, IUI is a reasonable and far cheaper first attempt. If the tubes are blocked, the count is severely low, or the woman is in her late thirties with a falling reserve, IUI spends months without improving the odds - and months matter. If you want to read further: [IUI Treatment in Ahmedabad: When It Is the Right First Step](/blogs/iui-treatment-in-ahmedabad).",
      "Our three **Ahmedabad** centres at [Paldi](/locations/ahmedabad/paldi), [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) and [Nikol](/locations/ahmedabad/nikol) all run IUI, with andrology and sonography in the same building, so the follicular scan, the semen wash and the insemination happen in one visit rather than three. Paldi also holds the [IVF](/treatments/ivf) laboratory, which matters if the IUI cycles do not work and the plan has to move on. Couples looking for the **best IUI centre in Ahmedabad** usually want that honesty about the next step, rather than an open-ended run of cycles. We explain it in full on our [IUI](/treatments/iui) page. You can see each centre, with maps, on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "IUI Centres Across Ahmedabad",
      blurb:
        "An IUI cycle needs two or three short visits in a week, timed to your follicle scan - so the centre nearest you is usually the right one. All three run the same protocol.",
      areas,
    },

    why: {
      heading: "Why Choose Bavishi for IUI in Ahmedabad",
      cards: [
        {
          title: "We will tell you when IUI is wrong for you",
          body: "The commonest way money is wasted in fertility care is six IUI cycles in a situation where IUI was never going to work. If your tubal or semen report rules it out, we say so at the first consultation rather than after the third failed attempt.",
        },
        {
          title: "Andrology laboratory in the same building",
          body: "The sperm wash has to happen within a tight window of the insemination. Our andrology laboratory is on site at all three centres, so the sample is processed and used in the same visit, not transported.",
        },
        {
          title: "Three centres, one protocol",
          body: "Paldi, Sindhu Bhavan Road and Nikol follow the same stimulation, monitoring and trigger protocol. You pick the centre by travel time, not by standard of care.",
        },
        {
          title: "A clear stopping point",
          body: "We plan IUI in a defined number of cycles - usually three - with a review after each. If it has not worked by then, we discuss moving to IVF instead of repeating a cycle that is not working.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "IUI Doctors and Fertility Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb:
      "The same consultants who run our IVF programme supervise IUI cycles. Your scans and the insemination are done by the doctor you consulted, not handed on.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "IUI"),

    eligibility: {
      heading: "Who IUI Is Suitable For",
      intro:
        "IUI works in a narrower set of situations than most couples are told. These are the ones where it is genuinely worth trying first:",
      items: [
        "Unexplained infertility, where every test is normal and the only finding is time",
        "Mild male factor - a washed count that still clears the laboratory threshold",
        "Ovulation problems, including PCOS, once ovulation can be induced reliably",
        "Cervical factor, where the mucus or the cervix itself is the obstacle",
        "Mild [endometriosis](/treatments/endometriosis), after the diagnosis has been confirmed",
        "Couples using donor sperm, where the female side is normal",
        "Difficulty with intercourse or timing, including when one partner travels",
      ],
    },

    process: {
      heading: "The IUI Process at Bavishi Fertility Institute, Ahmedabad",
      blurb:
        "One cycle follows your own menstrual month. From the first scan to the pregnancy test is about three weeks, with two or three visits in the middle of it.",
      steps: [
        { title: "Day 2 or 3 - baseline scan", body: "A scan to confirm the ovaries are quiet, and the decision on whether to use tablets or injections to stimulate, or to track a natural cycle." },
        { title: "Day 8 onwards - follicle tracking", body: "One to three short scans to watch the follicle grow. Each takes a few minutes and you do not need to stay." },
        { title: "Trigger injection", body: "Once the follicle reaches size, a trigger injection sets ovulation to a known hour, so the insemination can be timed to it." },
        { title: "The insemination", body: "The sample is given, washed and concentrated in the andrology laboratory, then placed in the uterus with a fine catheter. It takes a few minutes and needs no anaesthetic." },
        { title: "Luteal support and the test", body: "Progesterone support for two weeks, then a blood test. A urine test taken early is the usual reason for a false result." },
      ],
    },

    cost: {
      heading: "IUI Cost in Ahmedabad",
      blurb:
        "IUI is the least expensive treatment we offer, and the figure below is for the procedure itself at all three Ahmedabad centres.",
      bands: [{ label: "One IUI cycle", price: "₹10,000 – ₹12,000" }],
      bandsNote:
        "Per cycle, without medicines. Stimulation tablets or injections are billed separately because the dose differs from one patient to the next - a natural-cycle IUI uses almost none, while an injection-stimulated cycle is the larger part of the month's spend. You get an itemised estimate before the cycle starts.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "If IUI is not the right starting point, or three cycles have not worked, these are the routes we would discuss next.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "iui"),
    },

    faqHeading: "IUI in Ahmedabad - Common Questions",
    faqs: [
      {
        q: "What is the cost of IUI in Ahmedabad?",
        a: "₹10,000 to ₹12,000 per cycle at Paldi, Sindhu Bhavan Road and Nikol, for the procedure itself. Medicines are separate and vary a great deal: a natural-cycle IUI needs almost none, while a cycle stimulated with injections costs more in medicine than in procedure. You get a written itemised estimate before the cycle begins.",
      },
      {
        q: "What is the success rate of IUI?",
        a: "IUI has a markedly lower per-cycle chance than IVF, and the honest number depends on your age, the washed sperm count and the reason for the infertility. We will give you a figure for your own situation at the consultation rather than a headline percentage. What we can say generally is that most of the success IUI delivers comes in the first three cycles - if three well-run cycles have not worked, a fourth rarely changes the picture.",
      },
      {
        q: "How many IUI cycles should I try before moving to IVF?",
        a: "Usually three. We plan them as a set with a review after each, and if the third has not worked we recommend reassessing rather than continuing. For a woman over 35, or where the reserve is already falling, we often shorten that to one or two, because the months spent matter more than the money saved.",
      },
      {
        q: "Is IUI painful?",
        a: "No anaesthetic is needed. Most patients describe it as similar to a cervical smear - a few minutes of mild cramping during the catheter placement, and nothing after. You rest for a short while and then go home. Normal activity, including work, is fine the same day.",
      },
      {
        q: "Which Ahmedabad centre should I go to for IUI?",
        a: "Whichever is closest. Paldi, Sindhu Bhavan Road and Nikol run the same protocol with andrology on site at each. Because an IUI cycle involves two or three short, time-sensitive visits in one week, travel time is the thing that actually affects your month. Paldi additionally holds the IVF laboratory, which matters only if the plan later moves to IVF.",
      },
      {
        q: "Can IUI be done with donor sperm?",
        a: "Yes, and it is one of the situations where IUI performs best, because the female side is usually normal and the sample is prepared from a screened donor. The process is the same; the counselling and consent requirements under the ART Act are additional and we take you through them.",
      },
    ],

    cta: {
      heading: "Find out whether IUI is the right first step for you",
      subtitle: "A consultation at Paldi, Sindhu Bhavan Road or Nikol, with your reports reviewed before anything is recommended.",
    },

    layout: {
      hero: "centred",
      why: "splitList",
      areas: "grouped",
      centres: "feature",
      doctors: "tiles",
      eligibility: "split",
      process: "timeline",
      cost: "cards",
      siblings: "list",
      order: ["intro", "eligibility", "cost", "process", "centres", "areas", "doctors", "why", "siblings", "proof", "blogs", "calculators", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function iuiMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  const centres = centresFor("mumbai", f.labCentreSlug);
  const areas = areasFor("mumbai");

  return {
    slug: "iui-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "IUI",

    keywordTargets: [
      { term: "iui treatment in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "iui cost in mumbai", volume: 0, note: "Mumbai's published figure is higher than Gujarat's; the page says so." },
      { term: "iui centre in mumbai", volume: 0 },
      { term: "best iui doctor in mumbai", volume: 0 },
      { term: "iui clinic in thane", volume: 0, note: "Suburb-level terms are winnable with five centres." },
      { term: "iui treatment in navi mumbai", volume: 0, note: "Vashi serves this." },
    ],

    meta: {
      title: "IUI Treatment in Mumbai | IUI Cost & Centres | Bavishi",
      description:
        "IUI treatment in Mumbai at Ghatkopar, Thane, Vile Parle, Borivali and Vashi. ₹12,000-15,000 per cycle without medicines. Five centres across the city.",
    },

    hero: {
      eyebrow: "IUI Centres in Mumbai",
      h1: "IUI Treatment Across",
      h1Em: "Mumbai",
      lead:
        "Five centres from Borivali to Vashi, so an IUI cycle fits around your week rather than your week being rebuilt around it. ₹12,000 to ₹15,000 per cycle, medicines separate.",
      badges: ["5 centres across Mumbai", "₹12,000-15,000 per cycle", "Navi Mumbai & Thane covered", "Andrology on site"],
    },

    introHeading: "IUI Treatment in Mumbai - What It Is and Who It Suits",
    intro: [
      "An IUI cycle is three or four short appointments spread across one week, each timed to a scan rather than to your calendar. In most cities that is a minor inconvenience. In **Mumbai** it is the single thing that decides whether a couple completes the cycle properly or misses the trigger window - which is why we run five centres rather than one flagship.",
      "The treatment itself is the same everywhere: the semen sample is washed and concentrated in the laboratory, the poor-quality and non-motile fraction is removed, and what is left is placed directly into the uterus at the hour ovulation is expected. Fertilisation still happens inside the body. That is the whole difference between IUI and IVF, and it is why IUI costs a fraction of an IVF cycle and also why it will not rescue a blocked tube or a severely low count. Related reading: [IUI for Unexplained Infertility: How It Works and Why It's the Right First Step](/blogs/iui-for-unexplained-infertility).",
      "[Ghatkopar](/locations/mumbai/ghatkopar), [Thane](/locations/mumbai/thane), [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) and [Vashi](/locations/mumbai/vashi) each run IUI with andrology on site. Ghatkopar holds the [IVF](/treatments/ivf) laboratory for the city, so if three IUI cycles do not work, the move to IVF does not mean starting again somewhere new with a fresh set of reports. If you are searching for the **best IUI doctor in Mumbai**, a useful question is how many cycles they would advise before moving on, and why. Full detail sits on our [IUI](/treatments/iui) page. Addresses and timings for all our centres are on the [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "IUI Clinics Near You in Mumbai and Navi Mumbai",
      blurb:
        "A stimulated IUI cycle needs scans on specific days. Pick the centre you can reach on a weekday morning - the protocol is identical at all five.",
      areas,
    },

    why: {
      heading: "Why Couples Across Mumbai Choose Bavishi for IUI",
      cards: [
        {
          title: "The cycle fits your commute",
          body: "Scans on day 8, 10 and 12 are not negotiable in an IUI cycle. With centres at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, almost everyone in the MMR has one within a reasonable morning's travel.",
        },
        {
          title: "Honest gatekeeping before you spend",
          body: "A washed count below the working threshold, or a blocked tube on HSG, means IUI is not the treatment - whatever its price makes it look like. We rule it out at the first consultation rather than after three cycles.",
        },
        {
          title: "Same laboratory standard at every centre",
          body: "The sperm wash decides how much of the sample is usable. Every Mumbai centre runs the same andrology protocol the institute has used since 1998, supervised from the Ghatkopar laboratory.",
        },
        {
          title: "A plan that does not drift",
          body: "Three cycles, reviewed after each, then a decision. Couples lose years to IUI repeated indefinitely because nobody set a stopping point.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "IUI Specialists and Fertility Doctors at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb:
      "Your consultant stays with the cycle from the baseline scan to the pregnancy test. Scans are read by the doctor treating you, not by whoever is free.",
    doctors: doctorsFor("mumbai", "Mumbai", "IUI"),

    eligibility: {
      heading: "Is IUI the Right Treatment for You?",
      intro:
        "IUI is worth trying where the biology is close to working on its own and one specific obstacle is in the way. It is the wrong treatment everywhere else:",
      items: [
        "At least one fallopian tube open and healthy, confirmed on HSG or laparoscopy",
        "A washed sperm count that clears the laboratory's working threshold",
        "Ovulation that happens, or can be induced reliably with tablets or injections",
        "Unexplained infertility of under two to three years, with normal reports throughout",
        "Cervical hostility, or a cervix that has been treated surgically",
        "Donor-sperm cycles where the female investigation is clear",
        "Age on your side - under 35 is where IUI earns its place in the plan",
      ],
    },

    process: {
      heading: "The IUI Process at Bavishi Fertility Institute, Mumbai",
      blurb:
        "About three weeks from the first scan to the pregnancy test, of which four short visits fall inside one week.",
      steps: [
        { title: "Consultation and reports", body: "Tubal patency, semen analysis and an assessment of [ovarian reserve](/treatments/ovarian-reserve). If any of the three rules IUI out, we say so before a cycle is booked." },
        { title: "Baseline scan on day 2 or 3", body: "Confirms the ovaries are quiet and settles whether the cycle is natural, tablet-stimulated or injection-stimulated." },
        { title: "Follicle tracking from day 8", body: "Two or three short scans. The timing is fixed by the follicle, not by convenience - this is where a nearby centre earns its keep." },
        { title: "Trigger and insemination", body: "A trigger injection sets ovulation to a known hour. The sample is washed on site and placed in the uterus about 36 hours later, in a few painless minutes." },
        { title: "Two-week wait and blood test", body: "Progesterone support, then a blood test. We ask you not to take a home urine test early - it is the commonest cause of a wrong answer." },
      ],
    },

    cost: {
      heading: "IUI Cost in Mumbai",
      blurb:
        "Our Mumbai figure is published as it stands, and it is higher than at our Gujarat centres - city costs, not a different treatment.",
      bands: [{ label: "One IUI cycle", price: "₹12,000 – ₹15,000" }],
      bandsNote:
        "Per cycle at any of the five Mumbai centres, without medicines. Stimulation medicine is billed separately and is the part that varies most - a natural-cycle IUI uses almost none, an injection-stimulated cycle can exceed the procedure charge. An itemised estimate is issued before the cycle starts.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "Where IUI is ruled out, or three cycles have gone by, these are the options we would put in front of you.",
      items: siblingsFor("mumbai", "Mumbai", "iui"),
    },

    faqHeading: "IUI in Mumbai - Questions We Are Asked",
    faqs: [
      {
        q: "How much does IUI cost in Mumbai?",
        a: "₹12,000 to ₹15,000 per cycle at Ghatkopar, Thane, Vile Parle, Borivali and Vashi, for the procedure. Medicines are separate. The figure is higher than at our Ahmedabad and Surat centres, which publish ₹10,000 to ₹12,000 - that is a difference in city running costs, not in the treatment or the laboratory standard.",
      },
      {
        q: "Which Mumbai centre is best for IUI?",
        a: "The one you can reach on a weekday morning. All five run the same protocol with andrology on site, and an IUI cycle needs scans on fixed days - a centre 20 minutes away genuinely produces a better-run cycle than one 90 minutes away. Ghatkopar additionally holds the IVF laboratory, which only matters if the plan later changes.",
      },
      {
        q: "Do you offer IUI in Navi Mumbai and Thane?",
        a: "Yes. The Vashi centre serves Navi Mumbai, including Nerul, Belapur, Kharghar, Sanpada and Panvel, and the Thane centre serves Thane West and East, Ghodbunder Road, Majiwada, Kalwa and Mumbra. Both run complete IUI cycles - you do not travel into the city for any part of it.",
      },
      {
        q: "How many cycles of IUI are worth doing?",
        a: "Three, reviewed after each. Most of what IUI can deliver arrives in those three. If you are over 35 or the ovarian reserve is already low, we usually recommend one or two and then a frank conversation about IVF, because the months themselves carry a cost that does not show on an estimate.",
      },
      {
        q: "Can I go to work after an IUI?",
        a: "Yes. The insemination takes a few minutes, needs no anaesthetic and no sedation, and you rest briefly afterwards. Most patients in Mumbai schedule it for the morning and are at work by midday. There is no evidence that bed rest improves the outcome.",
      },
      {
        q: "What if the semen report is borderline?",
        a: "The number that matters is not the raw count but the washed, motile count the laboratory recovers - and the two can differ considerably. We assess the sample after processing before committing to IUI. If it falls short, ICSI within an IVF cycle is the honest recommendation, and we will say so rather than let you try three cycles that the laboratory already knows are unlikely.",
      },
    ],

    cta: {
      heading: "Book an IUI consultation at your nearest Mumbai centre",
      subtitle: "Ghatkopar, Thane, Vile Parle, Borivali or Vashi - reports reviewed first, treatment recommended second.",
    },

    layout: {
      hero: "split",
      why: "cards",
      areas: "chips",
      centres: "mapCards",
      doctors: "rows",
      eligibility: "checklist",
      process: "cards",
      cost: "panel",
      siblings: "cards",
      order: ["intro", "why", "cost", "eligibility", "centres", "doctors", "process", "areas", "siblings", "blogs", "proof", "calculators", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function iuiSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  const centres = centresFor("surat", f.labCentreSlug);
  const areas = areasFor("surat");

  return {
    slug: "iui-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "IUI",

    keywordTargets: [
      { term: "iui treatment in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "best iui center in surat", volume: 50, note: "Carried over from the verified IVF research for Surat." },
      { term: "iui cost in surat", volume: 0 },
      { term: "iui doctor in surat", volume: 0 },
      { term: "infertility treatment in surat", volume: 0 },
    ],

    meta: {
      title: "IUI Treatment in Surat | IUI Cost at Lal Darwaja | Bavishi",
      description:
        "IUI treatment in Surat at our Lal Darwaja fertility centre. ₹10,000-12,000 per cycle without medicines. Serving Athwa, Adajan, Vesu, Piplod and Varachha.",
    },

    hero: {
      eyebrow: "IUI Centre in Surat",
      h1: "IUI Treatment in",
      h1Em: "Surat",
      lead:
        "Intrauterine insemination at Lal Darwaja, priced at ₹10,000 to ₹12,000 a cycle - the same as our Ahmedabad centres, with no premium for the smaller city and nothing to be saved by travelling.",
      badges: ["Lal Darwaja, Surat", "₹10,000-12,000 per cycle", "No travel to Ahmedabad", "ART-registered centre"],
    },

    introHeading: "IUI Treatment at Our Surat Fertility Centre",
    intro: [
      "Couples in **Surat** are often told that the serious fertility work happens in Ahmedabad and that the local option is a compromise. For [IUI](/treatments/iui) that is simply untrue. An IUI cycle is a laboratory sperm wash, a few follicle scans and a timed insemination - all of which run at Lal Darwaja to the institute's own protocol, at the institute's own price.",
      "What IUI does is narrow and worth stating plainly. The washed sample is concentrated, the non-motile fraction removed, and the result placed past the cervix at the hour ovulation is expected. Fertilisation then has to happen by itself, inside the body. So IUI helps where the obstacle is the journey - it does nothing for a blocked tube, and little for a count that collapses after washing. We cover this in more depth here: [IUI side effects on the body and emotions: A complete guide](/blogs/iui-side-effects-on-the-body-and-emotions-a-complete-guide).",
      "Because the cycle is timed to your follicles rather than to a convenient date, three trips to Ahmedabad in one week is not a theoretical cost. Fares, a hotel, and days away from work routinely exceed the price of the procedure itself. Doing the same cycle at Lal Darwaja removes that line from your budget entirely. Couples looking for the **best IUI center in Surat** should still ask how ovulation is tracked and at what point the clinic would stop and recommend [IVF](/treatments/ivf). Every Bavishi centre in the city is listed on our [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb:
        "One centre at Lal Darwaja, reachable from across the city and from the towns around it - which matters when a cycle needs three visits in a single week.",
      areas,
    },

    why: {
      heading: "Why Have Your IUI Done in Surat",
      cards: [
        {
          title: "Surat is priced exactly as Ahmedabad is",
          body: "₹10,000 to ₹12,000 a cycle at Lal Darwaja, the same band our Ahmedabad centres publish. There is no local premium and no saving to be had by travelling - only fares and days off work to be added.",
        },
        {
          title: "Institute protocol, not a franchise standard",
          body: "The sperm wash, the stimulation protocol and the trigger timing are the institute's own, the same ones used since 1998. Lal Darwaja is ART-registered under GJ/ST/ART/I.2/2024/28.",
        },
        {
          title: "Only the most complex work travels",
          body: "Everything an IUI cycle needs is here. If your plan later moves to IVF and something genuinely requires the Ahmedabad laboratory, we tell you why rather than referring by default.",
        },
        {
          title: "A frank answer about whether to try at all",
          body: "IUI is cheap enough that it gets recommended when it should not be. If your reports show it will not work, we will tell you at the consultation and not sell you three cycles.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "IUI and Fertility Doctors at Bavishi Fertility Institute, Surat",
    doctorsBlurb:
      "The consultants at Lal Darwaja run your cycle from the baseline scan through to the pregnancy test, with the institute's senior team available for review.",
    doctors: doctorsFor("surat", "Surat", "IUI"),

    eligibility: {
      heading: "When IUI Is Worth Trying",
      intro:
        "We recommend IUI only where these conditions hold. Where they do not, it delays the treatment that would have worked:",
      items: [
        "At least one open fallopian tube, confirmed on HSG",
        "A washed sperm count above the working threshold",
        "Reliable ovulation, naturally or with stimulation",
        "Unexplained infertility with otherwise normal reports",
        "Cervical factor, including after cervical surgery",
        "Donor-sperm treatment with a normal female work-up",
        "Preferably under 35, where time is not yet the main factor",
      ],
    },

    process: {
      heading: "The IUI Process at Bavishi Fertility Institute, Surat",
      blurb:
        "Three weeks start to finish, with the three or four visits that matter falling inside one week - all of them in Surat.",
      steps: [
        { title: "Reports reviewed first", body: "Tubal patency, semen analysis and [ovarian reserve](/treatments/ovarian-reserve). The decision on whether to do IUI at all is made here, before you have spent anything on a cycle." },
        { title: "Baseline scan, day 2 or 3", body: "Confirms the ovaries are quiet and fixes the stimulation plan for the month - natural, tablets or injections." },
        { title: "Follicle scans from day 8", body: "Two or three short visits. Each takes minutes, and you leave straight after." },
        { title: "Trigger, then insemination", body: "The trigger injection sets ovulation to a known hour. The sample is washed in our andrology laboratory and placed in the uterus about 36 hours later." },
        { title: "Support and the pregnancy test", body: "Progesterone for two weeks, then a blood test at the centre. We do not rely on a home urine test for the result." },
      ],
    },

    cost: {
      heading: "IUI Cost in Surat",
      blurb:
        "Published as it stands at Lal Darwaja, and identical to our Ahmedabad band.",
      bands: [{ label: "One IUI cycle", price: "₹10,000 – ₹12,000" }],
      bandsNote:
        "Per cycle, without medicines. Stimulation medicine is billed separately and varies widely between a natural cycle and an injection-stimulated one. Your written itemised estimate follows the work-up at Lal Darwaja.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "If IUI is not the right route, or has been tried, these are the next steps we would discuss with you.",
      items: siblingsFor("surat", "Surat", "iui"),
    },

    faqHeading: "IUI in Surat - Common Questions",
    faqs: [
      {
        q: "What does IUI cost in Surat?",
        a: "₹10,000 to ₹12,000 per cycle at Lal Darwaja for the procedure, with medicines billed separately. That is the same band our Ahmedabad centres publish - Surat carries no premium and offers no discount, so travelling to Ahmedabad for a cheaper IUI simply adds fares and time off work to the same price.",
      },
      {
        q: "Do I need to go to Ahmedabad for IUI?",
        a: "No. An IUI cycle needs follicle scans, an andrology sperm wash and a timed insemination, and all three run at Lal Darwaja. Travelling would mean three trips inside one week, timed to your follicles rather than to a convenient date.",
      },
      {
        q: "How many IUI cycles should we do?",
        a: "Usually three, with a review after each one. Most of what IUI can achieve happens within those three. If you are over 35 or the ovarian reserve is already falling, we would suggest one or two and then an honest discussion about IVF, because the time spent is itself a cost.",
      },
      {
        q: "Does IUI hurt?",
        a: "It needs no anaesthetic. Most patients compare it to a cervical smear - a few minutes of mild cramping while the catheter is placed, and little afterwards. You rest briefly and go home, and you can return to normal activity the same day.",
      },
      {
        q: "Which areas of Surat does the centre serve?",
        a: "Lal Darwaja is reachable from across the city - Athwa, Adajan, Vesu, Piplod, Citylight, Ghod Dod Road, Varachha, Katargam, Udhna, Rander, Pal, Sangrampura and Station Road - and from South Gujarat more widely.",
      },
      {
        q: "What happens if IUI does not work?",
        a: "We reassess rather than repeat. That usually means reviewing the tubal and semen findings again, and discussing IVF with [ICSI](/treatments/icsi) where the male factor is the limiting one. Lal Darwaja handles the consultation and work-up for that too; only the most complex laboratory work would involve the Ahmedabad unit.",
      },
    ],

    cta: {
      heading: "Talk to us about IUI at Lal Darwaja",
      subtitle: "Bring your reports. We will tell you honestly whether IUI is the right first step in your case.",
    },

    layout: {
      hero: "gradient",
      why: "band",
      areas: "grouped",
      centres: "rows",
      doctors: "grid",
      eligibility: "checklist",
      process: "stepper",
      cost: "table",
      siblings: "cards",
      order: ["intro", "cost", "why", "centres", "process", "eligibility", "doctors", "areas", "siblings", "calculators", "blogs", "proof", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}
