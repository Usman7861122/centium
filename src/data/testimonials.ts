// SAMPLE WORDS. Replace with real, signed-off patient reviews and photos before launch.
// Keep claims general: no promises of results or cures.
export const testimonials = {
  eyebrow: "Patient voices",
  photo: "/images/testimonial.jpg",
  alt: "A smiling woman outdoors in soft sunlight",
  items: [
    { quote: "I felt heard from the first visit. Dr. Ahmad explained everything in plain words and never rushed me.", name: "Sarah M.", detail: "Adult care" },
    { quote: "Our son is calmer and more himself. The team kept in touch and answered every question.", name: "Daniel R.", detail: "Parent of a teen patient" },
    { quote: "After years of trying, TMS gave me a new option. Every visit felt easy and calm.", name: "Michael T.", detail: "TMS patient" },
    { quote: "Video visits made it simple to get care from home. The team always follows up.", name: "Eleanor P.", detail: "Video visit patient" },
  ],
  note: "Individual experiences vary.",
  // Page content. SAMPLE WORDS too: replace with real, signed-off reviews before launch.
  page: {
    featured: { quote: "I felt heard from the first visit. Dr. Ahmad explained everything in plain words and never rushed me. For the first time, I understood my own care plan.", name: "Sarah M.", detail: "Adult care" },
    more: [
      { quote: "Our son is calmer and more himself. The team kept in touch and answered every question.", name: "Daniel R.", detail: "Parent of a teen patient", tag: "Families" },
      { quote: "After years of trying, TMS gave me a new option. Every visit felt easy and calm.", name: "Michael T.", detail: "TMS patient", tag: "TMS" },
      { quote: "Video visits made it simple to get care from home. The team always follows up.", name: "Eleanor P.", detail: "Video visit patient", tag: "Video visits" },
      { quote: "The evaluation for our daughter was thorough and kind. We left with a clear plan and a team we trust.", name: "Priya K.", detail: "Parent of a child patient", tag: "Families" },
      { quote: "I was nervous about TMS. They explained each step, and I always knew what to expect.", name: "James L.", detail: "TMS patient", tag: "TMS" },
      { quote: "Finally a psychiatrist who listens. My questions were welcome, and nothing was decided without me.", name: "Anna V.", detail: "Adult care", tag: "Adults" },
      { quote: "The team worked with our school and pediatrician, so everyone was on the same page.", name: "Marcus and Dee B.", detail: "Parents of a teen patient", tag: "Families" },
      { quote: "I came for a second opinion and left with clarity. The visit was calm and unhurried.", name: "Robert C.", detail: "Second opinion", tag: "Adults" },
      { quote: "Short waits, kind staff, and a doctor who remembered my story. I never had to repeat myself.", name: "Lena H.", detail: "Adult care", tag: "Adults" },
      { quote: "My teen finally talks about how she feels. We are grateful for the patience and warmth we found here.", name: "Tom and Alisha G.", detail: "Parents of a teen patient", tag: "Families" },
      { quote: "The TMS team checked in at every session. I felt looked after the whole way, and the room was peaceful.", name: "Carla D.", detail: "TMS patient", tag: "TMS" },
      { quote: "I live far from the city, so video visits were a big help. Easy to join, and just as personal.", name: "Ben S.", detail: "Video visit patient", tag: "Video visits" },
    ],
    note: "Names are shortened to protect privacy. Individual experiences vary, and care is not the same for everyone.",
  },
} as const;
