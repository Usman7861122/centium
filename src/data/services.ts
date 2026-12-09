// Services content only. Structure and placement are decided later, per section.
// Source: client note. "confirm" marks items the client must confirm are offered.

export type Service = {
  slug: string;
  title: string;
  note?: string;
  confirm?: boolean;
  children?: { slug: string; title: string }[];
};

export type ServiceGroup = {
  id: "interventional" | "child-adolescent" | "adult" | "access";
  title: string;
  intro: string;
  flagship?: boolean;
  items: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "interventional",
    title: "Interventional Psychiatry",
    intro: "Advanced, neurotechnology-based treatment for when medication is not enough.",
    flagship: true,
    items: [
      {
        slug: "tms",
        title: "Transcranial Magnetic Stimulation (TMS)",
        note: "Primary feature page",
        children: [
          { slug: "tms/depression", title: "TMS for depression and treatment-resistant depression" },
          { slug: "tms/ocd", title: "TMS for OCD (FDA-cleared indication)" },
          { slug: "tms/what-to-expect", title: "What to expect: your TMS treatment journey" },
        ],
      },
      { slug: "interventional-consultation", title: "Interventional treatment consultation", note: "For patients seeking alternatives when medication fails" },
      { slug: "treatment-resistant-depression", title: "Treatment-resistant depression (TRD) clinic" },
      { slug: "spravato-ketamine", title: "Spravato® / ketamine consultation", confirm: true, note: "Include only if offered or being launched" },
      { slug: "neuro-diagnostic-mapping", title: "Neuro-diagnostic and mapping services", note: "TMS protocol planning and brain mapping" },
    ],
  },
  {
    id: "child-adolescent",
    title: "Child and Adolescent Psychiatry",
    intro: "Fellowship-trained care for kids and teens, built around the family.",
    items: [
      { slug: "pediatric-evaluation", title: "Pediatric psychiatric evaluations", note: "Comprehensive assessment for kids and teens" },
      { slug: "child-adhd", title: "Child and adolescent ADHD care", note: "Diagnosis, executive function support, medication management" },
      { slug: "youth-depression", title: "Youth depression and mood disorders" },
      { slug: "childhood-anxiety", title: "Childhood anxiety and panic disorders" },
      { slug: "pediatric-ocd", title: "Pediatric obsessive-compulsive disorder (OCD)" },
      { slug: "school-consultations", title: "School and academic consultations", note: "IEP/504 coordination and school collaboration" },
      { slug: "family-medication-management", title: "Family-centered medication management" },
    ],
  },
  {
    id: "adult",
    title: "Adult Psychiatric Care",
    intro: "Core psychiatric services for adults.",
    items: [
      { slug: "adult-evaluation", title: "Comprehensive psychiatric evaluations", note: "New patient diagnostic assessments" },
      { slug: "medication-management", title: "Psychiatric medication management", note: "Evidence-based pharmacotherapy and ongoing optimization" },
      { slug: "adult-adhd", title: "Adult ADHD evaluation and management" },
      { slug: "adult-depression", title: "Adult depression and mood disorders" },
      { slug: "adult-anxiety", title: "Anxiety, panic and social anxiety care" },
      { slug: "adult-ocd", title: "Adult obsessive-compulsive disorder (OCD)" },
      { slug: "second-opinion", title: "Second opinion and diagnostic consultations", note: "For complex or treatment-unresponsive cases" },
    ],
  },
  {
    id: "access",
    title: "Specialized Care and Access",
    intro: "How care is delivered, and the quickest ways to get started.",
    items: [
      { slug: "telepsychiatry", title: "Telepsychiatry / virtual care", note: "San Francisco and California-wide video visits" },
      { slug: "collaborative-care", title: "Integrative and collaborative care", note: "Co-managing with primary physicians, therapists and schools" },
      { slug: "tms-eligibility", title: "TMS eligibility check", note: "Quick screener / intake page" },
      { slug: "faq", title: "Clinical FAQs" },
      { slug: "crisis-resources", title: "Emergency and crisis resources" },
    ],
  },
];

// Call-to-action banner copy from the client note
export const servicesCta = {
  label: "Schedule a TMS consultation",
  secondary: "Request an evaluation",
  href: "/contact",
};
