/** One service page. Same structure for every service. Photos: a = intro, b = process, c = what you receive. */
export type ServicePageData = {
  /** Route slug under /services/, e.g. "child-adhd" or "tms/depression" */
  slug: string;
  /** Short name used in breadcrumbs and "related" cards */
  name: string;
  seoDescription: string;
  hero: {
    title: string;
    lead: string;
    words: readonly string[];
    eyebrow: string;
    lede: string;
    image?: string;
  };
  intro: {
    eyebrow: string;
    title: string;
    image: string;
    alt: string;
    paragraphs: readonly string[];
    cta?: { label: string; href: string };
  };
  signs: {
    eyebrow: string;
    title: string;
    text: string;
    items: readonly { title: string; text: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    text: string;
    image: string;
    alt: string;
    steps: readonly { title: string; text: string }[];
  };
  gain: {
    eyebrow: string;
    title: string;
    image: string;
    alt: string;
    items: readonly string[];
  };
  faqs: {
    eyebrow: string;
    title: string;
    items: readonly { q: string; a: string }[];
  };
  cta: { title: string; text: string; label: string; href: string };
  /** Slugs of 2 or 3 related services */
  related?: readonly string[];
};
