export type CategoryPage = {
  id: "interventional" | "child-adolescent" | "adult" | "access";
  name: string;
  seoDescription: string;
  hero: { title: string; lead: string; words: readonly string[]; eyebrow: string; lede: string; image?: string };
  intro: { eyebrow: string; title: string; text: string };
  /** Fallback photo for cards whose service page has no photo */
  photo: string;
  photoAlt: string;
  /** Slugs shown as photo cards; the rest of the group appears as simple link rows */
  cards: readonly string[];
};

export const categories: Record<CategoryPage["id"], CategoryPage> = {
  interventional: {
    id: "interventional",
    name: "Interventional psychiatry",
    seoDescription:
      "Advanced, non-drug treatment for depression and OCD in San Francisco, including TMS, for when medication has not been enough. Dr. Ferhad Ahmad, MD.",
    hero: {
      title: "Interventional psychiatry",
      lead: "More options when medicine has",
      words: ["not helped", "not worked", "not been enough"],
      eyebrow: "Interventional psychiatry",
      lede: "Advanced, neurotechnology-based care for people who need more than medication.",
    },
    intro: {
      eyebrow: "Our flagship care",
      title: "More options when medicine has not been enough",
      text: "Dr. Ahmad has worked with TMS for more than ten years. Here you can learn how it works, who it may help, and how we plan care with you.",
    },
    photo: "/images/services/interventional.jpg",
    photoAlt: "A calm, bright consultation room",
    cards: ["tms", "interventional-consultation", "treatment-resistant-depression", "neuro-diagnostic-mapping"],
  },
  "child-adolescent": {
    id: "child-adolescent",
    name: "Child and adolescent psychiatry",
    seoDescription:
      "Fellowship-trained psychiatric care for children and teens in San Francisco, built around the family. Evaluations, ADHD, anxiety, depression, OCD and more.",
    hero: {
      title: "Child and adolescent psychiatry",
      lead: "Care for young people, built on",
      words: ["trust", "listening", "teamwork"],
      eyebrow: "Child and adolescent",
      lede: "Fellowship-trained care for kids and teens, built around the whole family.",
    },
    intro: {
      eyebrow: "For kids, teens and parents",
      title: "Care that listens to the whole family",
      text: "Dr. Ahmad completed fellowship training in child and adolescent psychiatry. He talks with parents and young people, explains things in plain words, and plans each step with you.",
    },
    photo: "/images/services/child-adolescent.jpg",
    photoAlt: "A mother and daughter standing close together",
    cards: ["pediatric-evaluation", "child-adhd", "youth-depression", "childhood-anxiety", "pediatric-ocd", "school-consultations", "family-medication-management"],
  },
  adult: {
    id: "adult",
    name: "Adult psychiatric care",
    seoDescription:
      "Thoughtful psychiatric care for adults in San Francisco: evaluations, medication management, ADHD, depression, anxiety, OCD and second opinions.",
    hero: {
      title: "Adult psychiatric care",
      lead: "Care for adults that is",
      words: ["thoughtful", "unhurried", "personal"],
      eyebrow: "Adult psychiatric care",
      lede: "Core psychiatric services for adults, with time to talk and a plan that suits your life.",
    },
    intro: {
      eyebrow: "For adults",
      title: "A clear picture, and a plan you understand",
      text: "From a first evaluation to ongoing care, we take the time to understand you. You hear your options in plain words, and you decide each step with us.",
    },
    photo: "/images/services/adult.jpg",
    photoAlt: "A woman resting quietly by a bright window",
    cards: ["adult-evaluation", "medication-management", "adult-adhd", "adult-depression", "adult-anxiety", "adult-ocd", "second-opinion"],
  },
  access: {
    id: "access",
    name: "Care and access",
    seoDescription:
      "How care is delivered at Centium Health, and the quickest ways to get started: video visits across California, collaborative care and a TMS eligibility check.",
    hero: {
      title: "Care and access",
      lead: "Getting started is",
      words: ["simple", "flexible", "supported"],
      eyebrow: "Care and access",
      lede: "How care is delivered, and the quickest ways to begin.",
    },
    intro: {
      eyebrow: "Ways to begin",
      title: "Choose what suits you",
      text: "Meet us in San Francisco or by video from anywhere in California. We can also work with your pediatrician, therapist or school, with your permission.",
    },
    photo: "/images/services/access.jpg",
    photoAlt: "A woman talking during a video visit",
    cards: ["telepsychiatry", "collaborative-care", "tms-eligibility"],
  },
};
