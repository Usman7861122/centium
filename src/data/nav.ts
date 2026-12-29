// Site menu. Structure follows Dr. Ahmad's request (Dec 28). Each top item can open a dropdown.
export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navItems: NavItem[] = [
  { label: "Our Story", href: "/about", children: [
    { label: "About Centium Health", href: "/about" },
    { label: "Meet the Team", href: "/team" },
    { label: "Patient Experience", href: "/patient-experience" },
  ] },
  { label: "Conditions We Treat", href: "/conditions", children: [
    { label: "Major Depressive Disorder", href: "/conditions/major-depressive-disorder" },
    { label: "Generalized Anxiety Disorder", href: "/conditions/generalized-anxiety-disorder" },
    { label: "OCD", href: "/conditions/ocd" },
    { label: "PTSD", href: "/conditions/ptsd" },
    { label: "ADHD", href: "/conditions/adhd" },
  ] },
  { label: "Our Services", href: "/services", children: [
    { label: "Medication Management", href: "/services/medication-management" },
    { label: "Telehealth Services", href: "/services/telepsychiatry" },
    { label: "Transcranial Magnetic Stimulation (TMS)", href: "/services/tms" },
    { label: "Functional Health", href: "/services/functional-health" },
    { label: "Life Coaching", href: "/services/life-coaching" },
    { label: "Psychotherapy", href: "/services/psychotherapy" },
    { label: "Metabolic Psychiatry Program", href: "/services/metabolic-psychiatry" },
  ] },
  { label: "Refer a Patient", href: "/refer-a-patient" },
  { label: "Location", href: "/location" },
  { label: "Resources", href: "/resources", children: [
    { label: "Articles & Blog", href: "/blog" },
    { label: "Treatment FAQs", href: "/services/faq" },
    { label: "Mental Health Resources", href: "/resources/mental-health" },
    { label: "Insurance Accepted", href: "/insurance" },
  ] },
  { label: "Patient Portal", href: "/patient-portal", children: [
    { label: "Portal Login", href: "/patient-portal" },
    { label: "Pay a Bill", href: "/patient-portal#pay" },
  ] },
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
