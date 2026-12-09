// PLACEHOLDERS. Replace with the client's real details before launch.
export const contact = {
  eyebrow: "Get in touch",
  title: "Let’s talk",
  intro: "We reply within one working day.",
  timezone: "America/Los_Angeles",
  hoursSummary: "Mon to Fri, 9 AM to 5 PM",
  details: [
    { icon: "pin", label: "Visit", value: "San Francisco, CA", sub: "Street address to be confirmed", href: "" },
    { icon: "phone", label: "Call", value: "(415) 555-0100", sub: "", href: "tel:+14155550100" },
    { icon: "mail", label: "Email", value: "hello@centiumhealth.com", sub: "", href: "mailto:hello@centiumhealth.com" },
  ],
  // day: 0 = Sunday ... 6 = Saturday. open/close in 24h hours, null = closed.
  hours: [
    { day: 1, name: "Monday", open: 9, close: 17 },
    { day: 2, name: "Tuesday", open: 9, close: 17 },
    { day: 3, name: "Wednesday", open: 9, close: 17 },
    { day: 4, name: "Thursday", open: 9, close: 17 },
    { day: 5, name: "Friday", open: 9, close: 17 },
    { day: 6, name: "Saturday", open: null, close: null },
    { day: 0, name: "Sunday", open: null, close: null },
  ],
  reasons: ["New patient visit", "TMS consultation", "Child and adolescent care", "Adult psychiatric care", "Video visit", "Something else"],
  privacy: "Please do not share private medical details in this form. In an emergency, call 911 or 988.",
} as const;
