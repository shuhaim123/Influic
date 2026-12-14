export interface StatCardItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  variant: 'obsidian' | 'cobalt';
  minHeightClass: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName: 'compass' | 'videocam' | 'code' | 'filter' | 'users' | 'trending';
  deliverables: string[];
  timeline: string;
}

export interface CaseStudyItem {
  id: string;
  name: string;
  creator: string;
  niche: string;
  headlineMetric: string;
  summary: string;
  statsLine: string;
  launchDuration: string;
  completionRate: string;
  cohortPrice: string;
  highlights: string[];
  modules: { title: string; lessons: number; duration: string }[];
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
  iconName: 'videocam' | 'grid' | 'trending' | 'support';
  deliverables: string[];
  weeks: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PlaybookItem {
  id: string;
  number: string;
  title: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
}

export const STUDIO_STATS: StatCardItem[] = [
  {
    id: 'ownership',
    metric: '100%',
    title: 'Creator Ownership:',
    description: 'You own your content, brand, and community forever.',
    variant: 'obsidian',
    minHeightClass: 'lg:min-h-[240px]',
  },
  {
    id: 'academies',
    metric: '50+',
    title: 'Launched Academies:',
    description: 'Transforming specialized knowledge into multi-million dollar platforms.',
    variant: 'cobalt',
    minHeightClass: 'lg:min-h-[295px]',
  },
  {
    id: 'split',
    metric: '70/30',
    title: 'Revenue Split:',
    description: 'Fair, transparent revenue share built on mutual success.',
    variant: 'obsidian',
    minHeightClass: 'lg:min-h-[350px]',
  },
  {
    id: 'support',
    metric: '24/7',
    title: 'Student Support:',
    description: 'Dedicated moderators and community managers for your students.',
    variant: 'cobalt',
    minHeightClass: 'lg:min-h-[405px]',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'strategy',
    index: '01',
    title: 'Academy & Brand Strategy',
    shortTitle: 'Academy & Brand Strategy',
    description:
      'Audience positioning, tiered cohort pricing, curriculum architecture, and bespoke academy visual identity.',
    iconName: 'compass',
    deliverables: [
      'Niche demand & pricing validation',
      '10-module curriculum blueprint',
      'Academy brand system & naming',
    ],
    timeline: 'Weeks 1–2',
  },
  {
    id: 'production',
    index: '02',
    title: 'Video Production & Editing',
    shortTitle: 'Video Production & Editing',
    description:
      'Studio filming, mobile and desktop video editing, lesson structuring, and post-production.',
    iconName: 'videocam',
    deliverables: [
      'Cinema-grade studio filming & teleprompter scripts',
      'Motion graphics & kinetic lesson overlays',
      '4K multi-format mastering & captioning',
    ],
    timeline: 'Weeks 2–4',
  },
  {
    id: 'platform',
    index: '03',
    title: 'Web, LMS & Software',
    shortTitle: 'Web, LMS & Software',
    description:
      'Custom branded web app, learning management system, interactive assignments, and community forums.',
    iconName: 'code',
    deliverables: [
      'Custom domain academy portal',
      'Progress tracking & automated certificates',
      'Integrated peer critique & cohort chat',
    ],
    timeline: 'Weeks 3–5',
  },
  {
    id: 'growth',
    index: '04',
    title: 'Funnels & Paid Growth',
    shortTitle: 'Funnels & Paid Growth',
    description:
      'High-converting VSL landing pages, creator waitlist campaigns, paid acquisition, and checkout optimization.',
    iconName: 'filter',
    deliverables: [
      'Waitlist & early-bird launch sequences',
      'Meta & YouTube performance ad creatives',
      'Multi-currency UPI & card checkout flows',
    ],
    timeline: 'Weeks 5–6',
  },
  {
    id: 'community',
    index: '05',
    title: 'Community & Cohort Ops',
    shortTitle: 'Community & Cohort Ops',
    description:
      'Dedicated student moderators, weekly live Q&A orchestration, accountability sprints, and feedback loops.',
    iconName: 'users',
    deliverables: [
      '24/7 trained curriculum moderators',
      'Live workshop & critique scheduling',
      'Student showcase & project reviews',
    ],
    timeline: 'Ongoing',
  },
  {
    id: 'retention',
    index: '06',
    title: 'Retention & Expansion',
    shortTitle: 'Retention & Expansion',
    description:
      'Lifecycle email automation, evergreen cohort evergreening, affiliate referrals, and advanced tier upsells.',
    iconName: 'trending',
    deliverables: [
      'Automated onboarding & completion nudges',
      'Alumni ambassador & referral engine',
      'Evergreen quarterly cohort relaunches',
    ],
    timeline: 'Post-Launch',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'learn2edit',
    name: 'Learn2Edit',
    creator: 'Aarav Mehta · Mobile Filmmaking Creator',
    niche: 'CapCut Mobile Video Editing',
    headlineMetric: '₹5.5 Lakhs Revenue · 1,000+ Students',
    summary:
      'Learn2Edit is our flagship CapCut mobile video editing academy built from the ground up with full production, custom LMS, and launch marketing.',
    statsLine: '1,000+ Students Enrolled · ₹5.5 Lakhs Revenue generated from a single creator cohort.',
    launchDuration: '38 Days from Kickoff to Launch',
    completionRate: '84% Course Completion Rate',
    cohortPrice: '₹1,499 Cohort Pass',
    highlights: [
      'Zero upfront cost paid by the creator — Influic funded 100% of studio production and ad spend.',
      '42 crisp mobile-first lessons filmed and edited with real-time CapCut keyframe overlays.',
      'Automated WhatsApp & email onboarding lifted Day-7 student retention to 89%.',
    ],
    modules: [
      { title: 'Module 01: Rhythm, Pacing & Retention Hooks', lessons: 9, duration: '52 mins' },
      { title: 'Module 02: Keyframes, Speed Ramps & Sound Design', lessons: 14, duration: '1 hr 40 mins' },
      { title: 'Module 03: Color Grading & Client Workflow Systems', lessons: 11, duration: '1 hr 15 mins' },
      { title: 'Module 04: Monetizing Short-Form Editing Retainers', lessons: 8, duration: '58 mins' },
    ],
  },
  {
    id: 'framecraft',
    name: 'FrameCraft Studio',
    creator: 'Nadia Kapoor · Product Design Educator',
    niche: 'UI Systems & Motion Prototyping',
    headlineMetric: '₹8.2 Lakhs Revenue · 640 Designers',
    summary:
      'A cohort-driven design systems academy combining studio-recorded teardowns with live Figma portfolio critiques.',
    statsLine: '640+ Designers Enrolled · ₹8.2 Lakhs Revenue across two quarterly cohorts.',
    launchDuration: '42 Days from Kickoff to Launch',
    completionRate: '88% Capstone Submission Rate',
    cohortPrice: '₹2,499 Cohort Pass',
    highlights: [
      'Custom dark-mode LMS featuring side-by-side design file embeds and peer critique threads.',
      '4.9/5 average student rating across 310 verified graduate reviews.',
      'Creator spent under 6 hours per week after initial studio recording sprint.',
    ],
    modules: [
      { title: 'Module 01: Token Architecture & Variable Scales', lessons: 10, duration: '1 hr 12 mins' },
      { title: 'Module 02: Component APIs & Auto-Layout Mastery', lessons: 12, duration: '1 hr 35 mins' },
      { title: 'Module 03: Micro-Interactions & Handoff Specs', lessons: 9, duration: '1 hr 05 mins' },
    ],
  },
  {
    id: 'soniclab',
    name: 'SonicLab Academy',
    creator: 'Rohan Verma · Audio Producer',
    niche: 'Creator Audio & Podcast Mastering',
    headlineMetric: '₹4.1 Lakhs Revenue · 520 Creators',
    summary:
      'Interactive audio engineering curriculum with downloadable stem packs, loudness analyzer checklists, and weekly mix feedback.',
    statsLine: '520+ Creators Enrolled · ₹4.1 Lakhs Revenue in opening 14-day launch window.',
    launchDuration: '34 Days from Kickoff to Launch',
    completionRate: '81% Course Completion Rate',
    cohortPrice: '₹1,299 Cohort Pass',
    highlights: [
      'Built custom A/B audio stem player inside the academy portal for instant ear training.',
      '38% of launch sales driven by automated 5-day waitlist email sequence.',
      'Dedicated studio moderators answered 1,400+ student technical questions.',
    ],
    modules: [
      { title: 'Module 01: Room Acoustics & Mic Chain Setup', lessons: 7, duration: '44 mins' },
      { title: 'Module 02: Vocal EQ, Compression & De-Essing', lessons: 11, duration: '1 hr 22 mins' },
      { title: 'Module 03: Mastering for YouTube & Spotify LUFS', lessons: 8, duration: '56 mins' },
    ],
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: '01',
    title: 'Studio-Grade Production',
    description: 'Professional cinematography, editing, scripts, and course curriculum design.',
    iconName: 'videocam',
    weeks: 'Weeks 1–3',
    deliverables: [
      'Curriculum blueprint & lesson scripting support',
      '4K multi-angle studio shoot or remote director kit',
      'Custom motion graphics, B-roll, and pacing edits',
    ],
  },
  {
    step: '02',
    title: 'Custom Tech & LMS Platform',
    description: 'Custom branded web app, learning management system, and community forums.',
    iconName: 'grid',
    weeks: 'Weeks 3–4',
    deliverables: [
      'White-label academy web app on your custom domain',
      'Interactive video player, workbooks & completion certificates',
      'Dedicated cohort channels & assignment submission flows',
    ],
  },
  {
    step: '03',
    title: 'Performance Marketing',
    description: 'Paid ads, launch campaigns, funnel optimization, and email marketing.',
    iconName: 'trending',
    weeks: 'Weeks 5–6',
    deliverables: [
      'High-converting VSL landing page & checkout funnel',
      'Creator audience warm-up & 14-day launch calendar',
      'Profitable Meta & YouTube paid acquisition scaling',
    ],
  },
  {
    step: '04',
    title: 'End-to-End Support',
    description: 'Course moderation, student onboarding, certifications, and feedback loops.',
    iconName: 'support',
    weeks: 'Ongoing',
    deliverables: [
      '24/7 trained community moderators & ticket resolution',
      'Automated onboarding & milestone reminders',
      'Monthly revenue analytics & cohort optimization reports',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'split',
    question: 'How does the 70/30 revenue split work?',
    answer:
      'We invest 100% of the upfront capital for production, platform, and marketing. You pay zero out of pocket, keeping 70% of net profits while Influic earns 30% as your growth partner.',
  },
  {
    id: 'ownership',
    question: 'Do I retain ownership of my content and brand?',
    answer:
      'Yes. You retain 100% ownership of your intellectual property, brand identity, and student community forever.',
  },
  {
    id: 'audience',
    question: 'What audience size do I need to qualify?',
    answer:
      'We partner with creators who have deep domain expertise and an engaged niche audience, typically 25K+ followers across YouTube, Instagram, or X.',
  },
  {
    id: 'commitment',
    question: 'How much time commitment is required from me?',
    answer:
      'Our studio team handles curriculum scripting, editing, tech, and marketing so your commitment is focused on filming core lessons and periodic live Q&As.',
  },
  {
    id: 'platforms',
    question: 'What platforms and technology do you build on?',
    answer:
      "We build custom-branded web applications, high-converting checkout funnels, and integrated community LMS portals tailored to your academy's brand.",
  },
];

export const CREATOR_PLAYBOOKS: PlaybookItem[] = [
  {
    id: 'curriculum',
    number: '01',
    title: 'The 6-Week Studio Curriculum Blueprint',
    readTime: '6 min read',
    summary:
      'How we structure raw creator know-how into bingeable 7-minute lessons with >80% completion rates.',
    keyTakeaways: [
      'Start every module with a tangible transformation artifact students build in under 20 minutes.',
      'Replace 45-minute talking-head lectures with 6–9 minute pattern-interrupt studio chapters.',
      'Embed micro-checkpoints at Lesson 3 and Lesson 8 to prevent early cohort drop-off.',
    ],
  },
  {
    id: 'funnel',
    number: '02',
    title: 'The Zero-Sleaze 14-Day Academy Launch',
    readTime: '5 min read',
    summary:
      'Turning organic short-form trust into high-intent waitlist conversions without burning audience goodwill.',
    keyTakeaways: [
      'Lead with free tactical breakdowns 10 days before opening early-bird enrollment.',
      'Use transparent pricing tiers and clear skill prerequisites to attract committed students.',
      'Pair organic Reels/Shorts with retargeting ads only to warm profile engagers.',
    ],
  },
  {
    id: 'retention',
    number: '03',
    title: 'Scaling Past Cohort 1 With Evergreen Systems',
    readTime: '4 min read',
    summary:
      'Moving from one-off launch spikes to predictable monthly academy revenue with 24/7 moderation.',
    keyTakeaways: [
      'Spotlight top student projects every Friday to create organic social proof flywheels.',
      'Automate Day 1, Day 7, and Day 21 milestone check-ins via email and community prompts.',
      'Reinvest 15% of Cohort 1 profit into evergreen YouTube and search acquisition.',
    ],
  },
];
