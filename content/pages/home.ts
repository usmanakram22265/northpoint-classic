import type { Block } from "@/content/types";
import { business as b } from "@/lib/data/business";

const c = b.city;

export const homeMeta = {
  title: `${b.name} | Heating and AC repair in ${c}`,
  description: `${b.tagline}. AC repair, heating repair, new systems and maintenance across ${c}, with a written estimate before any work starts.`,
};

/**
 * Home. The one action is booking an appointment; calling is the second.
 * Copy is short enough to read on a phone screen.
 */
export const homeBlocks: Block[] = [
  {
    type: "hero",
    id: "top",
    h1: `${c} AC and heating,`,
    accent: "done right.",
    lead: `Family-owned since ${b.founded}. We find the real problem and put the price in writing before we start.`,
    image: "heroHome",
  },
  { type: "marquee", id: "places", label: "Neighborhoods and towns we serve" },
  {
    type: "services",
    id: "services",
    tone: "band",
    heading: "What can we fix or install?",
    intro: "Heating and cooling for homes, from a single repair to a new system.",
    bookingLine: "Not sure which one you need?",
    bookingDetail: "Tell us what the system is doing and we will work it out.",
  },
  {
    type: "steps",
    id: "how-it-works",
    tone: "page",
    heading: "What happens when you book?",
    intro:
      "From your first call to a comfortable house. You see the price in writing before any work starts.",
    steps: [
      {
        title: "Book your visit",
        body: "Use the form or call us, and tell us what the system is doing.",
        image: "stepHotUnit",
        when: "Online or by phone",
      },
      {
        title: "We set a time",
        body: "Our office calls to agree a visit time that suits you.",
        image: "stepTools",
        when: "Before the visit",
      },
      {
        title: "We find the problem",
        body: "A certified technician finds the cause, shows you, and writes down the price to fix it.",
        image: "stepEstimate",
        when: "On the visit",
      },
      {
        title: "We fix it right",
        body: "We do the work, test the system with you and clean up before we leave.",
        image: "stepWork",
        when: "Once you approve",
      },
    ],
  },
  {
    type: "reviews",
    id: "reviews",
    tone: "subtle",
    heading: "What do customers say?",
    intro: `Homeowners across ${c} on repairs, new systems and tune-ups.`,
    reviewIds: [1, 3, 6, 2, 8, 5],
  },
  {
    type: "split",
    id: "about",
    tone: "page",
    eyebrow: "From the owner",
    heading: `Why do ${c} homeowners choose ${b.shortName}?`,
    quote: `We have looked after ${c} homes since ${b.founded}, and we are still a family business. We treat every house like our own, and you get the price in writing before a single part is replaced.`,
    list: [`Family-owned since ${b.founded}`, ...b.certifications],
    signoff: `${b.owner.name}, ${b.owner.role.toLowerCase()}`,
    image: "owner",
  },
  {
    type: "band",
    id: "season",
    heading: `${c} summers are hard on an AC.`,
    body: `A yearly tune-up catches worn parts before the hot months. If it quits anyway, the ${b.emergency.label} is always answered.`,
    image: "bandOutdoorUnit",
  },
  {
    type: "areas",
    id: "areas",
    tone: "subtle",
    heading: `Which parts of ${c} do we cover?`,
    intro: `All of ${c} and the towns around it, with the same certified technicians and written prices wherever you live.`,
  },
  {
    type: "answer",
    id: "quick-answer",
    tone: "page",
    eyebrow: "Quick answer",
    question: `Who should you call for AC repair in ${c}?`,
    accent: `${c}?`,
    answer: `A family-owned ${c} company since ${b.founded}. We repair, replace and maintain home air conditioners, heat pumps and furnaces, and every job starts with a written estimate.`,
    factsHeading: "The facts at a glance",
  },
  {
    type: "faq",
    id: "faq",
    tone: "subtle",
    heading: "What do homeowners ask before they book?",
    items: [
      {
        q: "What happens after I book?",
        a: "Our office calls you the same business day to agree a visit time that suits you. Nothing is set until you have spoken to us.",
      },
      {
        q: "When can a technician come out?",
        a: `Book or call before ${b.sameDay.cutoff} on a ${b.sameDay.when} and we come out the same day. Outside office hours, the ${b.emergency.label} is answered by ${b.emergency.answeredBy}.`,
      },
      {
        q: "Will I know the cost before work starts?",
        a: "Yes. The technician explains what is wrong and gives you a written estimate before any work starts. You decide after that.",
      },
      {
        q: "Should I repair my AC or replace it?",
        a: "It depends on the age of the system, what the repair costs and how often it has needed one. If replacing makes more sense, the technician explains why and puts both prices in writing. The choice is yours.",
      },
      {
        q: "Are you insured?",
        a: `Yes. We carry ${b.insurance}, and our technicians are NATE-certified and EPA Section 608 certified.`,
      },
      {
        q: "Do you repair heating too?",
        a: "Yes. We repair furnaces and heat pumps as well as central air conditioners, and we install heat pumps and ductless mini-splits.",
      },
      {
        q: "Can I pay for a new system over time?",
        a: `Yes. Financing for replacement systems is available through ${b.financing.lenderLabel}, subject to credit approval. Ask on the call.`,
      },
    ],
  },
  {
    type: "book",
    id: "book",
    heading: "Ready to book your visit?",
    line: `${b.estimate.promise}, and a ${b.warranty.repairYears}-year warranty on repairs.`,
  },
];
