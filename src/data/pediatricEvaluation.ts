import type { ServicePageData } from "./serviceTypes";

export const pe: ServicePageData = {
  slug: "pediatric-evaluation",
  name: "Pediatric evaluation",
  seoDescription:
    "A calm, thorough psychiatric evaluation for children and teens in San Francisco, with clear answers and a plan for your family. Led by Dr. Ferhad Ahmad, MD.",
  hero: {
    title: "Pediatric psychiatric evaluation",
    lead: "Understanding your child,",
    words: ["clearly", "calmly", "together"],
    eyebrow: "Child and adolescent care",
    lede: "A careful look at how your child thinks, feels and grows, so your family gets answers and a plan that fits.",
    image: "/images/hero.jpg",
  },
  intro: {
    eyebrow: "What it is",
    title: "A full picture, not a quick label",
    image: "/images/pediatric-a.jpg",
    alt: "A friendly doctor talking with a young boy and his mother",
    paragraphs: [
      "A pediatric psychiatric evaluation is a careful conversation about your child's emotions, behavior, learning and daily life. It helps us understand what is happening, why it may be happening, and what can help.",
      "Dr. Ahmad has fellowship training in child and adolescent psychiatry. He listens to parents and to the young person, and he explains what he sees in plain words.",
    ],
    cta: { label: "Request a visit", href: "/#contact" },
  },
  signs: {
    eyebrow: "When to consider it",
    title: "Signs it may be time",
    text: "Every child has hard days. An evaluation can help when a worry lasts, grows or gets in the way of daily life.",
    items: [
      { title: "Worry or fear that will not ease", text: "Constant worry, panic, or avoiding places and people." },
      { title: "Low mood or withdrawal", text: "Sadness, irritability, or less interest in things they once enjoyed." },
      { title: "Focus and energy", text: "Trouble paying attention, sitting still or finishing tasks." },
      { title: "Big feelings and behavior", text: "Strong anger, outbursts or conflict at home or at school." },
      { title: "Changes at school", text: "Falling grades, school refusal or trouble with friends." },
      { title: "Sleep, habits or rituals", text: "Sleep problems, repeated habits, or changes after a hard event." },
    ],
  },
  process: {
    eyebrow: "How it works",
    title: "What happens during an evaluation",
    text: "A clear path, with time to talk and no pressure.",
    image: "/images/pediatric-b.jpg",
    alt: "A therapist smiling at a young girl who plays with wooden blocks",
    steps: [
      { title: "You share your concerns", text: "We start with you. Parents describe what they see, and we gather the history, including past care and school reports if you have them." },
      { title: "Time with your child", text: "Dr. Ahmad meets your child in a relaxed way, at a pace that suits their age. Teens can also have time to talk on their own." },
      { title: "Putting it together", text: "We look at all the pieces: feelings, behavior, development, family, school and health." },
      { title: "Clear answers", text: "We explain what we found in everyday language and answer your questions." },
      { title: "A plan for your family", text: "You leave with a plan that may include therapy, school support, medicine, or simply watchful waiting. You decide each step with us." },
    ],
  },
  gain: {
    eyebrow: "What you receive",
    title: "Clarity you can use",
    image: "/images/pediatric-c.jpg",
    alt: "A mother holding her daughter close in warm evening light",
    items: [
      "A clear explanation of what is going on, without jargon",
      "A written summary of the findings and next steps",
      "Guidance for home and for school",
      "With your permission, a note for your pediatrician or school team",
    ],
  },
  faqs: {
    eyebrow: "Questions",
    title: "Good to know",
    items: [
      { q: "How long does an evaluation take?", a: "The first visit is longer than a usual appointment so nobody feels hurried. Sometimes we also suggest a short follow-up visit to finish the picture." },
      { q: "Should my child come to the first visit?", a: "Yes. Meeting your child helps us understand them best. We keep it relaxed and match it to their age." },
      { q: "Will my child need medicine?", a: "Not by default. Many children do well with therapy, routines and school support. If medicine could help, we talk through the choices and you decide." },
      { q: "Can we do it by video?", a: "Video visits are available for families in California. Ask us which option suits your child." },
      { q: "What should I bring?", a: "A list of any medicines, past reports or school notes if you have them, and your questions. Written down or not." },
      { q: "Is my child's information private?", a: "Yes. We share information with others, such as a school, only with your permission." },
    ],
  },
  cta: {
    title: "Ready to understand your child better?",
    text: "Send us a message. We reply within one working day.",
    label: "Request a visit",
    href: "/#contact",
  },
  related: ["child-adhd", "youth-depression", "childhood-anxiety"],
};
