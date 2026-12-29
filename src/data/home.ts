export const conditions = [
  { title: "Major Depressive Disorder", href: "/conditions/major-depressive-disorder", text: "Low mood, loss of interest and low energy that last and affect daily life." },
  { title: "Generalized Anxiety Disorder", href: "/conditions/generalized-anxiety-disorder", text: "Constant worry that is hard to switch off and shows up in the body." },
  { title: "OCD", href: "/conditions/ocd", text: "Unwanted thoughts and repeated habits that take time and cause distress." },
  { title: "PTSD", href: "/conditions/ptsd", text: "Lasting effects after a frightening or very hard experience." },
  { title: "ADHD", href: "/conditions/adhd", text: "Trouble with focus, planning or restlessness, in children and adults." },
] as const;

export const planVisit = {
  eyebrow: "Plan your visit",
  title: "What to expect",
  lead: "A calm, unhurried first visit, in San Francisco or by video.",
  steps: [
    { title: "Request a visit", text: "Send a message or call. We reply within one working day." },
    { title: "Meet with your clinician", text: "You share your story and what you have tried. We listen and ask questions." },
    { title: "Decide together", text: "We explain our recommendations in plain language and agree on next steps with you." },
  ],
  cards: [
    { title: "Request a visit", text: "Tell us how we can help.", href: "/contact" },
    { title: "Insurance accepted", text: "See which plans we work with.", href: "/insurance" },
    { title: "Location", text: "Find our office and directions.", href: "/location" },
  ],
} as const;
