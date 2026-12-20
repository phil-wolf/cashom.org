export interface FaqItem {
  question: string;
  answer?: string;
  list?: string[];
}

export interface FaqGroup {
  heading: string;
  /** Short status line shown beside the heading. */
  note?: string;
  /** Unpublished groups stay off the page and out of the structured data. */
  published: boolean;
  items: FaqItem[];
}

export const cashomFaq: FaqGroup[] = [
  {
    heading: 'About the CashoM Designation',
    published: true,
    items: [
      {
        question: 'What is a CashoM?',
        answer:
          'A CashoM is a Steward and Server of cannabis who has mastered the art of cannabis hospitality. A CashoM knows what type of high a cultivar will give them, can direct it toward a specific pursuit, and can guide that experience for others.',
      },
      {
        question: 'Who is the Initiation for?',
        answer:
          "People who want to master the art of cannabis hospitality, and those who want to serve cannabis in a way that optimizes people's lives. That includes event producers, chefs, brand marketers, dispensary leaders, coaches, therapists and wellness service providers.",
      },
      {
        question: 'Do I need cannabis industry experience?',
        answer:
          'No. The Initiation includes the Server and Steward courses in its foundation term, so everyone starts from the same base. Experience in hospitality, events or wellness will serve you well.',
      },
    ],
  },
  {
    heading: 'The Initiation Year',
    published: true,
    items: [
      {
        question: 'What does the year look like?',
        list: [
          'Foundation term: the Certified Server and Certified Steward courses',
          'Craft: connoisseurship, tasting, holding space',
          'Practice: set up your own guidance practice with real guests',
          'The Lens: the Lens Framework in depth',
          'Threshold: completion and conferral of the CashoM designation',
        ],
      },
      {
        question: 'Do I choose a specialization?',
        answer: "Yes. You'll choose one specialization to focus your practice:",
        list: [
          'Culinary: pairing cannabis with food and dining experiences',
          'Movement: applying the work to yoga, fitness and athletic flow',
          'Wellness: guiding cannabis in wellness and healing contexts',
          "Coaching: one-on-one guidance toward a person's goals",
          'Retail: guiding customers at the dispensary or point of sale',
          'Events: designing and hosting cannabis experiences and gatherings',
        ],
      },
      {
        question: 'When does the next cohort start?',
        answer:
          'The foundation term begins January 13, 2027, and the Initiation year begins February 10, 2027. Seats are capped at twelve, and applications are reviewed as they come in.',
      },
      {
        question: 'How does the foundation term work?',
        answer:
          "From January 13, you'll complete the Certified Server and Certified Steward courses. Both are online, so no travel is needed. The Steward course overlaps with the first three weeks of the Initiation year.",
      },
      {
        question: 'How much time should I set aside during the foundation term?',
        answer: 'About 3.5 hours per week.',
      },
      {
        question: 'When is each part of the year?',
        list: [
          'Foundation term: from January 13',
          'Craft (Q1): February–April',
          'Practice (Q2): May–July',
          'The Lens (Q3): August–October',
          'Threshold (Q4): November–January',
        ],
      },
      {
        question: 'How often do we meet?',
        answer:
          'Every other Wednesday at 12pm Mountain Time, starting February 10. Classes are live and virtual, and every class is recorded so you can catch up if you miss one.',
      },
      {
        question: 'Will I get one-on-one time with Philip?',
        answer: 'Yes, about one call per month, in addition to group classes.',
      },
      {
        question: 'Is there an in-person component?',
        answer:
          "Yes. There's a retreat in Boulder, CO (March 19–21, 2027) and in-person group training in Las Vegas in December. The in-person training fee is $1,600 for each event, separate from tuition. It covers all training materials plus lunch and dinner on training days. Travel, accommodations and breakfast are not included. Fees are due 14 days before each event.",
      },
      {
        question: 'How many seats are available?',
        answer:
          "Twelve. Applications are reviewed as they come in, and the cohort closes when it's full.",
      },
    ],
  },
  {
    heading: 'Tuition',
    published: true,
    items: [
      {
        question: 'How much does the Initiation cost?',
        answer: '$6,000. Payment options:',
        list: [
          'Pay in full: $6,000 at acceptance',
          'Two payments over 2 months: $3,100 each',
          'Four payments over 4 months: $1,600 each',
        ],
      },
      {
        question: "What if I can't finish my cohort?",
        answer: "We don't offer refunds, but you can defer into a later cohort.",
      },
    ],
  },
  {
    heading: 'The Lens Framework',
    published: true,
    items: [
      {
        question: 'What is the Lens Framework?',
        answer:
          "It's a method for identifying what type of high a cultivar will give you, from its aroma, and applying that state to a pursuit. The lens that serves writing poetry is not the lens that serves athletic flow. Then you learn to guide it for others.",
      },
      {
        question: 'How is it assessed?',
        answer:
          'Through practice: blind aroma readings, applying a type of high to a specific pursuit, guiding real guests, and a final live demonstration with Philip. The final demonstration takes place online near the end of the year, during Threshold.',
      },
      {
        question: 'Do you teach indica and sativa?',
        answer:
          "We teach where those terms come from, but we don't use them to describe effects, since almost everything today is a hybrid. Instead, you learn to be specific about how cannabis will make you feel.",
      },
    ],
  },
  {
    heading: 'Service and Safety',
    published: true,
    items: [
      {
        question: 'Does the training cover guest care and setting the space?',
        answer:
          "Yes, throughout the year. You'll learn the GUIDE method, holding space, pacing a service, curating the setting, recognizing over-consumption and harm reduction, all built on the idea that different bodies and different minds need different service.",
      },
    ],
  },
  {
    heading: 'After You Graduate',
    published: true,
    items: [
      {
        question: 'Can I start my own company or offer my own services?',
        answer:
          'Absolutely. Graduates can build their own businesses, brands and services. What you build is yours. The CashoM name and curriculum stay with the School of CashoM.',
      },
      {
        question: 'What credential do I receive?',
        answer:
          'The CashoM designation, issued as a verified digital badge through Accredible that you can share on LinkedIn and elsewhere.',
      },
      {
        question: 'Do I get ongoing support?',
        answer: 'Yes. Every certification includes access to the CashoM Community.',
      },
      {
        question: 'Can I teach?',
        answer:
          'By invitation. CashoM designation holders may be invited to teach and certify others in the Server and Steward courses.',
      },
    ],
  },
  {
    heading: 'Licensing (Beta Program)',
    note: 'Lawyer review pending',
    published: true,
    items: [
      {
        question: 'What can I license?',
        list: [
          'Cultivating Spirits cannabis experiences',
          'The Cannabis Wedding Expo in your market',
          'Teaching the Server and Steward courses',
        ],
      },
      {
        question: 'Who can apply?',
        answer:
          'Every license requires a CashoM credential. That keeps quality consistent wherever the brand shows up.',
      },
      {
        question: 'What do licensees get?',
        answer:
          "The brand, the playbook, training and certification, marketing services, and direct support from Philip, plus visibility through Philip's network and businesses.",
      },
      {
        question: 'How does pricing work?',
        answer:
          "Licenses are a flat fee, a revenue share, or a mix of both, depending on the license. Trainer licenses are based on each student's course fee. Full terms are shared with applicants.",
      },
      {
        question: 'What does "beta" mean?',
        answer:
          "The first licensees are founding partners. We're open about the program being new and built together with them. Beta partners share feedback and results and help shape the standard program. Their story becomes a case study for the movement. This is reciprocity, which is the first thing we teach.",
      },
      {
        question: 'How long does a beta license last?',
        answer: '6–12 months, with the option to move to standard terms afterward.',
      },
    ],
  },
];

export const publishedCashomFaq = cashomFaq.filter((group) => group.published);

const answerText = (item: FaqItem) =>
  [item.answer, item.list?.join('; ')].filter(Boolean).join(' ');

export const cashomFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: publishedCashomFaq.flatMap((group) =>
    group.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: answerText(item) },
    })),
  ),
};
