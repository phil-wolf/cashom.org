export const APPLY_URL = 'https://forms.gle/1ph4uKp1EtsLsiyr5';

export const CASHOM_PRICING = { tuition: 6000, retreatIncluded: false };
export const CASHOM_PRICE = `$${CASHOM_PRICING.tuition.toLocaleString('en-US')}`;
export const CASHOM_TRAINING = { lasVegasDays: 2 };
export const CASHOM_BOULDER_TRAINING = 'Boulder retreat, March 19–21, 2027 — additional cost, not included in tuition';
export const CASHOM_VEGAS_TRAINING = `${CASHOM_TRAINING.lasVegasDays}-day training in Las Vegas, November 28–29, 2027, during MJBizCon week — additional cost, not included in tuition`;

export interface PaymentOption {
  label: string;
  value: string;
}

export interface ScheduleBlock {
  label?: string;
  items: string[];
  note?: string;
  details?: string;
  prerequisite?: string;
}


export interface Course {
  slug: string;
  tier: string;
  status: string;
  cardStatus?: string;
  comingSoon?: boolean;
  title: string;
  becomes: string;
  price: string;
  foundingLabel?: string;
  standardPriceNote?: string;
  paymentOptions?: PaymentOption[];
  paymentNote?: string;
  cardPaymentNote?: string;
  schedule?: ScheduleBlock;
  oneOnOne?: string;
  finalProject?: string;
  format?: string;
  formatSub?: string;
  cardDetails?: { label: string; text: string }[];
  cardAudience?: string[];

  audience: string;
  intro: string;
  learn: string[];
  receive?: string[];
  cardReceive?: string[];
  opensUpIntro?: string;
  opensUp?: string[];
  curriculum: { title: string; description?: string; items?: string[] }[];
  curriculumHeading?: string;
  curriculumSubheading?: string;
  outcomes: string[];
  seoTitle: string;
  seoDescription: string;
  ctaLabel: string;
}

