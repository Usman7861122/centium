// Pages added after Dr. Ahmad's Dec 28 revision request. DRAFT COPY: general, careful wording.
// Dr. Ahmad must review every page, and confirm the four new services, insurance, address and portal links.
export type Info = {
  path: string; title: string; lead: string; words: string[]; eyebrow: string; lede: string; description: string;
  image?: string;
  intro: string[];
  listTitle?: string; list?: string[];
  helpTitle?: string; help?: string[];
  faqs?: { q: string; a: string }[];
  crumbs: { label: string; href?: string }[];
  kind?: "condition" | "service" | "plain";
};

const H = { label: "Home", href: "/" };
const cond = (slug: string, title: string, rest: Omit<Info, "path" | "title" | "crumbs" | "eyebrow" | "kind">): Info => ({
  path: `conditions/${slug}`, title, eyebrow: "Conditions We Treat", kind: "condition",
  crumbs: [H, { label: "Conditions We Treat", href: "/conditions" }, { label: title }], ...rest,
});
const svc = (slug: string, title: string, rest: Omit<Info, "path" | "title" | "crumbs" | "eyebrow" | "kind">): Info => ({
  path: `services/${slug}`, title, eyebrow: "Our Services", kind: "service",
  crumbs: [H, { label: "Our Services", href: "/services" }, { label: title }], ...rest,
});

const visitFaq = { q: "How do I get started?", a: "Send us a message or call. We reply within one working day and help you book a first visit, in San Francisco or by video." };

