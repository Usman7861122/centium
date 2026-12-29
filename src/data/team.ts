// Meet the Team. Add each new physician, nurse practitioner or therapist as another item in `team`.
// Dr. Ahmad's text is the exact copy he sent on Dec 28, 2026.
export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  photo: string;
  photoAlt: string;
  bio: string[];
};

export const team: TeamMember[] = [
  {
    slug: "ferhad-ahmad",
    name: "Ferhad Ahmad, MD",
    title: "Board-Certified Psychiatrist and Founder of Centium Health",
    photo: "/images/doctor.jpg",
    photoAlt: "Dr. Ferhad Ahmad, psychiatrist in San Francisco",
    bio: [
      "Dr. Ferhad Ahmad is a board-certified psychiatrist specializing in interventional psychiatry and the founder of Centium Health in San Francisco. He is fellowship-trained in child and adolescent psychiatry and provides psychiatric evaluations and medication management for conditions including depression, anxiety, ADHD, and obsessive-compulsive disorder (OCD).",
      "Dr. Ahmad brings a decade of clinical experience with transcranial magnetic stimulation (TMS). He works with patients who are exploring TMS for depression, including those who continue to struggle after trying medication.",
      "Dr. Ahmad takes a calm, collaborative approach to care. He asks patients what they’ve tried, what concerns them, and what they’d like to change in their daily lives. He explains his recommendations in plain language and makes room for questions before deciding on next steps together.",
      "His interest in how daily life shapes health began at UC San Diego, where he earned a bachelor’s degree in molecular biology and studied health care and social issues through a minor in humanities. Before medical school, he served with AmeriCorps VISTA in Houston, Texas, as a program coordinator for Family Pathfinders, which brought together local volunteers to support underserved families.",
      "After graduating from Ross University School of Medicine, Dr. Ahmad worked as a liaison for the liver, kidney, and pancreas transplant program at Mount Sinai Hospital in New York City. Working alongside the transplant psychiatrist showed him how deeply serious illness can affect a person’s emotional well-being. That experience inspired him to pursue the field of psychiatry.",
      "Dr. Ahmad completed his psychiatry residency and child and adolescent psychiatry fellowship at Louisiana State University Health Sciences Center, where he served as chief fellow. He chose to pursue child and adolescent psychiatry because he wanted to understand how difficulties that begin early in life can change over time and continue to affect people in adulthood. In his work with adults, Dr. Ahmad brings the same attention to early development that drew him to child psychiatry. Understanding what a person experienced growing up can help him put their current concerns in context and guide their care.",
      "Outside the office, Dr. Ahmad enjoys running, traveling, and volunteering in his community.",
    ],
  },
];
