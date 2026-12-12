export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HighlightPillar {
  number: string;
  title: string;
  summary: string;
  accent: 'electric' | 'neon' | 'violet';
}

export interface AgencyMetric {
  id: string;
  value: number;
  suffix: string;
  padZero?: boolean;
  label: string;
  detail: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  description: string;
  offerings: string[];
  deliverables: string[];
  idealFor: string;
  accent: 'electric' | 'violet' | 'neon';
}

export interface FounderSocialLinks {
  linkedin?: string;
  instagram?: string;
  github?: string;
}

export interface FounderProfile {
  id: 'suprit' | 'raj' | 'gurudas';
  name: string;
  initials: string;
  role: string;
  phone: string;
  displayPhone: string;
  whatsappUrl: string;
  photoPath: string;
  phoneNeedsVerification?: boolean;
  focusAreas: string[];
  social: FounderSocialLinks;
}

export type PortfolioCategory =
  | 'All'
  | 'Business Websites'
  | 'Hotel Websites'
  | 'Wedding Invitations'
  | 'Creative Digital Projects';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  label: 'DEMO PROJECT';
  shortDescription: string;
  fullDescription: string;
  previewImage: string;
  previewAlt: string;
  accentHex: string;
  secondaryHex: string;
  highlights: string[];
  stack: string[];
  mockupType: 'business' | 'hotel' | 'wedding' | 'creative';
  mockupStats: { label: string; value: string }[];
  relatedServiceId: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  outcome: string;
}

/**
 * Editable central business configuration for WEB TECH SOLUTIONS.
 * Update official email, social handles, or contact numbers here before deployment.
 */
export const BUSINESS_CONFIG = {
  brandName: 'WEB TECH SOLUTIONS',
  shortBrand: 'WTS',
  tagline: 'We Build Your Digital Future.',
  location: 'Kagal, Kolhapur, Maharashtra, India.',
  shortLocation: 'KOLHAPUR, INDIA',
  copyright: '© 2026 WEB TECH SOLUTIONS. All Rights Reserved.',
  footerDescription:
    'Building modern websites and creative digital experiences for businesses, brands and individuals.',
  /**
   * Insert official business email when provisioned (e.g., "hello@yourdomain.com").
   * Leaving empty avoids showing a non-existent placeholder email as active.
   */
  officialEmail: '',
  /**
   * Editable official agency social links. Leave empty until live profiles are created.
   */
  socialLinks: {
    instagram: '',
    whatsappPrimary: 'https://wa.me/919270024547',
  },
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Kagal,+Kolhapur,+Maharashtra,+India&output=embed',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=Kagal,+Kolhapur,+Maharashtra,+India',
};

export const NAV_LINKS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'team', label: 'Team', href: '#team' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOOTER_NAV_LINKS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  badge: 'CREATIVE DIGITAL AGENCY | KOLHAPUR, INDIA',
  headline: 'Transforming Ideas Into Digital Experiences.',
  subheadline:
    'We design stunning websites and creative digital experiences that help businesses grow.',
  primaryCta: 'Explore Our Services',
  secondaryCta: "Let's Work Together",
};

export const ABOUT_CONTENT = {
  heading: 'Three Minds. One Digital Vision.',
  paragraphs: [
    'Web Tech Solutions is a young and ambitious creative digital agency founded by three engineering students.',
    'Based in Kagal, Kolhapur, Maharashtra, we combine technology, creativity and innovation to help businesses establish a powerful digital presence.',
    'Our mission is simple: transform ideas into meaningful digital experiences through modern websites, creative digital invitations and customized digital solutions.',
    'We believe every business deserves a professional digital identity.',
  ],
  pillars: [
    {
      number: '01',
      title: 'Creativity',
      summary:
        'Distinctive visual storytelling, refined typography, and editorial layouts tailored to each brand or celebration.',
      accent: 'neon',
    },
    {
      number: '02',
      title: 'Innovation',
      summary:
        'Interactive user journeys, WhatsApp-ready digital experiences, and forward-thinking web interfaces that stand out.',
      accent: 'electric',
    },
    {
      number: '03',
      title: 'Technology',
      summary:
        'Clean engineering architecture built for speed, responsiveness across every screen size, and dependable performance.',
      accent: 'violet',
    },
  ] satisfies HighlightPillar[],
  /**
   * Factual structural & engineering metrics only — zero invented client counts or revenue figures.
   */
  metrics: [
    {
      id: 'founders',
      value: 3,
      suffix: '',
      padZero: true,
      label: 'Founding Engineers',
      detail: 'Dedicated three-founder engineering collaboration on every build.',
    },
    {
      id: 'domains',
      value: 3,
      suffix: '',
      padZero: true,
      label: 'Specialized Practice Pillars',
      detail: 'Websites, Digital Wedding Invitations & Creative Digital Solutions.',
    },
    {
      id: 'workflow',
      value: 5,
      suffix: '',
      padZero: true,
      label: 'Stage Delivery Workflow',
      detail: 'Structured progression from requirement clarity to final launch.',
    },
    {
      id: 'responsive',
      value: 100,
      suffix: '%',
      padZero: false,
      label: 'Responsive Architecture',
      detail: 'Engineered cleanly for desktop, tablet, Android, and iPhone viewports.',
    },
  ] satisfies AgencyMetric[],
};

