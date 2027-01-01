/* =====================================================================
 * PGT (preimplantation genetic testing) city pages.
 * ---------------------------------------------------------------------
 * Cost sheet (18 Dec 2026): PGT-A and PGT-SR at 90,000, PGT-M at
 * 1,30,000, identical at every centre. Both are charged on top of the IVF
 * cycle, which these pages state rather than imply - PGT is the one place
 * in the price list where a couple can be badly surprised.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

const PGT_BANDS = [
  { label: "PGT-A / PGT-SR", price: "₹90,000" },
  { label: "PGT-M", price: "₹1,30,000" },
];

export function pgtAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  const centres = centresFor("ahmedabad", f.labCentreSlug);
  const areas = areasFor("ahmedabad");

  return {
    slug: "pgt-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "PGT",

    keywordTargets: [
      { term: "pgt test in ahmedabad", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "pgt cost in ahmedabad", volume: 0 },
      { term: "genetic testing of embryos ahmedabad", volume: 0 },
      { term: "pgd pgs centre in ahmedabad", volume: 0, note: "PGD/PGS are the older names and still searched." },
      { term: "recurrent miscarriage treatment in ahmedabad", volume: 0, note: "A main route into PGT-SR." },
    ],

    meta: {
      title: "PGT in Ahmedabad | Embryo Genetic Testing Cost | Bavishi",
      description:
        "Preimplantation genetic testing in Ahmedabad. PGT-A and PGT-SR ₹90,000, PGT-M ₹1,30,000, charged on top of IVF. Paldi embryology laboratory.",
    },

    hero: {
      eyebrow: "PGT Centre in Ahmedabad",
      h1: "Preimplantation Genetic Testing in",
      h1Em: "Ahmedabad",
      lead:
        "Testing embryos before transfer, for couples with recurrent loss, repeated failed cycles, a translocation or a known single-gene condition in the family. Not for everybody - and we will say so.",
      badges: ["PGT-A · PGT-SR · PGT-M", "Paldi embryology laboratory", "Biopsy with ICSI", "Charged on top of IVF"],
    },

    introHeading: "PGT Treatment in Ahmedabad - Testing Embryos Before Transfer",
    intro: [
      "Preimplantation genetic testing examines a few cells taken from an embryo at the blastocyst stage, before any embryo is transferred. The purpose is to avoid transferring an embryo that is already known to carry the problem being looked for - an abnormal chromosome count, an unbalanced inheritance from a parental translocation, or a specific inherited disease the family carries.",
      "There are three tests and they answer different questions. PGT-A counts chromosomes, and is used after repeated implantation failure or recurrent miscarriage, and in older patients where aneuploidy is the commonest reason a good-looking embryo does not implant. PGT-SR is for a parent who carries a structural rearrangement such as a balanced translocation. PGT-M looks for one named single-gene condition - thalassaemia, cystic fibrosis, spinal muscular atrophy and others - where the family history or carrier screening has already identified it. We cover this in more depth here: [Frozen Embryo Transfer: How It Works and Why It Often Wins](/blogs/frozen-embryo-transfer-how-it-works).",
      "PGT only exists inside an [IVF cycle](/treatments/ivf), requires [ICSI](/treatments/icsi), and requires embryos to be grown to [blastocyst](/treatments/blastocyst-transfer), biopsied and frozen while the laboratory reports. On the cost sheet PGT-A and PGT-SR are ₹90,000 and PGT-M is ₹1,30,000, in addition to the IVF cycle. It is the one item on our list where a couple can be genuinely surprised by the total, so we set it out before anything is booked. See our [PGT](/treatments/pgt) page for the full picture. Every Bavishi centre in the city is listed on our [Ahmedabad page](/locations/ahmedabad).",
    ],

    areasServed: {
      heading: "PGT Patients Across Ahmedabad",
      blurb:
        "Consultation and genetic counselling at any of the three centres; the biopsy and vitrification are performed in the Paldi embryology laboratory.",
      areas,
    },

    why: {
      heading: "Why Have PGT Done at Bavishi Fertility Institute",
      cards: [
        {
          title: "We will tell you if you do not need it",
          body: "PGT-A is widely sold to couples it cannot help. In a woman under 35 with good embryos and no history of loss, testing more often reduces the number of embryos available than it improves the chance of a baby. We say that before you pay for it.",
        },
        {
          title: "Biopsy is a laboratory skill, not a product",
          body: "Removing a few trophectoderm cells from a blastocyst without harming it depends entirely on the embryologist's hands and the laboratory's conditions. Our biopsies are done in the [Paldi](/locations/ahmedabad/paldi) unit, which has run embryo micromanipulation since the 1990s.",
        },
        {
          title: "Genetic counselling before the cycle",
          body: "For PGT-M in particular, the probe has to be designed around your family's specific mutation, and that work happens before stimulation starts. Beginning a cycle first and asking the genetics question later is how cycles get wasted.",
        },
        {
          title: "Clear about what the result can and cannot say",
          body: "A tested embryo is not a guaranteed baby, and mosaic results need a real conversation rather than a box on a report. We go through what each possible outcome will mean for your transfer plan.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Ahmedabad",
    doctorsHeading: "PGT and Fertility Genetics Specialists at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb:
      "Your consultant coordinates the cycle, the biopsy and the genetics reporting, so the transfer decision is made by people who have seen both the embryology and the genetic result.",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "PGT"),

    eligibility: {
      heading: "Who Preimplantation Genetic Testing Is For",
      intro:
        "PGT earns its cost in a defined set of situations. Outside them it adds expense and reduces the number of embryos you can use:",
      items: [
        "Recurrent pregnancy loss, particularly where losses were chromosomally abnormal",
        "Repeated implantation failure after good-quality embryo transfers",
        "A parent carrying a balanced translocation or other structural rearrangement (PGT-SR)",
        "A known single-gene condition in the family, confirmed by carrier testing (PGT-M)",
        "Advanced maternal age, where aneuploidy rates rise steeply",
        "A previous pregnancy or child affected by a chromosomal condition",
        "Severe male factor infertility, where sperm aneuploidy is a concern",
      ],
    },

    process: {
      heading: "The PGT Process at Bavishi Fertility Institute, Ahmedabad",
      blurb:
        "A PGT cycle is longer than a standard IVF cycle, because the embryos are frozen while the laboratory reports and transferred in a later month.",
      steps: [
        { title: "Counselling and test design", body: "For PGT-M, the family's mutation is identified and a specific probe is prepared. This happens before stimulation, not during it." },
        { title: "IVF with ICSI", body: "ICSI is mandatory for PGT, so that stray sperm on the outside of the egg cannot contaminate the genetic sample." },
        { title: "Culture to blastocyst", body: "Embryos are grown to day 5 or 6. Only blastocysts can be biopsied safely, which is why not every embryo reaches testing." },
        { title: "Biopsy and vitrification", body: "A few trophectoderm cells - the cells that would become placenta, not baby - are removed, and each embryo is vitrified immediately while its sample is sent for analysis." },
        { title: "Results and frozen transfer", body: "Results take about two to three weeks. A single tested embryo is then thawed and transferred in a prepared cycle." },
      ],
    },

    cost: {
      heading: "PGT Cost in Ahmedabad",
      blurb:
        "These charges are in addition to the IVF cycle, not inside it - the distinction matters, so it is stated here rather than in a footnote.",
      bands: PGT_BANDS,
      bandsNote:
        "PGT-A and PGT-SR ₹90,000; PGT-M ₹1,30,000. Both are on top of the IVF cycle, which is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines. A PGT cycle also needs blastocyst culture and freezing, and the transfer happens in a later month. You get the complete itemised figure before the cycle starts.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "What is usually discussed alongside genetic testing of embryos.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "pgt"),
    },

    faqHeading: "PGT in Ahmedabad - Common Questions",
    faqs: [
      {
        q: "How much does PGT cost in Ahmedabad?",
        a: "PGT-A and PGT-SR are ₹90,000 and PGT-M is ₹1,30,000 at all three Ahmedabad centres. These are charged on top of the IVF cycle, which is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines. A PGT cycle also involves blastocyst culture and embryo freezing, so we give you the full itemised total before you commit.",
      },
      {
        q: "What is the difference between PGT-A, PGT-SR and PGT-M?",
        a: "PGT-A counts the chromosomes in each embryo and is used for recurrent loss, repeated failure and advanced age. PGT-SR is for a parent who carries a structural rearrangement such as a balanced translocation, and checks whether the embryo inherited a balanced or unbalanced form. PGT-M tests for one specific inherited single-gene condition already known in the family. The first two cost ₹90,000; PGT-M costs ₹1,30,000 because a test has to be built around your family's mutation.",
      },
      {
        q: "Does PGT guarantee a healthy baby?",
        a: "No, and we would not present it that way. PGT answers the specific question it was asked - chromosome number, a translocation, or one named gene. It does not screen for every genetic condition, and it does not test the pregnancy that follows. Routine antenatal screening still applies.",
      },
      {
        q: "Is the biopsy harmful to the embryo?",
        a: "Performed correctly at the blastocyst stage, the cells removed are trophectoderm cells, which go on to form the placenta rather than the baby. The published data do not show harm to the resulting children. The real risk is technical: a poorly performed biopsy in a poorly controlled laboratory can damage an embryo, which is why who does it matters more than whether it is offered.",
      },
      {
        q: "Should I do PGT-A just to be safe?",
        a: "Usually not. In younger women with good embryos and no history of loss or failed transfers, PGT-A has not been shown to improve the chance of a baby per cycle, and it can discard embryos that would have worked - mosaic results in particular are not straightforward. We recommend it where there is a reason, and tell you honestly when there is not.",
      },
      {
        q: "Can the embryo be transferred in the same cycle?",
        a: "No. The embryos are frozen while the laboratory reports, which takes about two to three weeks, and the tested embryo is transferred in a later prepared cycle. That is standard for PGT everywhere and is part of why the cycle costs more.",
      },
    ],

    cta: {
      heading: "Find out whether PGT would help in your case",
      subtitle: "Bring your history and any previous reports. We will tell you which test, if any, is worth doing.",
    },

    layout: {
      hero: "centred",
      why: "cards",
      areas: "grouped",
      centres: "rows",
      doctors: "grid",
      eligibility: "split",
      process: "timeline",
      cost: "table",
      siblings: "cards",
      order: ["intro", "eligibility", "process", "cost", "why", "centres", "doctors", "areas", "siblings", "proof", "blogs", "calculators", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function pgtMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  const centres = centresFor("mumbai", f.labCentreSlug);
  const areas = areasFor("mumbai");

  return {
    slug: "pgt-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "PGT",

    keywordTargets: [
      { term: "pgt test in mumbai", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "pgt cost in mumbai", volume: 0 },
      { term: "pgd test in mumbai", volume: 0, note: "Older name, still heavily searched." },
      { term: "embryo genetic testing mumbai", volume: 0 },
      { term: "thalassemia pgt mumbai", volume: 0, note: "A common PGT-M indication in Western India." },
    ],

    meta: {
      title: "PGT Test in Mumbai | Embryo Genetic Testing Cost | Bavishi",
      description:
        "PGT in Mumbai at Ghatkopar, Thane, Vile Parle, Borivali and Vashi. PGT-A and PGT-SR ₹90,000, PGT-M ₹1,30,000, on top of IVF. Biopsy at Ghatkopar.",
    },

    hero: {
      eyebrow: "PGT Centres in Mumbai",
      h1: "Embryo Genetic Testing in",
      h1Em: "Mumbai",
      lead:
        "PGT-A, PGT-SR and PGT-M for couples with recurrent loss, failed transfers, a translocation or an inherited condition in the family - with the biopsy done in our Ghatkopar embryology laboratory.",
      badges: ["Counselling before the cycle", "Biopsy at Ghatkopar", "₹90,000 / ₹1,30,000", "5 centres for consultation"],
    },

    introHeading: "PGT in Mumbai - Which Test, and Whether You Need One",
    intro: [
      "Couples usually arrive at genetic testing after something has gone wrong more than once: two or three early losses, several good embryos transferred without a pregnancy, or a diagnosis in the family that nobody wants to pass on. PGT is the attempt to answer those situations before a transfer rather than after another loss.",
      "The three tests are not interchangeable. PGT-A counts chromosomes and is the one most often discussed after recurrent miscarriage or repeated implantation failure. PGT-SR is for a parent carrying a balanced translocation, where the question is whether this particular embryo inherited a balanced or unbalanced arrangement. PGT-M is built around one named mutation - thalassaemia and sickle cell disease are the commonest reasons in Western India - and needs the family's genetics worked out before the IVF cycle begins. If you want to read further: [Recurrent Implantation Failure: What It Means and What to Do Next](/blogs/recurrent-implantation-failure-what-to-do-next).",
      "We are candid about who should not have PGT-A. In a woman in her early thirties with no history of loss and several good blastocysts, testing frequently removes embryos from the plan without improving the chance of a baby, and mosaic results create decisions nobody wanted. The charge is ₹90,000 for PGT-A or PGT-SR and ₹1,30,000 for PGT-M, on top of the [IVF cycle](/treatments/ivf) - enough that the question of whether you need it deserves a proper answer. We explain it in full on our [PGT](/treatments/pgt) page. You can see each centre, with maps, on our [Mumbai page](/locations/mumbai).",
    ],

    areasServed: {
      heading: "PGT Consultations Across Mumbai and Navi Mumbai",
      blurb:
        "Counselling and monitoring at any of the five centres; the blastocyst biopsy and vitrification are centralised at Ghatkopar.",
      areas,
    },

    why: {
      heading: "Why Mumbai Couples Choose Bavishi Fertility Institute for PGT",
      cards: [
        {
          title: "Honest triage before a large bill",
          body: "PGT-A is the most over-recommended test in fertility medicine. Where your history does not support it, we will say so - that conversation is worth more than the test.",
        },
        {
          title: "The genetics is settled before stimulation",
          body: "A PGT-M probe has to be designed around your family's mutation, which takes weeks. Starting the cycle and sorting the genetics afterwards is how a cycle gets wasted, and we do not work that way.",
        },
        {
          title: "One biopsy team for the whole city",
          body: "Blastocyst biopsy is a hand skill. Centralising it at the [Ghatkopar](/locations/mumbai/ghatkopar) laboratory means the same experienced embryologists do every case rather than the work being thinly spread across five sites.",
        },
        {
          title: "Mosaic results explained properly",
          body: "Not every result is a clean yes or no. Where a mosaic embryo is reported, you get a real discussion about what the finding means for transfer, not a line on a report.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Mumbai",
    doctorsHeading: "PGT Specialists and Fertility Doctors at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb:
      "The consultant who knows your history reads the genetic report alongside the embryology, so the transfer decision is made with both in view.",
    doctors: doctorsFor("mumbai", "Mumbai", "PGT"),

    eligibility: {
      heading: "When PGT Is Worth Doing",
      intro:
        "These are the histories where genetic testing of embryos changes the plan. Outside them, it mostly reduces the number of embryos available to you:",
      items: [
        "Two or more pregnancy losses, especially with abnormal karyotype on products of conception",
        "Repeated failure to implant after transferring good-quality embryos",
        "A balanced translocation or inversion in either partner",
        "A single-gene condition known in the family - thalassaemia, sickle cell, SMA, cystic fibrosis and others",
        "A previous child or pregnancy affected by a chromosomal disorder",
        "Maternal age in the late thirties or beyond",
        "Severe male factor where sperm aneuploidy has been raised as a concern",
      ],
    },

    process: {
      heading: "The PGT Process at Bavishi Fertility Institute, Mumbai",
      blurb:
        "Expect two separate months: one for the stimulation and biopsy, a later one for the transfer of a tested embryo.",
      steps: [
        { title: "Genetic counselling and planning", body: "Karyotypes, carrier reports and family history are reviewed, and for PGT-M the specific test is designed before anything else begins." },
        { title: "IVF cycle with ICSI", body: "ICSI is required so that no extraneous sperm DNA can contaminate the biopsy sample. Stimulation and monitoring run at your local centre." },
        { title: "Blastocyst culture at Ghatkopar", body: "Embryos are grown to day 5 or 6. Only those that reach [blastocyst](/treatments/blastocyst-transfer) with adequate quality can be biopsied." },
        { title: "Biopsy and immediate vitrification", body: "A few trophectoderm cells are removed and the embryo is frozen the same day while the sample goes to the genetics laboratory." },
        { title: "Report, then a frozen transfer", body: "Results in about two to three weeks, followed by a single tested embryo transferred in a prepared cycle." },
      ],
    },

    cost: {
      heading: "PGT Cost in Mumbai",
      blurb:
        "Both figures sit on top of the IVF cycle. A PGT cycle is the most expensive route we offer, and it should be chosen for a reason.",
      bands: PGT_BANDS,
      bandsNote:
        "PGT-A and PGT-SR ₹90,000; PGT-M ₹1,30,000, at all five Mumbai centres. These are additional to the IVF charge of ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and a PGT cycle also requires blastocyst culture, freezing and a separate transfer cycle. The complete figure is itemised for you in advance.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "The investigations and techniques that usually sit around a decision about PGT.",
      items: siblingsFor("mumbai", "Mumbai", "pgt"),
    },

    faqHeading: "PGT in Mumbai - Questions We Are Asked",
    faqs: [
      {
        q: "What does PGT cost in Mumbai?",
        a: "PGT-A and PGT-SR are ₹90,000 and PGT-M is ₹1,30,000 at all five Mumbai centres, charged on top of the IVF cycle rather than inside it. With the IVF charge of ₹1,93,000 to ₹2,41,000 depending on age, plus blastocyst culture, freezing and a later transfer cycle, a PGT cycle is the most expensive pathway we offer - which is exactly why we are strict about who needs it.",
      },
      {
        q: "We are thalassaemia carriers. Can PGT help?",
        a: "Yes, this is a textbook indication for PGT-M. Both partners' mutations are identified, a test is designed around them, and embryos are tested so that an unaffected one is chosen for transfer. The genetics work has to be completed before the IVF cycle starts, so come to us early rather than mid-cycle.",
      },
      {
        q: "Is PGD the same as PGT?",
        a: "PGD and PGS are the older names. PGD, preimplantation genetic diagnosis, is now PGT-M and PGT-SR; PGS, preimplantation genetic screening, is now PGT-A. The techniques have changed considerably since those names were in use - testing is now done on blastocysts rather than day-3 embryos, which is both safer and more accurate.",
      },
      {
        q: "Where is the biopsy performed?",
        a: "At the Ghatkopar embryology laboratory. Your consultations, scans and monitoring can happen at Thane, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali) or [Vashi](/locations/mumbai/vashi), but the biopsy and vitrification are centralised so the same trained embryologists perform every case.",
      },
      {
        q: "What if no embryo passes the test?",
        a: "It happens, and we prepare couples for it rather than let it arrive as a shock - particularly with translocations, where the proportion of unbalanced embryos can be high, and at older ages. If no transferable embryo results, we review whether another stimulation cycle is reasonable and what could be changed in it.",
      },
      {
        q: "Does PGT improve IVF success rates?",
        a: "In the right patients it improves the chance per transfer, because embryos unlikely to work are not transferred. It does not create good embryos where there were none, and per cycle started the benefit is much smaller than per transfer - a distinction that marketing often blurs. We will give you the honest version for your own history.",
      },
    ],

    cta: {
      heading: "Ask us whether PGT belongs in your plan",
      subtitle: "Bring your loss history, karyotypes and any carrier reports. The answer should come before the cycle, not during it.",
    },

    layout: {
      hero: "split",
      why: "band",
      areas: "chips",
      centres: "mapCards",
      doctors: "tiles",
      eligibility: "checklist",
      process: "stepper",
      cost: "cards",
      siblings: "list",
      order: ["intro", "why", "eligibility", "centres", "cost", "process", "doctors", "areas", "siblings", "blogs", "calculators", "proof", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function pgtSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  const centres = centresFor("surat", f.labCentreSlug);
  const areas = areasFor("surat");

  return {
    slug: "pgt-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "PGT",

    keywordTargets: [
      { term: "pgt test in surat", volume: 0, note: "Volume unverified - GSC connection down." },
      { term: "pgt cost in surat", volume: 0 },
      { term: "genetic testing of embryos surat", volume: 0 },
      { term: "recurrent miscarriage doctor in surat", volume: 0 },
      { term: "thalassemia carrier couple surat", volume: 0, note: "High carrier prevalence in South Gujarat." },
    ],

    meta: {
      title: "PGT in Surat | Embryo Genetic Testing Cost | Bavishi",
      description:
        "Preimplantation genetic testing for Surat couples. PGT-A and PGT-SR ₹90,000, PGT-M ₹1,30,000, on top of IVF. Counselling and cycle run at Lal Darwaja.",
    },

    hero: {
      eyebrow: "PGT for Surat Couples",
      h1: "Preimplantation Genetic Testing for",
      h1Em: "Surat",
      lead:
        "For couples with repeated losses, a translocation, or thalassaemia and other inherited conditions in the family - with counselling, work-up and the IVF cycle run at Lal Darwaja.",
      badges: ["Counselling at Lal Darwaja", "₹90,000 / ₹1,30,000", "Same price as Ahmedabad", "Biopsy in institute laboratory"],
    },

    introHeading: "PGT for Couples in Surat and South Gujarat",
    intro: [
      "Two situations bring most **Surat** couples to this page. The first is loss - two or three miscarriages, or several embryos transferred that never implanted. The second is a diagnosis in the family: thalassaemia carriage in particular is common across South Gujarat, and couples who have both been found to carry it want to know whether IVF can give them an unaffected child.",
      "Preimplantation genetic testing answers whichever of those questions applies. [PGT](/treatments/pgt)-A counts the chromosomes in each embryo. PGT-SR checks what a parental translocation has passed on. PGT-M looks for one specific gene fault already identified in your family. In every case a few cells are taken from the [blastocyst](/treatments/blastocyst-transfer), the embryo is frozen, and only an embryo with the result you need is transferred later. Related reading: [PGT for couples with recurrent IVF failure or Miscarriages: Does it help?](/blogs/pgt-for-couples-with-recurrent-ivf-failure-or-miscarriages-does-it-help).",
      "The practical point for [Surat](/locations/surat) is the sequence. The counselling, the carrier confirmation and the [IVF cycle](/treatments/ivf) itself run at Lal Darwaja. The biopsy and the genetic analysis are specialist laboratory work handled within the institute, and the testing charge - ₹90,000 for PGT-A or PGT-SR, ₹1,30,000 for PGT-M - is identical to what our Ahmedabad and Mumbai centres publish. There is no local premium, and nothing to be gained by presenting at a bigger city's clinic instead.",
    ],

    areasServed: {
      heading: "Serving Surat and South Gujarat",
      blurb:
        "Couples travel to Lal Darwaja from across the city and the districts around it - the counselling and the cycle both happen here.",
      areas,
    },

    why: {
      heading: "Why Start the PGT Conversation in Surat",
      cards: [
        {
          title: "The genetics has to come first",
          body: "For PGT-M, both partners' mutations must be identified and a test designed before stimulation begins. Starting that work locally saves weeks compared with beginning a cycle and sorting the genetics afterwards.",
        },
        {
          title: "Thalassaemia carriage is common here",
          body: "In South Gujarat, two carriers finding each other is not rare. If you have both been screened and found positive, PGT-M is the established route to an unaffected pregnancy, and the pathway starts with a consultation rather than a cycle.",
        },
        {
          title: "The price is the institute's price",
          body: "₹90,000 for PGT-A or PGT-SR and ₹1,30,000 for PGT-M, exactly as at Paldi and Ghatkopar. No premium for the smaller city, and no saving from travelling.",
        },
        {
          title: "A frank answer about PGT-A",
          body: "If your history is a single loss and good embryos, PGT-A will probably cost you money and embryos without improving your chance. We would rather tell you that here than let you buy it elsewhere.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctorsHeading: "Fertility and Genetics Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb:
      "The Lal Darwaja consultants run the counselling and the cycle, with the institute's embryology and genetics teams handling the biopsy and the reporting.",
    doctors: doctorsFor("surat", "Surat", "PGT"),

    eligibility: {
      heading: "Who Should Consider PGT",
      intro:
        "Genetic testing of embryos is worth its cost in these situations, and is hard to justify outside them:",
      items: [
        "Recurrent miscarriage, particularly where a loss was chromosomally abnormal",
        "Repeated implantation failure after good embryos were transferred",
        "A balanced translocation or inversion in either partner",
        "Both partners carrying the same single-gene condition - thalassaemia, sickle cell, SMA and others",
        "A previous affected child or pregnancy",
        "Maternal age in the late thirties or beyond",
      ],
    },

    process: {
      heading: "The PGT Process at Bavishi Fertility Institute, Surat",
      blurb:
        "Two months rather than one: the stimulation and biopsy in the first, the transfer of a tested embryo in the second.",
      steps: [
        { title: "Counselling and carrier confirmation", body: "Both partners' reports are reviewed at Lal Darwaja and, for PGT-M, a test is designed around the family's specific mutation." },
        { title: "IVF with ICSI", body: "[ICSI](/treatments/icsi) is required for every PGT cycle, so that no stray sperm DNA can confuse the genetic result." },
        { title: "Growth to blastocyst", body: "Embryos are cultured to day 5 or 6. Only embryos that reach blastocyst can be biopsied, so not every fertilised egg is tested." },
        { title: "Biopsy, then freezing", body: "A few placental-lineage cells are taken and each embryo is vitrified immediately while its sample is analysed." },
        { title: "Result and frozen embryo transfer", body: "Two to three weeks for the report, then one tested embryo is thawed and transferred in a prepared cycle." },
      ],
    },

    cost: {
      heading: "PGT Cost in Surat",
      blurb:
        "The same published figures as our other centres, and both are additional to the IVF cycle.",
      bands: PGT_BANDS,
      bandsNote:
        "PGT-A and PGT-SR ₹90,000; PGT-M ₹1,30,000 at Lal Darwaja. These are on top of the IVF charge of ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and a PGT cycle additionally needs blastocyst culture, freezing and a separate transfer month. Your written itemised estimate covers all of it before you start.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "The routes most often considered alongside, or instead of, genetic testing of embryos.",
      items: siblingsFor("surat", "Surat", "pgt"),
    },

    faqHeading: "PGT in Surat - Common Questions",
    faqs: [
      {
        q: "How much does PGT cost in Surat?",
        a: "₹90,000 for PGT-A or PGT-SR and ₹1,30,000 for PGT-M at Lal Darwaja - the same as our Ahmedabad and Mumbai centres. Both are charged on top of the IVF cycle, which is ₹1,93,000 under 35, ₹2,17,000 from 35 to 40 and ₹2,41,000 over 40 with medicines, and a PGT cycle also needs blastocyst culture, freezing and a later transfer.",
      },
      {
        q: "We are both thalassaemia carriers. What are our options?",
        a: "PGT-M is the route that allows an unaffected pregnancy to be established from the start. Both of your mutations are identified, a test is built around them, and only an unaffected embryo is transferred. The alternative is natural conception with prenatal diagnosis later in pregnancy, which carries a different set of decisions. We will go through both honestly rather than push you towards the more expensive one.",
      },
      {
        q: "Do we have to go to Ahmedabad for this?",
        a: "The counselling, the carrier work-up and the IVF cycle run at Lal Darwaja. The biopsy and genetic analysis are specialist laboratory work handled within the institute, which is normal for PGT anywhere - no clinic does the genetics in the consulting room. The price is the same either way, so travelling simply adds fares and time off work.",
      },
      {
        q: "How long does the whole process take?",
        a: "Plan for two months. The stimulation, collection, culture and biopsy occupy the first; the genetic report takes about two to three weeks; and the transfer of a tested embryo happens in a prepared cycle after that. For PGT-M, add several weeks beforehand for the test to be designed.",
      },
      {
        q: "Will PGT find everything that could be wrong?",
        a: "No. Each test answers the one question it was set up to answer - chromosome number, a specific translocation, or one named gene. It is not a general health screen for the embryo, and normal antenatal care and screening still apply during the pregnancy.",
      },
      {
        q: "What if we only get one or two embryos?",
        a: "Then the arithmetic of testing changes, and we will say so. With very few blastocysts, the chance that testing leaves you with nothing to transfer is real, and for some couples a frozen transfer without testing is the better plan. That is a decision to make with the embryology numbers in front of you, not in advance.",
      },
    ],

    cta: {
      heading: "Discuss PGT at our Lal Darwaja centre",
      subtitle: "Bring carrier reports, karyotypes and your pregnancy history. The genetics conversation should happen before any cycle is booked.",
    },

    layout: {
      hero: "gradient",
      why: "splitList",
      areas: "grouped",
      centres: "feature",
      doctors: "rows",
      eligibility: "checklist",
      process: "cards",
      cost: "panel",
      siblings: "cards",
      order: ["intro", "centres", "eligibility", "why", "cost", "process", "areas", "doctors", "siblings", "calculators", "blogs", "proof", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}