export const infoPages: Info[] = [
  cond("major-depressive-disorder", "Major Depressive Disorder", {
    lead: "Support for", words: ["low mood", "heavy days", "feeling stuck"], lede: "Depression is common and treatable. We take time to understand what you are going through.",
    description: "Evaluation and treatment of major depressive disorder in San Francisco, including medication care and TMS, with Dr. Ferhad Ahmad.",
    intro: ["Major depressive disorder is more than a few bad days. It can bring a low or empty mood, loss of interest, poor sleep, low energy and trouble concentrating, and it can last for weeks or longer.", "At Centium, we look at how your symptoms developed over time, and at your health, daily life and what you have already tried. Then we build a plan with you."],
    listTitle: "Signs that may point to depression", list: ["Low, flat or empty mood most days", "Less interest in things you used to enjoy", "Changes in sleep or appetite", "Low energy or feeling slowed down", "Trouble focusing or making decisions", "Feeling worthless or very guilty"],
    helpTitle: "How we can help", help: ["A careful evaluation and a clear explanation", "Medication management, with regular check-ins", "Transcranial magnetic stimulation (TMS) for people who are exploring it, including those who continue to struggle after trying medication", "Video visits when that is easier for you"],
    faqs: [{ q: "What if medication has not helped?", a: "Many people try more than one medication. Dr. Ahmad can talk with you about other options, including TMS, and whether they may suit you." }, visitFaq],
  }),
  cond("generalized-anxiety-disorder", "Generalized Anxiety Disorder", {
    lead: "Care for", words: ["constant worry", "racing thoughts", "tension"], lede: "Worry that will not switch off is not a flaw. It can be understood and treated.",
    description: "Evaluation and treatment of generalized anxiety disorder in San Francisco with Dr. Ferhad Ahmad.",
    intro: ["Generalized anxiety disorder means worrying a lot, about many things, on most days, and finding it hard to stop. It often comes with tension, restlessness and poor sleep.", "We start by listening. Then we look at what is driving the worry and agree on a plan that fits your life."],
    listTitle: "Signs that may point to anxiety", list: ["Worry that is hard to control", "Feeling on edge or restless", "Tiredness and muscle tension", "Trouble sleeping", "Trouble concentrating", "Feeling irritable"],
    helpTitle: "How we can help", help: ["A thorough evaluation of your symptoms and history", "Medication management when it is right for you", "Clear explanations, so you know what to expect", "Care for teens and adults, in person or by video"],
    faqs: [visitFaq],
  }),
  cond("ocd", "OCD", {
    lead: "Understanding", words: ["unwanted thoughts", "repeated habits", "OCD"], lede: "Obsessive-compulsive disorder is a medical condition. Help is available, for children and adults.",
    description: "Evaluation and treatment of obsessive-compulsive disorder (OCD) in children, teens and adults in San Francisco with Dr. Ferhad Ahmad.",
    intro: ["OCD involves unwanted thoughts, images or urges (obsessions) and actions repeated to ease the distress (compulsions). They can take up a lot of time and get in the way of daily life.", "Dr. Ahmad provides evaluations and medication management for OCD, and has fellowship training in child and adolescent psychiatry."],
    listTitle: "Signs that may point to OCD", list: ["Unwanted thoughts that keep coming back", "Checking, washing or counting again and again", "Strong need for things to feel “just right”", "Spending an hour or more a day on these habits", "Avoiding places or tasks because of them", "Distress when the habit is not done"],
    helpTitle: "How we can help", help: ["A careful evaluation, including how symptoms began", "Medication management", "Involving parents and families when we care for young people", "A calm place to ask questions"],
    faqs: [visitFaq],
  }),
  cond("ptsd", "PTSD", {
    lead: "Care after", words: ["trauma", "hard experiences", "fear"], lede: "What happened to you matters. We go at a pace that feels safe.",
    description: "Evaluation and treatment support for post-traumatic stress disorder (PTSD) in San Francisco at Centium Health.",
    intro: ["Post-traumatic stress disorder can follow a frightening or deeply upsetting event. It may bring upsetting memories, nightmares, feeling on guard, or avoiding reminders.", "We do not ask you to relive anything before you are ready. We listen, explain your options in plain words, and plan care together."],
    listTitle: "Signs that may point to PTSD", list: ["Upsetting memories or nightmares", "Feeling jumpy or always on guard", "Avoiding people, places or reminders", "Feeling numb or cut off", "Trouble sleeping or concentrating", "Strong guilt or negative thoughts"],
    helpTitle: "How we can help", help: ["A careful, respectful evaluation", "Medication management for symptoms such as poor sleep or anxiety", "Help connecting with a therapist when that would add support", "Video visits if coming in feels hard"],
    faqs: [{ q: "What if I am in crisis?", a: "Call 911 for immediate danger, or call or text 988 any time for crisis support." }, visitFaq],
  }),
  cond("adhd", "ADHD", {
    lead: "Clear support for", words: ["focus", "planning", "busy minds"], lede: "ADHD can look different in children, teens and adults. A careful evaluation is the first step.",
    description: "ADHD evaluation and medication management for children, teens and adults in San Francisco with Dr. Ferhad Ahmad.",
    intro: ["ADHD can affect attention, organization, restlessness and impulse control. It often starts in childhood, and it can continue into adult life.", "Dr. Ahmad is fellowship-trained in child and adolescent psychiatry. He evaluates and treats ADHD in young people and adults."],
    listTitle: "Signs that may point to ADHD", list: ["Trouble staying focused on tasks", "Losing things or missing details", "Difficulty planning or finishing work", "Restlessness or feeling driven by a motor", "Interrupting or acting before thinking", "Symptoms that began in childhood"],
    helpTitle: "How we can help", help: ["A thorough evaluation, including history from childhood", "Medication management with regular follow-up", "Working with families and, when helpful, schools", "Plain-language explanations of every recommendation"],
    faqs: [visitFaq],
  }),
  svc("functional-health", "Functional Health", {
    lead: "Care that looks at the", words: ["whole person", "bigger picture", "full story"], lede: "How you feel is connected to your body, habits and daily life.",
    description: "Functional health approach to psychiatric care at Centium Health in San Francisco.",
    intro: ["Mental health and physical health are linked. Sleep, nutrition, activity, medical conditions and stress can all shape how a person feels.", "In functional health care, we look at these pieces together, so your plan reflects the whole person."],
    helpTitle: "What this can include", help: ["A review of your health history and daily routines", "Talking about sleep, movement, nutrition and stress", "Coordinating with your other doctors when helpful"],
    faqs: [visitFaq],
  }),
  svc("life-coaching", "Life Coaching", {
    lead: "Support to", words: ["move forward", "build habits", "reach goals"], lede: "Practical, goal-focused support alongside your care.",
    description: "Life coaching at Centium Health in San Francisco.",
    intro: ["Life coaching is practical and focused on the future. It helps you set goals, build habits and make steady progress in daily life.", "Coaching is different from psychiatric treatment. It can be a helpful addition when you want structure and support."],
    helpTitle: "What this can include", help: ["Setting clear, realistic goals", "Building routines that support your well-being", "Regular check-ins to keep you on track"],
    faqs: [visitFaq],
  }),
  svc("psychotherapy", "Psychotherapy", {
    lead: "A space to", words: ["talk", "understand", "heal"], lede: "Talk therapy gives you time and support to work through what you are facing.",
    description: "Psychotherapy at Centium Health in San Francisco.",
    intro: ["Psychotherapy, or talk therapy, is a way to work through difficult feelings, relationships and life events with a trained clinician.", "It can be used on its own or together with medication care. We will help you find what fits."],
    helpTitle: "What this can include", help: ["Regular sessions with a therapist", "A plan shaped around your goals", "Coordinated care with your psychiatric clinician"],
    faqs: [visitFaq],
  }),
  svc("metabolic-psychiatry", "Metabolic Psychiatry Program", {
    lead: "Looking at the link between", words: ["body", "brain", "mood"], lede: "A program that looks at how metabolic health and mental health connect.",
    description: "Metabolic psychiatry program at Centium Health in San Francisco.",
    intro: ["Metabolic health, such as blood sugar, weight and energy use, and mental health can influence each other.", "Our metabolic psychiatry program looks at both together, so care considers the whole person."],
    helpTitle: "What this can include", help: ["A review of your physical and mental health history", "Talking about how medication, food and activity may affect each other", "Working with your other health providers"],
    faqs: [visitFaq],
  }),
  { path: "refer-a-patient", title: "Refer a Patient", eyebrow: "For clinicians", lead: "Referring a patient to", words: ["Centium", "us", "our care"], kind: "plain",
    lede: "We welcome referrals from physicians, therapists, schools and other clinicians.",
    description: "Refer a patient to Centium Health, a psychiatry practice in San Francisco for children, adolescents and adults.",
    crumbs: [H, { label: "Refer a Patient" }],
    intro: ["Thank you for trusting us with your patient. We provide complete, meticulous and compassionate psychiatric care for children, adolescents and adults, and we keep referring clinicians informed.", "Send us a message with the reason for referral and the best way to reach you. Please do not include detailed health information in the first message."],
    helpTitle: "What happens after you refer", help: ["We contact you or the patient within one working day", "We schedule an evaluation, in person or by video", "With permission, we share a summary of our recommendations"] },
  { path: "location", title: "Location", eyebrow: "Visit us", lead: "Find us in", words: ["San Francisco", "the city", "person or online"], kind: "plain",
    lede: "Visit us in San Francisco, or meet by video from anywhere in California.",
    description: "Centium Health office location, hours and directions in San Francisco, CA.",
    crumbs: [H, { label: "Location" }],
    intro: ["Our office is in San Francisco. The street address and directions will be shown here once confirmed.", "Prefer not to travel? Video visits are available for patients in California."] },
  { path: "insurance", title: "Insurance Accepted", eyebrow: "Resources", lead: "Understanding your", words: ["coverage", "costs", "options"], kind: "plain",
    lede: "We will help you understand how your visit may be covered.",
    description: "Insurance information for Centium Health, psychiatry in San Francisco.",
    crumbs: [H, { label: "Resources" }, { label: "Insurance Accepted" }],
    intro: ["The list of insurance plans we accept will be shown on this page once confirmed.", "In the meantime, call or send us a message with your plan name. We will tell you what we can about your coverage before your first visit."],
    helpTitle: "Before your visit", help: ["Have your insurance card ready", "Ask your plan about mental health benefits", "Tell us if you have questions about costs"] },
  { path: "resources/mental-health", title: "Mental Health Resources", eyebrow: "Resources", lead: "Help and information when you", words: ["need it", "want it", "ask"], kind: "plain",
    lede: "Trusted places to turn for support and information.",
    description: "Mental health and crisis resources from Centium Health in San Francisco.",
    crumbs: [H, { label: "Resources" }, { label: "Mental Health Resources" }],
    intro: ["If you or someone else is in immediate danger, call 911. For free, private crisis support any time, call or text 988, the Suicide and Crisis Lifeline. You can also text HOME to 741741 to reach the Crisis Text Line."],
    listTitle: "More places to learn", list: ["National Institute of Mental Health (nimh.nih.gov)", "National Alliance on Mental Illness (nami.org)", "SAMHSA treatment locator (findtreatment.gov)"],
    help: [] },
  { path: "blog", title: "Articles & Blog", eyebrow: "Resources", lead: "Reading on", words: ["mental health", "care", "well-being"], kind: "plain",
    lede: "Articles from the Centium team.",
    description: "Articles and news on psychiatry and mental health from Centium Health in San Francisco.",
    crumbs: [H, { label: "Resources" }, { label: "Articles & Blog" }],
    intro: ["Our first articles are in preparation. Check back soon, or send us a message if there is a topic you would like us to cover."] },
  { path: "patient-portal", title: "Patient Portal", eyebrow: "Patients", lead: "Your care,", words: ["online", "in one place", "at hand"], kind: "plain",
    lede: "Log in to your portal or pay a bill.",
    description: "Patient portal login and bill payment for Centium Health patients.",
    crumbs: [H, { label: "Patient Portal" }],
    intro: ["The secure portal link for Portal Login and Pay a Bill will be added here once it is set up. Until then, please call or email us and we will help."] },
];