export const SERVICES_CONTENT = {
  heading: 'What We Create',
  subtitle: 'Creative digital solutions designed to move your business forward.',
  items: [
    {
      id: 'web-design-dev',
      code: 'SERVICE 01',
      title: 'WEBSITE DESIGN & DEVELOPMENT',
      description:
        'Beautiful, responsive and high-performance websites designed to grow your business.',
      offerings: [
        'Business Websites',
        'Hotel & Restaurant Websites',
        'Portfolio Websites',
        'E-commerce Websites',
        'Landing Pages',
        'Custom Website Development',
      ],
      deliverables: [
        'Custom responsive UI/UX built around your brand identity',
        'SEO-ready semantic markup, fast loading & mobile optimization',
        'Direct WhatsApp, Google Maps & enquiry form integration',
      ],
      idealFor: 'Local enterprises, hospitality venues, retailers & growing brands',
      accent: 'electric',
    },
    {
      id: 'digital-wedding-invitations',
      code: 'SERVICE 02',
      title: 'DIGITAL WEDDING INVITATIONS',
      description: 'Turn your special moments into unforgettable digital experiences.',
      offerings: [
        'Animated Wedding Invitations',
        'Premium Digital Wedding Cards',
        'Personalized Invitation Designs',
        'WhatsApp Shareable Invitations',
        'Save The Date Websites',
        'Interactive Wedding Invitations',
      ],
      deliverables: [
        'Interactive event timelines, venue map links & countdown timers',
        'Mobile-first design tuned for seamless WhatsApp & social sharing',
        'Custom cultural motifs, typography & personalized guest messaging',
      ],
      idealFor: 'Couples & families seeking elegant, shareable wedding websites and invites',
      accent: 'violet',
    },
    {
      id: 'creative-digital-solutions',
      code: 'SERVICE 03',
      title: 'CREATIVE DIGITAL SOLUTIONS',
      description: 'Creative designs and customized digital experiences for modern brands.',
      offerings: [
        'Digital Invitation Cards',
        'Event Invitation Designs',
        'Custom Digital Experiences',
        'Business Branding Designs',
        'Creative Promotional Designs',
      ],
      deliverables: [
        'Cohesive brand visuals, social campaign assets & launch promos',
        'Interactive event passes, micro-sites & digital announcements',
        'Tailored creative direction aligned with your audience',
      ],
      idealFor: 'Events, startups, boutiques & businesses launching campaigns',
      accent: 'neon',
    },
  ] satisfies ServiceItem[],
};

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'suprit',
    name: 'Suprit Jirage',
    initials: 'SJ',
    role: 'Founder | Web Designer & Developer',
    phone: '9270024547',
    displayPhone: '+91 92700 24547',
    whatsappUrl:
      'https://wa.me/919270024547?text=Hello%20Suprit%2C%20I%20would%20like%20to%20discuss%20a%20digital%20project%20with%20Web%20Tech%20Solutions.',
    photoPath: '/images/founders/suprit.jpg',
    focusAreas: ['Full-Stack Web Engineering', 'UI Architecture', 'Performance & SEO'],
    social: {
      linkedin: '',
      instagram: '',
      github: '',
    },
  },
  {
    id: 'raj',
    name: 'Raj Pawar',
    initials: 'RP',
    role: 'Co-Founder | Creative Web Designer',
    phone: '8329804403',
    displayPhone: '+91 83298 04403',
    whatsappUrl:
      'https://wa.me/918329804403?text=Hello%20Raj%2C%20I%20would%20like%20to%20discuss%20a%20creative%20web%20design%20with%20Web%20Tech%20Solutions.',
    photoPath: '/images/founders/raj.jpg',
    focusAreas: ['Interactive Web Design', 'Brand Aesthetics', 'Motion & Visual Systems'],
    social: {
      linkedin: '',
      instagram: '',
      github: '',
    },
  },
  {
    id: 'gurudas',
    name: 'Gurudas Lohar',
    initials: 'GL',
    role: 'Co-Founder | Digital Solutions & Design',
    phone: '8600256378',
    displayPhone: '+91 86002 56378',
    whatsappUrl:
      'https://wa.me/918600256378?text=Hello%20Gurudas%2C%20I%20would%20like%20to%20discuss%20a%20digital%20solution%20with%20Web%20Tech%20Solutions.',
    photoPath: '/images/founders/gurudas.jpg',
    phoneNeedsVerification: true,
    focusAreas: ['Digital Invitations', 'Creative Brand Solutions', 'Client Collaboration'],
    social: {
      linkedin: '',
      instagram: '',
      github: '',
    },
  },
];

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Business Websites',
  'Hotel Websites',
  'Wedding Invitations',
  'Creative Digital Projects',
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'demo-nexapulse-business',
    title: 'NexaPulse FinServe',
    category: 'Business Websites',
    label: 'DEMO PROJECT',
    shortDescription:
      'Concept B2B advisory platform with interactive service breakdown, clarity-first conversion architecture, and mobile enquiry funnel.',
    fullDescription:
      'An interactive corporate & advisory web concept designed to demonstrate how growing firms can present complex services with visual authority, clean navigation, and instant WhatsApp & form lead capture.',
    previewImage: '/images/portfolio/demo-business.jpg',
    previewAlt: 'Demo project preview showing dark glassmorphic corporate business website architecture',
    accentHex: '#2563EB',
    secondaryHex: '#38BDF8',
    highlights: [
      'Modular service showcase with conversion-focused CTAs',
      'Glassmorphic executive metrics & clear trust hierarchy',
      'Mobile-optimized typography & instant WhatsApp enquiry flow',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    mockupType: 'business',
    mockupStats: [
      { label: 'Concept Focus', value: 'B2B Lead Capture' },
      { label: 'Layout', value: 'Responsive Grid' },
    ],
    relatedServiceId: 'web-design-dev',
  },
  {
    id: 'demo-sahyadri-industrial',
    title: 'Sahyadri Precision Works',
    category: 'Business Websites',
    label: 'DEMO PROJECT',
    shortDescription:
      'Industrial capability & product specification website concept built for regional manufacturers looking to expand beyond local referrals.',
    fullDescription:
      'A clean B2B manufacturing showcase demo tailored for Kolhapur industrial units — highlighting machinery specs, quality workflows, downloadable spec requests, and direct RFQ enquiries.',
    previewImage: '/images/portfolio/demo-industrial.jpg',
    previewAlt: 'Demo project preview for industrial manufacturing capability website',
    accentHex: '#38BDF8',
    secondaryHex: '#2563EB',
    highlights: [
      'Structured product & capability catalog interface',
      'Direct quotation enquiry form with service categorization',
      'Fast-loading architecture suited for mobile B2B buyers',
    ],
    stack: ['Vite', 'TypeScript', 'Responsive UI', 'SEO Schema'],
    mockupType: 'business',
    mockupStats: [
      { label: 'Concept Focus', value: 'Industrial RFQ' },
      { label: 'Compatibility', value: 'Mobile + Desktop' },
    ],
    relatedServiceId: 'web-design-dev',
  },
  {
    id: 'demo-courtyard-hotel',
    title: 'The Courtyard Heritage Stay',
    category: 'Hotel Websites',
    label: 'DEMO PROJECT',
    shortDescription:
      'Luxury boutique hotel & resort demo featuring twilight gallery framing, suite comparison cards, and direct room enquiry.',
    fullDescription:
      'A hospitality showcase concept built for hotels and resorts wanting direct bookings without relying solely on third-party aggregators — featuring visual suite cards, dining highlights, and instant WhatsApp concierge.',
    previewImage: '/images/portfolio/demo-hotel.jpg',
    previewAlt: 'Demo project preview showing twilight luxury heritage hotel courtyard architecture',
    accentHex: '#38BDF8',
    secondaryHex: '#8B5CF6',
    highlights: [
      'Atmospheric architectural hero & curated room showcase',
      'Direct WhatsApp reservation & banquet enquiry integration',
      'Integrated Google Maps directions & local landmark highlights',
    ],
    stack: ['React', 'Motion UI', 'Google Maps Embed', 'WhatsApp API'],
    mockupType: 'hotel',
    mockupStats: [
      { label: 'Concept Focus', value: 'Direct Bookings' },
      { label: 'Experience', value: 'Visual Hospitality' },
    ],
    relatedServiceId: 'web-design-dev',
  },
  {
    id: 'demo-saffron-bistro',
    title: 'Saffron & Stone Bistro',
    category: 'Hotel Websites',
    label: 'DEMO PROJECT',
    shortDescription:
      'Modern restaurant & cafe web experience with interactive signature dish menu, ambience preview, and instant table request.',
    fullDescription:
      'A culinary brand demo crafted for restaurants and boutique dining venues — pairing moody editorial photography slots with scannable digital menus and one-tap table booking enquiries.',
    previewImage: '/images/portfolio/demo-bistro.jpg',
    previewAlt: 'Demo project preview for fine dining restaurant digital menu and reservation website',
    accentHex: '#2563EB',
    secondaryHex: '#38BDF8',
    highlights: [
      'Categorized interactive digital menu & chef specials showcase',
      'One-tap mobile table booking & directions CTA',
      'Clean mobile menu ergonomics for diners on the go',
    ],
    stack: ['React', 'Tailwind CSS', 'Interactive Menu', 'Local SEO'],
    mockupType: 'hotel',
    mockupStats: [
      { label: 'Concept Focus', value: 'Dining & Tables' },
      { label: 'Access', value: 'QR & Web Ready' },
    ],
    relatedServiceId: 'web-design-dev',
  },
  {
    id: 'demo-royal-lotus-wedding',
    title: 'Royal Lotus Vivah Invite',
    category: 'Wedding Invitations',
    label: 'DEMO PROJECT',
    shortDescription:
      'Interactive scroll-animated Indian wedding invitation website featuring ceremony schedule, countdown timer, and map directions.',
    fullDescription:
      'A flagship digital wedding invitation concept designed for effortless family sharing via WhatsApp — blending royal midnight-and-gold filigree aesthetics with ceremony timings, venue GPS links, and musical ambiance controls.',
    previewImage: '/images/portfolio/demo-wedding.jpg',
    previewAlt: 'Demo project preview of royal midnight sapphire and gold Indian wedding invitation artwork',
    accentHex: '#8B5CF6',
    secondaryHex: '#38BDF8',
    highlights: [
      'Ceremony-by-ceremony timeline (Haldi, Sangeet, Muhurat, Reception)',
      'One-click WhatsApp share preview & Google Maps venue navigation',
      'Smooth scroll-triggered floral & typographic reveals',
    ],
    stack: ['React', 'Framer Motion', 'WhatsApp OG Cards', 'Responsive Audio/UI'],
    mockupType: 'wedding',
    mockupStats: [
      { label: 'Concept Focus', value: 'WhatsApp Invite' },
      { label: 'Format', value: 'Interactive Microsite' },
    ],
    relatedServiceId: 'digital-wedding-invitations',
  },
  {
    id: 'demo-velvet-save-the-date',
    title: 'Velvet Dusk Save-The-Date',
    category: 'Wedding Invitations',
    label: 'DEMO PROJECT',
    shortDescription:
      'Minimalist animated digital wedding card & countdown website crafted for quick smartphone opening and social announcements.',
    fullDescription:
      'A sleek Save-The-Date interactive card and micro-website concept built for couples wanting a refined contemporary announcement with live countdown, dress-code notes, and RSVP enquiry routing.',
    previewImage: '/images/portfolio/demo-savethedate.jpg',
    previewAlt: 'Demo project preview of luxury minimal save-the-date digital wedding card',
    accentHex: '#38BDF8',
    secondaryHex: '#8B5CF6',
    highlights: [
      'Lightweight animated card opening fast even on 4G mobile networks',
      'Live event countdown & Add-to-Calendar friendly schedule view',
      'Custom monogram emblem & personalized family greeting layout',
    ],
    stack: ['Vite', 'SVG Art', 'Framer Motion', 'Mobile-First'],
    mockupType: 'wedding',
    mockupStats: [
      { label: 'Concept Focus', value: 'Save The Date' },
      { label: 'Shareability', value: 'Instant Mobile Link' },
    ],
    relatedServiceId: 'digital-wedding-invitations',
  },
  {
    id: 'demo-aether-brand-kit',
    title: 'Aether Studio Brand Kit',
    category: 'Creative Digital Projects',
    label: 'DEMO PROJECT',
    shortDescription:
      'Interactive brand identity launch showcase combining 3D glassmorphic motion visuals, typography guidelines, and promo assets.',
    fullDescription:
      'A creative digital showcase concept illustrating how startups and modern retail brands can launch a cohesive visual identity — uniting digital brand guidelines, social promo templates, and interactive launch pages.',
    previewImage: '/images/portfolio/demo-creative.jpg',
    previewAlt: 'Demo project preview showing iridescent 3D violet and neon blue crystal brand sculpture',
    accentHex: '#8B5CF6',
    secondaryHex: '#2563EB',
    highlights: [
      'Cohesive color, typography & social promotional asset system',
      'Interactive motion-rich product teaser layout',
      'Export-ready digital campaign banners & invitation cards',
    ],
    stack: ['Visual Direction', 'Motion Design', 'React', 'Brand Systems'],
    mockupType: 'creative',
    mockupStats: [
      { label: 'Concept Focus', value: 'Brand Launch' },
      { label: 'Scope', value: 'Web + Promo Kit' },
    ],
    relatedServiceId: 'creative-digital-solutions',
  },
  {
    id: 'demo-kolhapur-event-pass',
    title: 'Horizon Creative Summit Pass',
    category: 'Creative Digital Projects',
    label: 'DEMO PROJECT',
    shortDescription:
      'Interactive digital event invitation & schedule micro-experience built for conferences, workshops, and cultural launches.',
    fullDescription:
      'A custom interactive event invitation concept featuring digital speaker lineups, session schedules, smart venue navigation, and branded shareable invite cards designed to drive attendee excitement.',
    previewImage: '/images/portfolio/demo-summit.jpg',
    previewAlt: 'Demo project preview of futuristic interactive event invitation microsite',
    accentHex: '#38BDF8',
    secondaryHex: '#8B5CF6',
    highlights: [
      'Interactive event schedule with session filter highlights',
      'Shareable digital invitation card & WhatsApp event broadcast format',
      'Custom animated hero badge & attendee registration routing',
    ],
    stack: ['React', 'Tailwind CSS', 'Interactive UI', 'Event UX'],
    mockupType: 'creative',
    mockupStats: [
      { label: 'Concept Focus', value: 'Event Experience' },
      { label: 'Delivery', value: 'Custom Microsite' },
    ],
    relatedServiceId: 'creative-digital-solutions',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'modern-designs',
    title: 'Modern & Creative Designs',
    description:
      'Bespoke dark & light aesthetic systems, crisp typography, and custom visual hierarchy — never cookie-cutter templates.',
    tag: 'Design Craft',
  },
  {
    id: 'mobile-friendly',
    title: 'Mobile-Friendly Websites',
    description:
      'Engineered to feel effortless on Android phones, iPhones, tablets, laptops, and large desktop displays with zero horizontal overflow.',
    tag: 'Responsive UX',
  },
  {
    id: 'affordable',
    title: 'Affordable Solutions',
    description:
      'Transparent, practical pricing structured for emerging local businesses, hospitality brands, startups, and families.',
    tag: 'Smart Value',
  },
  {
    id: 'support',
    title: 'Personalized Client Support',
    description:
      'Work directly with the founders via phone, WhatsApp, or in-person consultation in Kagal & Kolhapur — no impersonal ticket queues.',
    tag: 'Direct Access',
  },
  {
    id: 'engineering-team',
    title: 'Passionate Young Engineering Team',
    description:
      'Three driven engineering minds combining modern web stacks with fresh creative energy and disciplined problem-solving.',
    tag: 'Engineering Rigor',
  },
  {
    id: 'creative-experiences',
    title: 'Creative Digital Experiences',
    description:
      'From scroll-animated wedding invitations to interactive brand sites, every touchpoint is designed to be memorable and shareable.',
    tag: 'Interactive Impact',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 01',
    title: 'Understand Your Requirements',
    description:
      'We listen closely to your business goals, target audience, occasion details, and visual preferences to define a clear scope.',
    outcome: 'Clear project brief & timeline alignment',
  },
  {
    step: 'STEP 02',
    title: 'Plan & Design',
    description:
      'We map user flows, craft wireframes, select typography and color direction, and design interactive interface layouts.',
    outcome: 'Visual direction & structure approval',
  },
  {
    step: 'STEP 03',
    title: 'Development',
    description:
      'We build responsive, fast, accessible front-end and backend experiences with clean semantic code and smooth motion.',
    outcome: 'Working staging build across devices',
  },
  {
    step: 'STEP 04',
    title: 'Review & Revisions',
    description:
      'You test every screen, link, form, and animation with us while we refine copy, spacing, and interactions carefully.',
    outcome: 'Polished final experience signed off',
  },
  {
    step: 'STEP 05',
    title: 'Final Delivery',
    description:
      'We deploy your website or digital invitation, verify SEO, mobile share previews, and forms, and provide guided handover.',
    outcome: 'Live launch & direct founder support',
  },
];

export const SERVICE_OPTIONS = [
  'Website Design & Development',
  'Digital Wedding Invitations',
  'Creative Digital Solutions',
  'Custom Digital Project / Consultation',
];
