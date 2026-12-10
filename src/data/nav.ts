// Placeholder menu. Final pages will be confirmed with the client.
export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Approach", href: "/approach" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export const cta = { label: "Request a Visit", href: "/contact" };

// Short names for the Services mega menu. Full titles live in services.ts.
export const megaTitles: Record<string, string> = {
  interventional: "Interventional Psychiatry",
  "child-adolescent": "Child and Adolescent",
  adult: "Adult Psychiatric Care",
  access: "Care and Access",
  tms: "Transcranial Magnetic Stimulation (TMS)",
  "interventional-consultation": "Interventional treatment consultation",
  "treatment-resistant-depression": "Treatment-resistant depression clinic",
  "neuro-diagnostic-mapping": "Neuro-diagnostic and brain mapping",
  "pediatric-evaluation": "Pediatric psychiatric evaluations",
  "child-adhd": "Child and teen ADHD care",
  "youth-depression": "Youth depression and mood",
  "childhood-anxiety": "Childhood anxiety and panic",
  "pediatric-ocd": "Pediatric OCD",
  "school-consultations": "School and academic consultations",
  "family-medication-management": "Family-centered medication care",
  "adult-evaluation": "Comprehensive evaluations",
  "medication-management": "Medication management",
  "adult-adhd": "Adult ADHD",
  "adult-depression": "Depression and mood disorders",
  "adult-anxiety": "Anxiety, panic and social anxiety",
  "adult-ocd": "Adult OCD",
  "second-opinion": "Second opinions",
  telepsychiatry: "Telepsychiatry (video visits)",
  "collaborative-care": "Integrative and collaborative care",
  "tms-eligibility": "TMS eligibility check",
  faq: "Clinical FAQs",
  "crisis-resources": "Emergency and crisis resources",
};

// Service pages that live at their own address (not under /services/)
const servicePages: Record<string, string> = {
  "pediatric-evaluation": "/pediatric-evaluation",
};
export const serviceHref = (slug: string) => servicePages[slug] ?? `/services/${slug}`;