export const courses: Course[] = [
  {
    slug: 'certified-server-of-cannabis',
    tier: 'Tier 1',
    status: 'The gateway — enrolling now',
    cardStatus: 'The gateway',
    title: 'Certified Server of Cannabis',
    becomes: 'Certified Server of Cannabis',
    price: '$149',
    format: '2 live classes, 105 minutes each',
    schedule: {
      label: 'Upcoming Session',
      details: 'Live and virtual · 2 classes · 105 minutes each · 12pm Mountain Time',
      items: [
        'Class 1: Wednesday, February 10, 2027',
        'Class 2: Friday, February 12, 2027',
      ],
      note: 'All classes are recorded, so you can catch up if you miss one.',
    },
    cardDetails: [
      {
        label: 'Next session',
        text: 'February 10 and 12, 2027 (Wednesday and Friday)',
      },
      {
        label: 'Format',
        text: '2 live online classes, 105 minutes each, 12pm MT',
      },
      {
        label: 'Recordings',
        text: 'All classes are recorded, so you can catch up if you miss one.',
      },
    ],

    audience: 'Hospitality staff, and anyone bringing cannabis into the work they already do',
    intro:
      'The gateway certification of the CashoM pathway. Serving someone who is high is its own skill, and the industry has never taught it. Bad service interrupts a guest\'s high; good service supports it. Two live classes in the ethics of this work, what you\'re serving and how it affects people, and how to offer service that holds space for people who are high. This is the difference between handing someone a product and hosting an experience — and it sets a standard the industry doesn\'t currently have.',
    learn: [
      'The history of cannabis and the principle of reciprocity',
      'Flower, concentrates, edibles, and THC beverages with a hospitality lens',
      'How compound makeups shape the kind of high a guest has',
      'Introduction to holding space for people who are high and the flow of cannabis service',
      'Guest communication, with an introduction to the GUIDE method',
      'Recognizing over-consumption, harm reduction, and legal compliance',
    ],
    cardReceive: [
      'A verifiable online profile showing exactly what you were trained in',
      'Two live classes, both recorded',
      'Access to the CashoM Community',
    ],
    curriculum: [
      {
        title: 'Cannabis and Product Knowledge',
        items: [
          'History of cannabis',
          'The principle of reciprocity',
          'Flower, concentrates, edibles, and THC beverages with a hospitality lens',
          'Introduction to compound makeups and how they shape the high',
          'Compliance awareness in legal settings',
        ],
      },
      {
        title: 'Guest Service and Safety',
        items: [
          'Holding space for people who are high',
          'The flow of cannabis service',
          'Guest communication basics',
          'Introduction to the GUIDE method',
          'Reading intent and the dosing conversation',
          'Harm reduction: recognizing over-consumption and bringing a guest back to comfort',
        ],
      },
    ],
    curriculumHeading: 'Cannabis Hospitality Foundations',
    curriculumSubheading:
      'Two live classes. Complete both and you become a Certified Server of Cannabis.',
    outcomes: [
      'Serve cannabis guests with the same confidence a sommelier brings to a wine list',
      'Give responsible, accurate product guidance in any legal setting',
      'Handle over-consumption calmly and correctly',
      'Progress through the CashoM pathway',
    ],
    seoTitle: 'Certified Server of Cannabis — Certification | CashoM',
    seoDescription:
      'Become a Certified Server of Cannabis in two live classes. Learn product matching, the GUIDE method, compliance awareness, and harm reduction. $149.',
    ctaLabel: 'Apply now',
  },
  {
    slug: 'certified-steward-of-cannabis',
    tier: 'Tier 2',
    status: 'ENROLLING NOW',
    cardStatus: 'Where most people finish',
    title: 'Certified Steward of Cannabis',
    becomes: 'Certified Steward of Cannabis',
    price: '$599',
    oneOnOne: 'Two 30-minute one-on-one sessions to help you build your service',
    finalProject: "Your final project: a cannabis event you design, with Philip's guidance and assessment",
    schedule: {
      details: 'Live and virtual · 6 classes · 75 minutes each, plus 2 one-on-one calls · 12pm Mountain Time',
      prerequisite: 'Prerequisite: Certified Server of Cannabis',
      items: [
        'Class 1: Wednesday, February 17, 2027',
        'Class 2: Friday, February 19, 2027',
        'Class 3: Wednesday, February 24, 2027',
        'Class 4: Friday, February 26, 2027',
        'Class 5: Wednesday, March 3, 2027',
        'Class 6: Friday, March 5, 2027',
      ],
      note: 'All classes are recorded, so you can catch up if you miss one.',
    },
    cardDetails: [
      {
        label: 'Prerequisite',
        text: 'Certified Server of Cannabis',
      },
      {
        label: 'Next session',
        text: 'February 17 – March 5, 2027 (Wednesdays and Fridays)',
      },
      {
        label: 'Format',
        text: '6 live online classes, 75 minutes each, 12pm MT, plus 2 one-on-one calls',
      },
      {
        label: 'Recordings',
        text: 'All classes are recorded, so you can catch up if you miss one.',
      },
    ],

    audience:
      'Professionals ready to guide guests, curate events, add cannabis to an existing service, or lead a retail team',
    intro:
      'For professionals who want to guide the experience with cannabis. Advanced service keeps a guest in their high. Guiding consumption is an art — using compounds with enough precision to shape the mood an event calls for. Steward is where you go beyond holding space for a person to holding space for an entire room. You\'ll leave with the business foundations to build a cannabis events company, and to expand this work into a coaching practice or a wellness service of your own.',
    learn: [
      'Take guests through the full GUIDE method of guest communication',
      'Setting the vibe and holding space for people who are high',
      'Advanced terpene and cannabinoid knowledge',
      'Introduction to the Lens Framework — applying your high to your pursuits in life',
      'Beginner connoisseurship — identifying your type of high',
      'Quality assessment and product presentation',
      'Pacing, sequencing, and curating larger events',
      'Introduction to building a coaching or service business',
      "Design a complete cannabis event, with Philip's guidance and assessment",
    ],
    receive: [
      'A verifiable online profile showing exactly what you were trained in — shareable with clients, venues, and partners',
      'Two 30-minute one-on-one sessions with Philip Wolf',
      'Six live classes, all recorded',
      'Access to the CashoM Community',
    ],
    cardReceive: [
      'A verifiable online profile showing exactly what you were trained in',
      'Two 30-minute one-on-one sessions with Philip Wolf',
      'Six live classes, all recorded',
      'Access to the CashoM Community',
    ],
    curriculum: [
      {
        title: 'Advanced Guest Communication and the GUIDE Method',
        description:
          'Move from introduction to fluency in the GUIDE method — the CashoM approach to guest communication — and make product recommendations that land.',
      },
      {
        title: 'Vibe Setting and Holding Space',
        description:
          'Setting the room before anyone consumes, the seven check-ins that come first, holding space in real time, and bringing a guest\'s experience to a close.',
      },
      {
        title: 'Advanced Terpenes and Cannabinoids',
        description:
          'Deeper chemistry and sensory training so your recommendations hold up in front of a discerning room.',
      },
      {
        title: 'The Lens Framework — Introduction',
        description:
          'How cannabis actually makes a person feel, why different bodies and minds respond differently, and an introduction to applying your high to your pursuits in life.',
      },
      {
        title: 'Beginner Connoisseurship',
        description:
          'Identifying your type of high, assessing quality by how cannabis was grown and cured, and presenting product the way a professional does.',
      },
      {
        title: 'Building Your Practice',
        description:
          'Curating events — pacing, sequencing, room design, and dosing strategy. Then pricing, positioning, partnerships, and the first offers of a coaching or cannabis service business.',
      },
    ],
    outcomes: [
      'Design and lead your own cannabis experiences and events',
      'Guide guests through the full GUIDE method with confidence',
      'Launch a coaching or hospitality service under the CashoM seal',
      'Qualify for optional specialty certifications as they release',
    ],
    seoTitle: 'Certified Steward of Cannabis — Advanced Certification | CashoM',
    seoDescription:
      'Eight-class advanced certification for cannabis professionals: the GUIDE method, Lens Framework, event curation, harm reduction, and building a practice.',
    ctaLabel: 'Apply now',
  },
  {
    slug: 'cashom-level-1',
    tier: 'Tier 3',
    status: 'COHORT-BASED · 12 full-tuition seats, plus up to 4 scholarship seats. · APPLICATIONS OPEN',
    cardStatus: 'A Master of Cannabis Hospitality',
    title: 'CashoM',
    becomes: 'CashoM',
    price: CASHOM_PRICE,
    paymentOptions: [
      { label: 'Pay in full', value: `${CASHOM_PRICE} at acceptance` },
      { label: 'Two payments', value: '$3,100 each' },
      { label: 'Four payments', value: '$1,600 each' },
    ],
    paymentNote: 'Boulder retreat priced separately — additional cost.',
    cardPaymentNote: 'In-person training is priced separately. See details below.',
    cardDetails: [
      {
        label: 'Starts',
        text: 'February 10, 2027, with the Server and Steward courses (included)',
      },
      { label: 'Initiation year', text: 'March 2027 – March 2028' },
      {
        label: 'Live online',
        text: 'Class every other Wednesday at 12pm MT, plus a monthly one-on-one with Philip Wolf. Classes are recorded.',
      },
      {
        label: 'In person',
        text: 'Boulder, CO, March 19–21, 2027 ($1,200) or Las Vegas, NV, November 28–29, 2027 ($800). Attend at least one; we recommend both. Not included in tuition.',
      },
    ],
    format: '12-month apprenticeship · Foundation term begins February 10, 2027 · Initiation opens with the Boulder, CO retreat, March 19–21, 2027 (additional cost) · Classes every other Wednesday, 12pm Mountain Time, starting March 31, 2027 · Monthly one-on-one calls with Philip Wolf · March 2027 – March 2028 · 2-day training in Las Vegas, November 28–29, 2027, during MJBizCon week (additional cost) · sessions recorded',
    cardAudience: [
      'Master the art of cannabis hospitality,',
      'serve cannabis in a way that optimizes lives.',
    ],
    audience:
      'People who want to master the art of cannabis hospitality, and those who want to serve cannabis in a way that optimizes people\'s lives.',
    intro:
      'For those dedicating part of their life to this plant. A CashoM is a master of cannabis hospitality — able to curate an environment with enough precision that a guest has the best experience available to them, to reach a specific high and guide someone else there, teaching people how to optimize their life with cannabis. It asks for the deepest understanding of the science and the philosophy of this plant, giving you the tools to cultivate your own wisdom. This is not an easy path. For those who choose it, the impact on your guests, your clients, and your community is revolutionary.<br /><br />CashoMs are pioneers in an industry still growing, and you have the opportunity to help lead the way. This is more than a course — it\'s an apprenticeship that confers the title of CashoM. This is for people who believe cannabis can change our society.',
    learn: [
      'Advanced connoisseurship — identifying your type of high',
      'Quality assessment — identifying defects and evaluating how cannabis was grown, cured, and handled',
      'The Lens Framework in full — reaching specific states of your high on purpose',
      'Becoming a master space holder',
      'Event and service design expertise',
      'Guest communication and recommendation',
      'Building and running your own guided practice with real guests',
      'Specialization in your domain — culinary, movement, wellness, coaching, retail, or events',
    ],
    receive: [
      'The title of CashoM',
      'Twenty-six group sessions across the year, plus monthly one-on-one calls with Philip Wolf',
      'The Certified Server and Certified Steward courses ($748 value), included in the foundation term',
      'Real-life practice through hands-on work for your practicum',
      CASHOM_BOULDER_TRAINING,
      CASHOM_VEGAS_TRAINING,
      'Access to the CashoM Community',
    ],
    cardReceive: [
      'The title of CashoM',
      'Twenty-six group sessions plus monthly one-on-one calls with Philip Wolf',
      'The Certified Server and Certified Steward courses ($748 value)',
      'Real-life practice through hands-on work for your practicum',
      "Eligibility to apply for one license, with Philip's approval (beta program): teach CashoM courses, host Cultivating Spirits dinners, or produce The Cannabis Wedding Expo in your market",
      'Access to training retreats in Boulder and Las Vegas (attend at least one, billed separately)',
      'Access to the CashoM Community',
    ],
    opensUpIntro: "Available to Initiation students and graduates with Philip's approval:",
    opensUp: [
      'A license to run Cultivating Spirits experiences',
      'A license to run Cannabis Wedding Expo events',
      'Teaching rights — lead sessions and certify at the tiers below',
    ],
    curriculum: [
      {
        title: 'Foundations Revisited',
        description:
          'Rebuild your fundamentals at the depth mastery requires — history, plant medicine, culture, and reciprocity.',
      },
      {
        title: 'The Lens Framework in Full',
        description:
          'A full year of practice applying your high to your pursuits, and teaching others to do the same.',
      },
      {
        title: 'Weekly Training and Monthly Workshops',
        description:
          'Live cohort sessions, peer practice, and facilitated workshops that turn theory into repeatable craft.',
      },
      {
        title: 'Private Coaching with Philip Wolf',
        description:
          'One-on-one sessions to build your specific vision — a lounge, an event company, a coaching practice, or a brand.',
      },
      {
        title: 'Boulder Retreat',
        description:
          'An exclusive in-person experience where the cohort practices, teaches, and is assessed together. Priced separately — additional cost, not included in tuition.',
      },
    ],
    outcomes: [
      'Identify the type of high a cultivar produces and guide someone to it on purpose',
      'Hold a room from before consumption through to its close',
      'Design and run cannabis experiences in your own domain',
      'Assess quality and speak to it with authority',
      'Run a guided practice with real guests',
    ],
    seoTitle: 'CashoM Level 1 — 12-Month Cannabis Apprenticeship',
    seoDescription:
      `A 12-month cannabis apprenticeship with private coaching with Philip Wolf. 12 full-tuition seats, plus up to 4 scholarship seats. Tuition: ${CASHOM_PRICE}. Boulder retreat priced separately.`,
    ctaLabel: 'Apply now',
  },
];

export const getCourse = (slug?: string) => courses.find((c) => c.slug === slug);
