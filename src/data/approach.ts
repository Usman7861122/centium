// Approach page words. Written fresh from the facts we have: board-certified, child and adolescent fellowship,
// 10+ years of TMS, kids to adults, San Francisco plus video visits in California, reply within one working day.
// Check every line with the client. Medical claims are kept general on purpose.
export const approach = {
  hero: {
    eyebrow: "Our approach",
    title: "Psychiatric care that is personal",
    lead: "Psychiatric care that is",
    words: ["personal", "unhurried", "clear"],
    lede: "Good care starts with time, honest answers and a plan you understand. Here is how that looks at Centium.",
    image: "/images/hero.jpg",
  },
  steps: {
    eyebrow: "How it works",
    title: "Your care, step by step",
    text: "A simple path from your first message to care that fits your life.",
    items: [
      { title: "Reach out", text: "Send a message or call. We reply within one working day and help you choose the right first visit." },
      { title: "Your first visit", text: "Dr. Ahmad takes the time to hear your story, your goals and your questions, in San Francisco or by video." },
      { title: "Your plan, together", text: "You hear your options in plain words. Nothing is decided for you, and nothing is rushed." },
      { title: "Care that continues", text: "We check in, adjust the plan as life changes, and stay in touch between visits." },
    ],
  },
  ages: {
    eyebrow: "Who we help",
    title: "One practice for the whole family",
    cards: [
      {
        title: "Children and teens",
        text: "Care shaped around the young person and their family, led by a doctor with fellowship training in child and adolescent psychiatry.",
        image: "/images/approach-teens.jpg",
        alt: "A teenage girl listening during a session with her doctor",
        href: "/services#child-adolescent",
        link: "Child and adolescent care",
      },
      {
        title: "Adults",
        text: "Thoughtful evaluations and ongoing care for adults, with time to talk and a plan that suits your daily life.",
        image: "/images/approach-adults.jpg",
        alt: "A woman talking with her doctor in a warm, quiet room",
        href: "/services#adult",
        link: "Adult psychiatric care",
      },
      {
        title: "When medication is not enough",
        text: "Dr. Ahmad has worked with TMS for more than ten years, a non-drug treatment we can talk through if it may help you.",
        image: "/images/services/interventional.jpg",
        alt: "A calm, bright consultation room",
        href: "/services#interventional",
        link: "Interventional psychiatry",
      },
    ],
  },
  firstVisit: {
    eyebrow: "Before you come",
    title: "What to expect at your first visit",
    image: "/images/approach-welcome.jpg",
    alt: "A doctor greeting a patient with a handshake in a bright clinic",
    points: [
      { title: "Time to talk", text: "The first visit is longer than a usual appointment, so you never feel hurried." },
      { title: "Your questions first", text: "Ask anything. We explain what we see and what it means in everyday language." },
      { title: "A clear next step", text: "You leave knowing what happens next, and how to reach us." },
    ],
    bring: {
      title: "It helps to bring",
      items: ["A list of any medicines you take now", "Notes or records from past care, if you have them", "Your questions, written down or not"],
    },
  },
  faqs: {
    eyebrow: "Questions",
    title: "Good to know",
    items: [
      { q: "How quickly will you reply?", a: "We reply to every message within one working day." },
      { q: "Can I see Dr. Ahmad by video?", a: "Yes. You can meet in our San Francisco office, or by video from anywhere in California." },
      { q: "Do you treat children and teens?", a: "Yes. Dr. Ahmad has fellowship training in child and adolescent psychiatry, and also cares for adults." },
      { q: "What is TMS?", a: "Transcranial magnetic stimulation is a non-drug treatment that uses magnetic pulses. Dr. Ahmad can explain whether it may be an option for you." },
      { q: "Will I have to take medication?", a: "Not by default. We talk through all the options with you, and you decide together with Dr. Ahmad." },
      { q: "What if I am in crisis?", a: "Centium is not an emergency service. In an emergency, call 911, or call or text 988 for the Suicide and Crisis Lifeline." },
    ],
  },
  cta: { title: "Let’s find the right next step", text: "Send a message and we will reply within one working day.", label: "Request a visit", href: "/#contact" },
} as const;
