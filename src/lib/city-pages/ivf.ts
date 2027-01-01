/* =====================================================================
 * IVF city pages - Ahmedabad, Mumbai, Surat.
 * Split out of city-ivf.ts on 18 Dec 2026: with 51 city x treatment pages
 * to write, one file per treatment keeps each page's copy findable.
 * ===================================================================== */

import type { CityTreatmentView } from "./kit";
import { CITY_FACTS, areasFor, centresFor, doctorsFor, siblingsFor } from "./kit";

export function ivfAhmedabad(): CityTreatmentView {
  const f = CITY_FACTS.ahmedabad;
  const centres = centresFor("ahmedabad", f.labCentreSlug);
  const areas = areasFor("ahmedabad");
  const lab = centres.find((c) => c.isLab);

  return {
    slug: "ivf-treatment-in-ahmedabad",
    citySlug: "ahmedabad",
    cityName: "Ahmedabad",
    treatmentName: "IVF",

    /* Targets: "ivf cost in ahmedabad" 4,400/mo (we sit at 20.5), "best ivf
     * doctor in ahmedabad" 1,300 (12.0), "ivf treatment cost in ahmedabad"
     * 1,000 (16.6), "best ivf center in ahmedabad" 480 (8.4). The title has
     * to earn the "centre" and "doctor" queries, not only "treatment". */
    keywordTargets: [
      { term: "ivf cost in ahmedabad", volume: 4400, note: "Highest volume in the city; we rank 20.5 with a blog." },
      { term: "best ivf doctor in ahmedabad", volume: 1300, note: "Currently answered by the homepage." },
      { term: "ivf treatment cost in ahmedabad", volume: 1000 },
      { term: "best ivf center in ahmedabad", volume: 480 },
      { term: "ivf centre in ahmedabad", volume: 390 },
      { term: "best ivf treatment in ahmedabad", volume: 260 },
      { term: "ivf doctor in ahmedabad", volume: 70 },
    ],

    meta: {
      title: "Best IVF Centre in Ahmedabad | Fertility Hospital | Bavishi",
      description:
        "IVF treatment in Ahmedabad at 3 Bavishi centres — Paldi, Sindhu Bhavan Road, Nikol. Cost from ₹1,93,000 with medicines. ART-registered since 1998.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Since 1998",
      h1: "IVF Treatment in",
      h1Em: "Ahmedabad",
      lead:
        "Three centres across the city, one flagship laboratory, and the same senior doctors who have practised IVF in Ahmedabad since 1998.",
      badges: ["Since 1998", "3 centres in Ahmedabad", "Class 1000 IVF laboratory", "3 ART-registered clinics"],
    },

    introHeading: "IVF Centre in Ahmedabad \u2014 Paldi, Sindhu Bhavan Road and Nikol",
    intro: [
      "Bavishi Fertility Institute has run an **IVF centre in Ahmedabad** since 1998, longer than any other private fertility practice in the city. The head office at Paldi Cross Roads is still where the laboratory sits, and it is still where most of the city's complex cases are handled.",
      "There are three Bavishi centres in [Ahmedabad](/locations/ahmedabad) — [Paldi](/locations/ahmedabad/paldi), [Sindhu Bhavan Road](/locations/ahmedabad/sindhu-bhavan-road) in Bodakdev, and [Nikol](/locations/ahmedabad/nikol) on the east side. All three are registered under the National ART Registry, and all three are staffed by the same clinical team, so where you consult is a question of which side of the city you live on rather than which doctors you get. We cover this in more depth here: [Best IVF Centres in Gujarat: What to Compare in 2026](/blogs/best-ivf-centres-in-gujarat-how-to-compare).",
      "If you are comparing the **best IVF centres in Ahmedabad**, the two questions worth asking any clinic are who runs the embryology laboratory and how long they have been doing it. Couples looking for the **best IVF doctor in Ahmedabad** usually find their answer in those two replies. Our laboratory at Paldi is a Class 1000 clean-room facility, and the embryology team reports to [Dr Himanshu Bavishi](/doctors/himanshu-bavishi), who performed Gujarat's early [IVF](/treatments/ivf) work and still reviews cycles here.",
    ],

    areasServed: {
      heading: "Fertility Treatment Across Ahmedabad — Areas We Serve",
      blurb:
        "Between Paldi, Sindhu Bhavan Road and Nikol, the three centres cover the west, the new west and the east of the city. Most patients choose the one nearest home, because an IVF cycle means eight to ten visits over about three weeks and the commute matters more than people expect.",
      areas,
    },

    why: {
      heading: "Why Couples Choose Bavishi Fertility Institute for IVF in Ahmedabad",
      cards: [
        {
          title: "The longest-running IVF practice in the city",
          body: "We have treated couples in Ahmedabad since 1998. That matters less as a boast than as a record: the same team has seen how protocols, laboratories and outcomes have changed over nearly three decades, and the doctors who started the practice still review cycles.",
        },
        {
          title: "One laboratory, not three",
          body: `Whichever centre you consult at, your eggs and embryos are handled at the Class 1000 laboratory at ${lab?.name ?? "Paldi"}. A single laboratory under one embryology head is the reason results stay consistent between our Ahmedabad centres.`,
        },
        {
          title: "Three ART-registered centres",
          body: "Paldi, Sindhu Bhavan Road and Nikol each hold their own registration under the ART (Regulation) Act 2021. The numbers are printed on each centre's page — worth checking at any clinic you consider, not only ours.",
        },
        {
          title: "Senior doctors, not a rotating panel",
          body: "Six specialists consult in Ahmedabad, led by the founding team. You will be told at your first visit who is responsible for your cycle, and that does not change halfway through.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute IVF Centres in Ahmedabad",
    doctors: doctorsFor("ahmedabad", "Ahmedabad", "IVF"),
    doctorsHeading: "IVF Doctors at Bavishi Fertility Institute, Ahmedabad",
    doctorsBlurb:
      "These are the specialists who consult at our Ahmedabad centres. Several of them have practised here since the institute opened, and the founding doctors still take cases personally rather than only supervising.",

    eligibility: {
      heading: "Who Should Consider IVF Treatment in Ahmedabad?",
      intro:
        "IVF is not the first answer for every couple, and a good clinic will say so. These are the situations where it is usually the appropriate treatment rather than an escalation:",
      items: [
        "Blocked or damaged fallopian tubes, where sperm and egg cannot meet naturally.",
        "Severe male-factor infertility — very low count, poor motility, or high DNA fragmentation.",
        "Three or more failed IUI cycles, particularly if the female partner is over 35.",
        "Advanced maternal age or low [ovarian reserve](/treatments/ovarian-reserve), where time rather than diagnosis is the constraint.",
        "Endometriosis that has not responded to surgery or medication.",
        "Unexplained infertility of two years or more, after a full work-up for both partners.",
        "A genetic condition in the family, where embryos should be tested before transfer.",
      ],
    },

    process: {
      heading: "The IVF Treatment Process at Bavishi Fertility Institute, Ahmedabad",
      blurb:
        "A full cycle takes roughly three weeks from the start of stimulation to the transfer, with eight to ten visits. Scans and consultations happen at whichever centre you have chosen; retrieval and transfer happen at Paldi, where the laboratory is.",
      steps: [
        { title: "Work-up and planning", body: "Both partners are tested — hormones, scan and ovarian reserve for her, a semen analysis for him. The protocol is decided from those results, not from a standard package." },
        { title: "Stimulation and monitoring", body: "Nine to twelve days of injections, with three or four scans to watch follicle growth. These can be done at Paldi, Sindhu Bhavan Road or Nikol, whichever suits you." },
        { title: "Egg retrieval", body: "A twenty-minute procedure under short anaesthesia at Paldi. You go home the same day." },
        { title: "Fertilisation in the laboratory", body: "Eggs and sperm are brought together, by IVF or by ICSI if the semen parameters require it. You are told the fertilisation count the next morning." },
        { title: "Embryo culture", body: "Embryos are grown for three to five days in the Class 1000 laboratory. Growing to [blastocyst](/treatments/blastocyst-transfer), where numbers allow, lets us choose the strongest." },
        { title: "Transfer and the wait", body: "Transfer is a short outpatient procedure with no anaesthesia. The pregnancy test is about fourteen days later. Surplus embryos are vitrified for a later attempt." },
      ],
    },

    cost: {
      heading: "IVF Cost in Ahmedabad — What Actually Decides the Price",
      blurb:
        "\"IVF cost in Ahmedabad\" is the most searched fertility question in the city, and most clinics will not answer it until you walk in. Here are our actual figures. They are the same at Paldi, Sindhu Bhavan Road and Nikol - the centre you choose changes your commute, not your bill.",
      bands: [
        { label: "Under 35 years", price: "\u20B91,93,000" },
        { label: "35 to 40 years", price: "\u20B92,17,000" },
        { label: "Over 40 years", price: "\u20B92,41,000" },
      ],
      bandsNote:
        "Expected total cost of one IVF cycle including medicines. Age bands exist because stimulation medicine is the largest single line and the dose rises as ovarian reserve falls - it is not a surcharge.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Ahmedabad",
      blurb: "IVF is one route. Depending on the diagnosis, one of these may be the better or the cheaper first step.",
      items: siblingsFor("ahmedabad", "Ahmedabad", "ivf"),
    },

    faqs: [
      {
        q: "Which is the best IVF centre in Ahmedabad?",
        a: "No honest clinic can call itself the best, and you should be wary of any that does. What you can check is verifiable: how long the clinic has operated, whether it holds a current ART registration, who runs the embryology laboratory, and whether the doctor you meet is the one who will handle your cycle. Bavishi has run an IVF centre in Ahmedabad since 1998, holds ART registrations at all three centres, and runs a single Class 1000 laboratory at Paldi. Compare those four points across any clinics you shortlist.",
      },
      {
        q: "How many Bavishi IVF centres are there in Ahmedabad?",
        a: "Three — Paldi Cross Roads, Sindhu Bhavan Road in Bodakdev, and Nikol in the east. Consultations and scans happen at any of them. Egg retrieval, fertilisation and transfer happen at Paldi, where the laboratory is.",
      },
      {
        q: "Who is the best IVF doctor in Ahmedabad?",
        a: "That depends on your diagnosis more than on any ranking. A couple facing severe male-factor infertility and a couple facing recurrent implantation failure need different expertise. Six specialists consult at our Ahmedabad centres, and at your first visit you will be told which of them is responsible for your cycle and why. You can read each doctor's background and sub-speciality on their own page before you book.",
      },
      {
        q: "What does IVF cost in Ahmedabad?",
        a: "One IVF cycle including medicines is \u20B91,93,000 if you are under 35, \u20B92,17,000 between 35 and 40, and \u20B92,41,000 over 40. The figures are the same at Paldi, Sindhu Bhavan Road and Nikol. [ICSI](/treatments/icsi) is already included in that figure. You get a written itemised estimate after the work-up, so you know the full number before the cycle begins. When comparing a lower quote elsewhere, check first whether medicines are included in it.",
      },
      {
        q: "Do I have to travel to Paldi for the whole cycle?",
        a: "No. Consultations, scans and monitoring can be done at Sindhu Bhavan Road or Nikol if those are closer. Only egg retrieval and embryo transfer need to happen at Paldi, which is two visits out of eight to ten.",
      },
      {
        q: "Are your Ahmedabad centres registered under the ART Act?",
        a: "Yes. Paldi is registered as GS/AHD/037, Sindhu Bhavan Road as GS/AHD/022 and Nikol as GS/AHD/131, all with the Competent Authority, Department of Health & Family Welfare, Gujarat. Registration under the ART (Regulation) Act 2021 is a legal requirement for any clinic performing IVF, and you are entitled to ask to see it anywhere.",
      },
    ],

    faqHeading: "IVF in Ahmedabad — Frequently Asked Questions",

    cta: {
      heading: "Start with one consultation in Ahmedabad",
      subtitle:
        "Bring whatever reports you already have, even old ones. The first visit is about understanding your diagnosis, not selling you a cycle.",
    },

    layout: {
      hero: "gradient",
      why: "cards",
      areas: "chips",
      centres: "mapCards",
      doctors: "grid",
      eligibility: "checklist",
      process: "cards",
      cost: "table",
      siblings: "cards",
      order: ["intro", "why", "areas", "centres", "doctors", "eligibility", "process", "cost", "siblings", "proof", "blogs", "calculators", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function ivfMumbai(): CityTreatmentView {
  const f = CITY_FACTS.mumbai;
  const centres = centresFor("mumbai", f.labCentreSlug);
  const areas = areasFor("mumbai");

  return {
    slug: "ivf-treatment-in-mumbai",
    citySlug: "mumbai",
    cityName: "Mumbai",
    treatmentName: "IVF",

    /* Mumbai is the city where we are least visible: the Nov report shows
     * almost no impressions here. Volumes are good — "fertility clinic /
     * centre / specialist in mumbai" at 1,300 each, "ivf centre mumbai"
     * and "ivf hospital mumbai" at 880. Locality terms are small but very
     * specific: "ivf centre in borivali", "ivf center in ghatkopar east". */
    keywordTargets: [
      { term: "fertility clinic in mumbai", volume: 1300, note: "Also 'fertility centre', 'fertility specialist', 'infertility clinic' — same volume." },
      { term: "ivf centre mumbai", volume: 880 },
      { term: "ivf hospital mumbai", volume: 880 },
      { term: "best fertility doctor in mumbai", volume: 480 },
      { term: "ivf mumbai", volume: 320 },
      { term: "iui treatment cost in mumbai", volume: 260 },
      { term: "ivf centre in borivali", volume: 30, note: "Locality term — we have a Borivali centre." },
      { term: "ivf center in ghatkopar east", volume: 10, note: "Locality term — the laboratory is here." },
    ],

    meta: {
      title: "Best IVF Centre in Mumbai | Fertility Clinic | Bavishi",
      description:
        "IVF treatment in Mumbai at 5 Bavishi fertility centres — Ghatkopar, Vile Parle, Borivali, Thane, Vashi. Cost from ₹1,93,000 with medicines included.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Five centres across Mumbai",
      h1: "IVF Treatment in",
      h1Em: "Mumbai",
      lead:
        "Five centres from Borivali to Vashi, so the eight to ten visits an IVF cycle needs do not turn into a daily journey across the city.",
      badges: ["5 centres across MMR", "ART-registered laboratory", "Ghatkopar · Borivali · Vile Parle", "Thane · Navi Mumbai"],
    },

    introHeading: "IVF Centre in Mumbai \u2014 Ghatkopar, Thane, Vile Parle, Borivali and Vashi",
    intro: [
      "Bavishi Fertility Institute runs five **IVF centres in Mumbai** and the wider metropolitan region — Ghatkopar and Vile Parle in the city, Borivali in the north-west, Thane, and Vashi in Navi [Mumbai](/locations/mumbai). The [IVF](/treatments/ivf) laboratory is at Ghatkopar East.",
      "The reason for five locations rather than one flagship is practical. An IVF cycle is not a single appointment: it is eight to ten visits over roughly three weeks, several of them early-morning scans at short notice. In Mumbai, a clinic an hour away in traffic is a clinic you will come to resent by day twelve. Consultations and monitoring happen at whichever centre is nearest you; only retrieval and transfer need the laboratory. If you want to read further: [Can IVF Work with Low AMH?](/blogs/can-ivf-work-with-low-amh).",
      "If you are searching for the **best IVF centre in Mumbai** or the **best IVF doctor in Mumbai**, it is worth separating the two things you are actually buying — the clinical judgement of the doctor, and the quality of the embryology laboratory. Ours is one laboratory serving all five centres, under the same embryology standards used at the institute's Gujarat units, which have run since 1998.",
    ],

    areasServed: {
      heading: "Fertility Treatment Across Mumbai, Thane and Navi Mumbai",
      blurb:
        "Our five centres between them cover the central suburbs, the western suburbs, Thane and Navi Mumbai. Find the one nearest you — you will be travelling to it repeatedly for about three weeks.",
      areas,
    },

    why: {
      heading: "Why Mumbai Couples Choose Bavishi Fertility Institute",
      cards: [
        {
          title: "Five centres, one laboratory",
          body: "Ghatkopar, [Vile Parle](/locations/mumbai/vile-parle), [Borivali](/locations/mumbai/borivali), [Thane](/locations/mumbai/thane) and [Vashi](/locations/mumbai/vashi) all feed into the same embryology laboratory at Ghatkopar East. You get a centre near home and a single laboratory standard — not five separate labs of varying quality.",
        },
        {
          title: "Built around the commute",
          body: "Stimulation monitoring means three or four scans at short notice, usually early. Being able to do those in Borivali or Vashi rather than crossing the city is the difference between a cycle you can manage alongside work and one you cannot.",
        },
        {
          title: "An ART-registered laboratory",
          body: "The [Ghatkopar](/locations/mumbai/ghatkopar) unit is registered under the ART (Regulation) Act 2021 with the Maharashtra authority. The registration number is printed on the centre page — ask to see one wherever you go.",
        },
        {
          title: "Nearly three decades of institute practice",
          body: "The Mumbai units are newer than the Gujarat ones, but they run on protocols and laboratory standards the institute has refined since 1998, and the founding doctors review complex cases across all units.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute IVF Centres in Mumbai",
    doctors: doctorsFor("mumbai", "Mumbai", "IVF"),
    doctorsHeading: "IVF Doctors at Bavishi Fertility Institute, Mumbai",
    doctorsBlurb:
      "These specialists consult across our Mumbai, Thane and Navi Mumbai centres. Each of them covers more than one location, so you can usually continue with the same doctor even if you switch centres mid-cycle for convenience.",

    eligibility: {
      heading: "Who Should Consider IVF Treatment in Mumbai?",
      intro:
        "Plenty of couples who walk into a Mumbai fertility clinic do not need IVF yet. These are the situations where it genuinely is the appropriate treatment:",
      items: [
        "Blocked or damaged fallopian tubes.",
        "Severe male-factor infertility — very low count, poor motility, or high DNA fragmentation.",
        "Three or more failed IUI cycles, especially over the age of 35.",
        "Low [ovarian reserve](/treatments/ovarian-reserve) or advanced maternal age, where waiting costs more than it gains.",
        "Endometriosis that has not responded to surgery or medication.",
        "Unexplained infertility of two years or more, after both partners have been fully tested.",
        "A known genetic condition, where embryos should be tested before transfer.",
      ],
    },

    process: {
      heading: "The IVF Treatment Process at Bavishi Fertility Institute, Mumbai",
      blurb:
        "Roughly three weeks from the first injection to the transfer. Most of the visits can be at your nearest centre; two of them have to be at Ghatkopar, where the laboratory is.",
      steps: [
        { title: "Work-up and planning", body: "Hormone profile, scan and ovarian reserve testing for her; semen analysis for him. The protocol follows those results." },
        { title: "Stimulation and monitoring", body: "Nine to twelve days of injections with three or four scans. Do these at Borivali, Vile Parle, Thane or Vashi if that is closer than Ghatkopar." },
        { title: "Egg retrieval", body: "About twenty minutes under short anaesthesia at Ghatkopar, next to the laboratory. Home the same day." },
        { title: "Fertilisation", body: "Conventional IVF, or ICSI where the semen parameters call for it. Fertilisation numbers are confirmed the following morning." },
        { title: "Embryo culture", body: "Three to five days in the laboratory. Where there are enough embryos, growing to [blastocyst](/treatments/blastocyst-transfer) lets the strongest be chosen." },
        { title: "Transfer and the wait", body: "A short outpatient procedure, no anaesthesia. Pregnancy test about fourteen days later. Remaining embryos are frozen." },
      ],
    },

    cost: {
      heading: "IVF Cost in Mumbai — and Why One Number Is Never the Answer",
      blurb:
        "Couples in Mumbai usually arrive having collected three or four quotes, all different and none comparable, because clinics bundle different things into the word \"package\". So here is ours, unbundled. The figures are the same at Ghatkopar, Vile Parle, Borivali, Thane and Vashi.",
      bands: [
        { label: "Under 35 years", price: "\u20B91,93,000" },
        { label: "35 to 40 years", price: "\u20B92,17,000" },
        { label: "Over 40 years", price: "\u20B92,41,000" },
      ],
      bandsNote:
        "Expected total cost of one IVF cycle including medicines. Age bands exist because stimulation medicine is the largest single line and the dose rises as ovarian reserve falls - it is not a surcharge.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Mumbai",
      blurb: "Depending on what the tests show, one of these may be the better first step — or the cheaper one.",
      items: siblingsFor("mumbai", "Mumbai", "ivf"),
    },

    faqs: [
      {
        q: "Where are your IVF centres in Mumbai?",
        a: "Five of them: Ghatkopar East, Vile Parle West, Borivali West, Thane West and Vashi in Navi Mumbai. The embryology laboratory is at Ghatkopar. Consultations, scans and monitoring can be done at any of the five.",
      },
      {
        q: "Which centre will I actually need to travel to?",
        a: "Most of your visits can be at whichever centre is nearest you. Only egg retrieval and embryo transfer need to happen at Ghatkopar, where the laboratory is — two visits out of eight to ten in a typical cycle.",
      },
      {
        q: "What does IVF cost in Mumbai?",
        a: "\u20B91,93,000 for one cycle including medicines if you are under 35, \u20B92,17,000 between 35 and 40, and \u20B92,41,000 over 40 — the same at Ghatkopar, Vile Parle, Borivali, Thane and Vashi. ICSI is included in that. An itemised written estimate follows your work-up, before you commit to the cycle. If a Mumbai clinic quotes you much less, check whether medicines are in their figure.",
      },
      {
        q: "Is the Mumbai laboratory ART registered?",
        a: "Yes — the Ghatkopar unit holds registration MH/AC/2022/11210/42/MUMBAI/467 under the ART (Regulation) Act 2021. Any clinic performing IVF in Maharashtra must hold one, and you are entitled to ask to see it.",
      },
      {
        q: "Can I consult in Thane or Navi Mumbai instead of the city?",
        a: "Yes. The Thane and Vashi centres run full consultations and cycle monitoring, and the same specialists consult across locations. Many patients in Navi Mumbai and Thane complete everything locally except the two laboratory visits.",
      },
      {
        q: "Do you see patients who have had failed cycles at other Mumbai clinics?",
        a: "Often. Bring the full records — stimulation protocol, doses, scan reports, fertilisation and embryo grades, and what was transferred. A failed cycle with good documentation tells us a great deal about what to change. A failed cycle with no records means starting the investigation again.",
      },
    ],

    faqHeading: "IVF in Mumbai — Frequently Asked Questions",

    cta: {
      heading: "Book a consultation at your nearest Mumbai centre",
      subtitle:
        "Choose the centre closest to you — Ghatkopar, Borivali, Vile Parle, Thane or Vashi. Bring any reports you already have.",
    },

    /* Mumbai is deliberately the loudest of the three: centred hero, a dark
     * "why" band, full-width centre rows, photo tiles for the doctors and
     * three price cards. Centres come before the areas list because a
     * reader in Mumbai is choosing a branch first. */
    layout: {
      hero: "centred",
      why: "band",
      areas: "grouped",
      centres: "rows",
      doctors: "tiles",
      eligibility: "split",
      process: "stepper",
      cost: "cards",
      siblings: "list",
      order: ["intro", "centres", "areas", "doctors", "why", "cost", "eligibility", "process", "siblings", "proof", "blogs", "calculators", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

export function ivfSurat(): CityTreatmentView {
  const f = CITY_FACTS.surat;
  const centres = centresFor("surat", f.labCentreSlug);
  const areas = areasFor("surat");

  return {
    slug: "ivf-treatment-in-surat",
    citySlug: "surat",
    cityName: "Surat",
    treatmentName: "IVF",

    /* Surat volumes are small but we already rank well — "ivf centre in
     * surat" at position 8.1, "best ivf centre in surat" at 6.8. These are
     * winnable with a page that actually targets them, which the previous
     * clone did not. */
    keywordTargets: [
      { term: "ivf centre in surat", volume: 70, note: "We sit at position 8.1 — a page aimed at this should move it." },
      { term: "ivf specialist in surat", volume: 70, note: "Position 7.1." },
      { term: "best ivf in surat", volume: 70, note: "Position 10.9." },
      { term: "best ivf centre in surat", volume: 50, note: "Position 6.8." },
      { term: "best iui center in surat", volume: 50 },
      { term: "best infertility doctor in surat", volume: 50 },
    ],

    meta: {
      title: "Best IVF Centre in Surat | IVF Hospital & Fertility Clinic",
      description:
        "IVF treatment in Surat at our ART-registered Lal Darwaja fertility centre. Cost from ₹1,93,000 with medicines. Serving Athwa, Adajan, Vesu, Piplod.",
    },

    hero: {
      eyebrow: "Bavishi Fertility Institute \u00b7 Lal Darwaja, Surat",
      h1: "IVF and Fertility Centre in",
      h1Em: "Surat",
      lead:
        "One centre at Lal Darwaja, ART-registered, serving Surat and South Gujarat — with the same laboratory standards the institute has run since 1998.",
      badges: ["Lal Darwaja, Surat", "ART-registered centre", "Serving South Gujarat", "Institute standards since 1998"],
    },

    introHeading: "IVF Treatment in Surat at Bavishi Fertility Institute",
    intro: [
      "Our Surat centre is at Lal Darwaja, near Station Road, and it serves Surat city along with the surrounding districts of South Gujarat. It is registered under the National ART Registry as GJ/ST/ART/I.2/2024/28.",
      "Surat is a city where a great many couples have historically travelled to Ahmedabad or Mumbai for IVF, and plenty still do. The reason we opened here is that the travel itself is a burden on a treatment that already asks a lot — eight to ten visits over three weeks, several at short notice. Being able to do the consultations, scans and monitoring in Surat changes what the cycle costs you in time off work and in money spent getting there. Related reading: [ICSI vs IVF: Do you actually need ICSI or is it being upsold to you?](/blogs/icsi-vs-ivf-do-you-actually-need-icsi-or-is-it-being-upsold-to-you).",
      "If you are looking for an **IVF centre in Surat**, the practical questions are the same anywhere: is the clinic ART registered, who is the specialist you will actually see, and what laboratory will handle your embryos. Our Surat unit runs to the institute's laboratory protocols, and the founding doctors from Ahmedabad review complex cases here. If you are comparing the **best IVF centre in Surat**, those three answers tell you more than any ranking list. Full detail sits on our [IVF](/treatments/ivf) page. Addresses and timings for all our centres are on the [Surat page](/locations/surat).",
    ],

    areasServed: {
      heading: "Fertility Treatment Across Surat — Areas We Serve",
      blurb:
        "The Lal Darwaja centre is central enough to be reachable from most of the city, and patients also travel in from Navsari, Bardoli and the wider South Gujarat belt.",
      areas,
    },

    why: {
      heading: "Why Surat Couples Choose Bavishi Fertility Institute",
      cards: [
        {
          title: "Treatment in Surat, not a trip to Ahmedabad",
          body: "Most of an IVF cycle is monitoring — scans and blood tests at short notice. Doing that locally rather than travelling 270 km each way is the single biggest practical difference for a Surat couple.",
        },
        {
          title: "ART registered",
          body: "The Lal Darwaja centre holds registration GJ/ST/ART/I.2/2024/28 under the ART (Regulation) Act 2021. This is a legal requirement for any IVF clinic, and worth confirming wherever you go in Surat.",
        },
        {
          title: "Institute protocols, not an independent franchise",
          body: "Surat is a unit of Bavishi Fertility Institute, which has run IVF since 1998. The stimulation protocols, laboratory standards and case review are the institute's, and the founding doctors are involved in difficult cases.",
        },
        {
          title: "Central location",
          body: "Lal Darwaja, near Station Road, is reachable from Athwa, Adajan, Vesu, Piplod, Citylight and Ghod Dod Road, and straightforward for patients coming in from outside the city by train.",
        },
      ],
    },

    centres,
    centresHeading: "Bavishi Fertility Institute Centres in Surat",
    doctors: doctorsFor("surat", "Surat", "IVF"),
    doctorsHeading: "IVF Doctors and Infertility Specialists at Bavishi Fertility Institute, Surat",
    doctorsBlurb:
      "Dr Deep Gajiwala leads the Surat centre. Dr Himanshu Bavishi, who founded the institute and has practised IVF since 1998, reviews complex cases across all units including Surat.",

    eligibility: {
      heading: "When Should a Surat Couple Move to IVF?",
      intro:
        "IVF is not the automatic answer to a year without conceiving. These are the situations where it is the appropriate treatment rather than a jump ahead:",
      items: [
        "Blocked or damaged fallopian tubes.",
        "Severe male-factor infertility — very low count, poor motility, or high DNA fragmentation.",
        "Three or more failed IUI cycles.",
        "Low [ovarian reserve](/treatments/ovarian-reserve), or age making further delay costly.",
        "Endometriosis that has not responded to surgery or medication.",
        "Unexplained infertility of two years or more, after a full work-up for both partners.",
        "A genetic condition in the family, where embryos should be tested before transfer.",
      ],
    },

    process: {
      heading: "The IVF Process at Bavishi Fertility Institute, Surat",
      blurb:
        "About three weeks from the first injection to the transfer, with eight to ten visits. Your doctor will tell you at the planning stage exactly which parts happen in Surat and what, if anything, needs to be done elsewhere.",
      steps: [
        { title: "Work-up and planning", body: "Hormone profile, scan and ovarian reserve for her; semen analysis for him. The protocol is built from those numbers." },
        { title: "Stimulation and monitoring", body: "Nine to twelve days of injections with three or four scans, all at Lal Darwaja." },
        { title: "Egg retrieval", body: "A twenty-minute procedure under short anaesthesia. You go home the same day." },
        { title: "Fertilisation", body: "Conventional IVF, or ICSI if the semen parameters require direct injection. You are told the fertilisation count the next morning." },
        { title: "Embryo culture", body: "Three to five days of culture. Where the numbers allow, embryos are grown to [blastocyst](/treatments/blastocyst-transfer) so the strongest can be chosen." },
        { title: "Transfer and the wait", body: "A short outpatient procedure without anaesthesia, then a pregnancy test about fourteen days later. Surplus embryos are frozen for a later attempt." },
      ],
    },

    cost: {
      heading: "IVF Cost in Surat — What You Are Actually Paying For",
      blurb:
        "Surat couples often weigh treatment here against travelling to Ahmedabad or Mumbai for it. There is nothing to weigh: the same institute, the same protocols, the same senior doctors — and the same price. These are our published figures at Lal Darwaja.",
      bands: [
        { label: "Under 35 years", price: "\u20B91,93,000" },
        { label: "35 to 40 years", price: "\u20B92,17,000" },
        { label: "Over 40 years", price: "\u20B92,41,000" },
      ],
      bandsNote:
        "Expected total cost of one IVF cycle including medicines. Age bands exist because stimulation medicine is the largest single line and the dose rises as ovarian reserve falls - it is not a surcharge.",
    },

    siblings: {
      heading: "Other Fertility Treatments at Bavishi Fertility Institute, Surat",
      blurb: "Not every couple needs IVF. Depending on the diagnosis, one of these may be the right place to start.",
      items: siblingsFor("surat", "Surat", "ivf"),
    },

    faqs: [
      {
        q: "Where is your IVF centre in Surat?",
        a: "At Lal Darwaja, near Station Road. It serves the whole of Surat — Athwa, Adajan, Vesu, Piplod, Citylight, Ghod Dod Road and the rest — as well as patients travelling in from Navsari, Bardoli and across South Gujarat.",
      },
      {
        q: "Is your Surat centre ART registered?",
        a: "Yes, as GJ/ST/ART/I.2/2024/28 under the ART (Regulation) Act 2021. Registration is mandatory for any clinic performing IVF, and you can ask to see the certificate at any clinic in Surat.",
      },
      {
        q: "Do I need to travel to Ahmedabad for any part of the cycle?",
        a: "Your doctor will tell you at the planning stage exactly what happens where, before you commit to anything. The point of the Surat centre is that the consultations, scans and monitoring — which make up most of the visits — are done locally.",
      },
      {
        q: "What does IVF cost in Surat?",
        a: "\u20B91,93,000 including medicines for a woman under 35, \u20B92,17,000 between 35 and 40, and \u20B92,41,000 over 40. Surat is priced exactly as Ahmedabad and Mumbai are — there is no premium or discount for the smaller city, and no saving to be had by travelling. ICSI is included. Your written itemised estimate follows the work-up at Lal Darwaja.",
      },
      {
        q: "Who will I see at the Surat centre?",
        a: "Dr Deep Gajiwala leads the centre. Complex cases are reviewed with [Dr Himanshu Bavishi](/doctors/himanshu-bavishi), who founded the institute in 1998. You will be told at your first visit who is responsible for your cycle.",
      },
      {
        q: "I had a failed IVF cycle elsewhere. Can you review it?",
        a: "Yes, and it is worth doing before starting again. Bring the complete records — protocol, drug doses, scan reports, fertilisation and embryo grades, and what was transferred. Those details usually explain what went wrong far better than a fresh round of tests.",
      },
    ],

    faqHeading: "IVF in Surat — Frequently Asked Questions",

    cta: {
      heading: "Book a consultation in Surat",
      subtitle:
        "At Lal Darwaja, near Station Road. Bring whatever reports you have, including any from a previous clinic.",
    },

    /* One centre, so Surat gets the layout a single centre suits: a split
     * hero, one large map panel, a doctor directory rather than a grid, a
     * vertical timeline and a dark price panel. Quietest of the three. */
    layout: {
      hero: "split",
      why: "splitList",
      areas: "chips",
      centres: "feature",
      doctors: "rows",
      eligibility: "split",
      process: "timeline",
      cost: "panel",
      siblings: "list",
      order: ["intro", "centres", "doctors", "why", "process", "eligibility", "cost", "areas", "siblings", "proof", "blogs", "calculators", "faqs"],
    },

    reviewsKey: f.reviewsKey,
  };
}

/* ---------------------------------------------------------------------
 * Registry. IVF for the three largest cities is written; the remaining
 * city × treatment combinations still render the old template until
 * their copy is written the same way.
 * ------------------------------------------------------------------ */

