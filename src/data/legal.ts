// LEGAL PAGES. Starting drafts written in plain English for a California psychiatry practice.
// They are NOT legal advice. The practice's lawyer must review and approve them before launch.
// Items in [square brackets] are blanks to fill in with real details.
export type LegalSection = { h: string; p?: string[]; li?: string[] };
export type LegalPage = { slug: string; title: string; lead: string; words: string[]; lede: string; updated: string; sections: LegalSection[] };

const updated = "December 10, 2026";
const contactLine = "Centium Health, San Francisco, CA. Email: hello@centiumhealth.com. Phone: (415) 555-0100.";

export const legalPages: LegalPage[] = [
  {
    slug: "privacy", title: "Privacy policy", lead: "How we look after", words: ["your data", "your privacy", "your trust"],
    lede: "What we collect on this website, why we collect it, and the choices you have.", updated,
    sections: [
      { h: "About this policy", p: ["This policy covers this website only. It does not cover your medical records. Those are protected under our Notice of Privacy Practices, which explains how we use and share health information.", "Please do not send private medical details through the website form, by email or by text. These are not secure ways to share health information."] },
      { h: "What we collect", li: ["Details you give us, such as your name, email, phone number and message when you use the contact form.", "Basic technical data, such as browser type, device type, pages visited and approximate location. We collect this only if you accept analytics cookies.", "Your cookie choices, so we do not ask you again on every visit."] },
      { h: "How we use it", li: ["To reply to your message and arrange a visit.", "To keep the website secure and working well.", "To understand which pages are helpful, so we can improve them (only with your permission).", "To follow the law."] },
      { h: "Who we share it with", p: ["We do not sell your personal information. We do not share it for cross-context behavioral advertising.", "We use trusted service providers to run the site, for example hosting, form handling and analytics. They may only use your data to provide their service to us."] },
      { h: "How long we keep it", p: ["We keep website messages only as long as needed to answer you and meet legal duties. Cookie choices are kept for up to 12 months."] },
      { h: "Your rights", p: ["If you live in California, you may ask us to tell you what personal information we hold, to correct it or to delete it. You may also ask us not to sell or share it, although we do not do either. We will not treat you unfairly for using these rights.", "To make a request, contact us using the details below. We may need to confirm who you are first."] },
      { h: "Children", p: ["This website is for adults, including parents and guardians. We do not knowingly collect information from children under 13 through the website."] },
      { h: "Changes and contact", p: ["We may update this policy. The date at the top shows when it last changed.", contactLine] },
    ],
  },
  {
    slug: "terms", title: "Terms of use", lead: "Simple terms for using", words: ["our site", "this website", "our pages"],
    lede: "The rules for using the Centium Health website, in plain words.", updated,
    sections: [
      { h: "Using this website", p: ["By using this website you agree to these terms. If you do not agree, please do not use the site."] },
      { h: "Information only, not medical advice", p: ["The content on this website is for general information. It is not medical advice, diagnosis or treatment, and it does not replace a visit with a qualified clinician.", "Reading this website or sending us a message does not create a doctor and patient relationship. That begins only when we agree to see you and you have completed our intake."] },
      { h: "In an emergency", p: ["If you or someone else is in danger, call 911. For emotional crisis support, call or text 988 any time. Do not use this website or the contact form for urgent needs."] },
      { h: "Our content", p: ["The text, images and design on this site belong to Centium Health or its licensors. You may view and print pages for personal use. Please do not copy, sell or reuse them without our written permission."] },
      { h: "Using the site well", li: ["Do not try to harm, overload or break into the site.", "Do not send false, harmful or unlawful content through the contact form.", "Do not use the site to collect personal information about others."] },
      { h: "Links to other sites", p: ["We may link to other websites. We do not control them and are not responsible for their content or privacy practices."] },
      { h: "No guarantees", p: ["We work to keep the site accurate and available, but we cannot promise it is always error-free or online. Individual experiences with care vary, and nothing on the site promises a particular result."] },
      { h: "Limit of liability", p: ["To the fullest extent the law allows, Centium Health is not liable for losses that come from using this website. This does not limit any rights you have that cannot be limited by law."] },
      { h: "Law and changes", p: ["These terms are governed by the laws of the State of California. We may update them from time to time, and the date above shows the latest version.", contactLine] },
    ],
  },
  {
    slug: "accessibility", title: "Accessibility statement", lead: "A website that is open to", words: ["everyone", "all patients", "every visitor"],
    lede: "We want everyone to be able to read, use and contact us through this website.", updated,
    sections: [
      { h: "Our goal", p: ["Centium Health aims to follow the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. Many of our patients and families are under stress, so clear and easy pages matter to us."] },
      { h: "What we do", li: ["Use clear headings, plain language and good color contrast.", "Make the site usable with a keyboard and with screen readers.", "Add text descriptions to meaningful images.", "Respect your device setting for reduced motion.", "Make text readable when you zoom in or use a small screen."] },
      { h: "Known limits", p: ["Some older content or third-party tools may not meet every guideline yet. We are working to fix these. [Update this list after an accessibility audit.]"] },
      { h: "Tell us about a barrier", p: ["If you cannot use part of this website, or need information in another format, please tell us. We will reply within two business days and work with you to find a solution.", contactLine] },
      { h: "Access to care", p: ["We welcome patients with disabilities. If you need an accommodation for a visit, such as video visits, written materials or extra time, please let us know when you book."] },
    ],
  },
  {
    slug: "cookies", title: "Cookie policy", lead: "A short guide to", words: ["cookies", "your choices", "site storage"],
    lede: "What cookies this site uses, and how you can change your mind at any time.", updated,
    sections: [
      { h: "What cookies are", p: ["Cookies are small files saved on your device. Similar tools, such as local storage, work in the same way. We call all of them cookies here."] },
      { h: "Types we use", li: ["Strictly necessary: keep the site secure and remember your cookie choice. These are always on.", "Preferences: remember small choices you make on the site.", "Analytics: give us anonymous counts of how pages are used. Off unless you accept.", "Marketing: used to measure or show ads. We do not use these today, and they stay off unless you accept."] },
      { h: "Your cookie choice", p: ["The first time you visit, a banner lets you accept all, reject non-essential cookies or customize each group. Your choice is saved for up to 12 months in your browser.", "You can change it at any time with the Cookie settings link in the footer of every page. You can also delete cookies in your browser settings."] },
      { h: "Browser signals", p: ["If your browser sends a Global Privacy Control signal, we treat it as a request to turn off analytics and marketing cookies. [Confirm with developer when analytics is added.]"] },
      { h: "More information", p: ["See our Privacy policy for how we handle personal information.", contactLine] },
    ],
  },
  {
    slug: "notice-of-privacy-practices", title: "Notice of privacy practices", lead: "How your health information is", words: ["protected", "used", "kept safe"],
    lede: "This notice explains how medical information about you may be used and shared, and how you can get access to it.", updated,
    sections: [
      { h: "Important", p: ["This is a starting draft based on the HIPAA Privacy Rule and California law. The practice's lawyer or compliance adviser must review and complete it before it is used. A signed acknowledgment is usually collected at the first visit."] },
      { h: "Our duties", li: ["We keep your health information private and secure.", "We tell you about our legal duties and privacy practices.", "We follow the terms of this notice and tell you if a breach affects your information.", "We will not use or share your information in ways not described here without your written permission."] },
      { h: "How we may use and share your information", li: ["Treatment: with other clinicians who help care for you, for example your primary care doctor or therapist.", "Payment: to bill your insurance or other payers for your care.", "Health care operations: to run and improve the practice, for example quality checks and staff training.", "As required by law: for example public health reporting, court orders, or to prevent a serious and immediate threat to someone's safety."] },
      { h: "Special protections", p: ["Mental health records and substance use treatment records have extra protection under California and federal law. In many cases we need your written permission to share them. Psychotherapy notes are kept separate and are shared only in very limited cases."] },
      { h: "Uses that need your written permission", li: ["Marketing, and any sale of your health information.", "Most sharing of psychotherapy notes.", "Any other use not described in this notice. You may take back your permission in writing at any time."] },
      { h: "Your rights", li: ["See or get a copy of your records, including an electronic copy.", "Ask us to correct information you believe is wrong.", "Ask for private communication, for example at a different phone number or address.", "Ask us to limit certain sharing. If you pay in full out of pocket, you can ask us not to tell your insurer.", "Receive a list of certain disclosures we have made.", "Get a paper copy of this notice at any time."] },
      { h: "Questions or complaints", p: ["To use your rights or ask a question, contact our privacy officer: [Name], " + contactLine, "You may also file a complaint with the U.S. Department of Health and Human Services, Office for Civil Rights. We will never treat you differently for filing a complaint."] },
      { h: "Effective date", p: ["Effective date: [Date]. Last updated: " + updated + ". We may change this notice and will post the new version on this website and in the office."] },
    ],
  },
];
