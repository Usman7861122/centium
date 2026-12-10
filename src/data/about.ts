// About page words. Draft copy that uses only facts from the client note. Check every line with the client.
// TODO (client): medical school, residency, hospital roles, languages spoken, a personal line about why he practices.
export const about = {
  hero: {
    eyebrow: "About Centium",
    title: "Care that starts with listening",
    lead: "Care that starts with",
    words: ["listening", "trust", "you"],
    lede: "Centium Health is a psychiatry practice in San Francisco, led by Dr. Ferhad Ahmad. We help children, teens and adults feel understood and move forward.",
    image: "/images/hero.jpg",
  },
  story: {
    eyebrow: "Meet your psychiatrist",
    name: "Ferhad Ahmad, MD",
    role: "Board-certified psychiatrist and founder of Centium Health",
    photo: "/images/doctor.jpg",
    photoAlt: "Dr. Ferhad Ahmad, psychiatrist in San Francisco",
    lead: "A calm, collaborative approach to care.",
    paragraphs: [
      "Dr. Ahmad is a board-certified psychiatrist with fellowship training in child and adolescent psychiatry. He cares for children, teens and adults, so one practice can support a whole family.",
      "He has worked with transcranial magnetic stimulation (TMS) for more than ten years. When medication is not enough, he can explain TMS clearly and help you decide if it is right for you.",
      "Visits are unhurried and personal. Dr. Ahmad explains his recommendations in plain language, and makes room for your questions before you decide on next steps together.",
    ],
  },
  credentials: {
    eyebrow: "Credentials",
    title: "Training you can rely on",
    text: "Years of specialist training and hands-on experience, behind every visit.",
    items: [
      { icon: "shield", label: "Certified", value: "Board-certified", text: "Psychiatric care led by a board-certified physician." },
      { icon: "cap", label: "Fellowship", value: "Child and adolescent psychiatry", text: "Specialist training in the care of young people." },
      { icon: "pulse", label: "Experience", value: "10+ years of TMS", text: "A decade of experience with non-drug treatment." },
    ],
  },
  approach: {
    eyebrow: "How we work",
    title: "Four promises we keep",
    items: [
      { title: "We listen first", text: "Your story comes before any diagnosis or plan." },
      { title: "We use plain words", text: "No jargon. You always know what we recommend and why." },
      { title: "We choose with you", text: "Treatment is a shared decision, never a script." },
      { title: "We stay in touch", text: "Your team follows up, so you are never left guessing." },
    ],
  },
  practice: {
    eyebrow: "The practice",
    title: "Visit your way",
    text: "Meet us in San Francisco, or see Dr. Ahmad by video from home anywhere in California.",
    cards: [
      { title: "In San Francisco", text: "A quiet, private office for unhurried visits.", image: "/images/services/interventional.jpg", alt: "A calm, bright consultation room" },
      { title: "By video", text: "The same care and the same doctor, from where you feel comfortable.", image: "/images/services/access.jpg", alt: "A patient on a video visit at home" },
    ],
  },
  cta: { title: "Ready to take the first step?", text: "Send a message and we will reply within one working day.", label: "Request a visit", href: "/#contact" },
} as const;
