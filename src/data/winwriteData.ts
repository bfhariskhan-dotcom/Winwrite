export const WINWRITE_BRAND = {
  name: 'Winwrite',
  logoUrl: 'https://i.postimg.cc/d3dRRCYG/Whats-App-Image-2026-11-22-at-7-40-42-PM.jpg',
  aboutPortraitUrl: 'https://i.postimg.cc/g2VD05Tv/Picture1.jpg',
  phoneDisplay: '03700800052',
  phoneFormatted: '+92 370 0800052',
  phoneHref: 'tel:+923700800052',
  whatsappHref: 'https://wa.me/923700800052',
  email: 'paksaadhafiz@gmail.com',
  emailHref: 'mailto:paksaadhafiz@gmail.com',
  address: 'Deans Trade Center, Peshawar Cantt',
  cityRegion: 'Peshawar Cantt, KP, Pakistan',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596613089702',
  linkedinUrl: 'https://www.linkedin.com/in/hafeez-khan-2490a722/',
  gumroadUrl: 'https://hafeezcrafts.gumroad.com',
};

export type PageRoute =
  | 'home'
  | 'books'
  | 'services'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface BookProduct {
  id: string;
  title: string;
  author: string;
  category: string;
  pages: number;
  coverUrl: string;
  pdfUrl: string;
  priceDigitalPkr: number;
  accentBar: string;
  description: string;
}

export const BOOKS: BookProduct[] = [
  {
    id: 'book-winning-proposal',
    title: 'From Business Idea to Winning Proposal',
    author: 'Hafizullah Khan · Winwrite',
    category: 'Proposals & Strategy',
    pages: 148,
    coverUrl: 'https://i.postimg.cc/nLxdN6k9/From-Business-Idea-to-Winning-Proposal.png',
    pdfUrl: 'https://winwrite.pk/From%20Business%20Idea%20to%20Winning%20Proposal.pdf',
    priceDigitalPkr: 1200,
    accentBar: 'bg-orange-600',
    description:
      'Turn raw business concepts into persuasive, tender-ready proposals that win contracts.',
  },
  {
    id: 'book-waste-to-gems',
    title: 'From Waste to Gems',
    author: 'Hafizullah Khan · Winwrite',
    category: 'Entrepreneurship',
    pages: 132,
    coverUrl: 'https://i.postimg.cc/zfNd49j3/From-Waste-to-Gems-2-Chap.jpg',
    pdfUrl: 'https://winwrite.pk/From%20Waste%20to%20Gems%20Chap.pdf',
    priceDigitalPkr: 1200,
    accentBar: 'bg-emerald-600',
    description:
      'Transform overlooked by-products, idle skills, and waste streams into profitable ventures.',
  },
  {
    id: 'book-right-business-idea',
    title: 'The Right Business Idea',
    author: 'Hafizullah Khan · Winwrite',
    category: 'Startup Validation',
    pages: 118,
    coverUrl: 'https://i.postimg.cc/25YHgPwZ/the-right-busniss-idea.png',
    pdfUrl: 'https://winwrite.pk/The%20Right%20Bus%20Idea.pdf',
    priceDigitalPkr: 1200,
    accentBar: 'bg-amber-500',
    description:
      'Validate real market demand, margins, and working capital before investing.',
  },
  {
    id: 'book-ecommerce-journey',
    title: 'Your Ecommerce Journey',
    author: 'Hafizullah Khan · Winwrite',
    category: 'E-Commerce Growth',
    pages: 156,
    coverUrl: 'https://i.postimg.cc/YS7XTJ3F/Your-Ecommerce-Journey-intro.png',
    pdfUrl: 'https://winwrite.pk/Your%20Ecommerce%20Journey-intro.pdf',
    priceDigitalPkr: 1200,
    accentBar: 'bg-indigo-600',
    description:
      'A practical roadmap from product selection and store copy to paid ads and COD scaling.',
  },
];

export interface ServiceItem {
  id:
    | 'copywriting'
    | 'ad-creation'
    | 'business-plan'
    | 'business-proposals';
  number: string;
  title: string;
  tagline: string;
  description: string;
  turnaround: string;
  pricePkr: number;
  priceLabel: string;
  startingFormat: string;
  image: string;
  accentColor: string;
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'copywriting',
    number: '01',
    title: 'Copywriting Services',
    tagline: 'Emails · Web Copy · Landing Pages',
    description:
      'Clear, customer-focused messaging that explains what you do in seconds and turns visitors into buyers.',
    turnaround: '2–3 Days',
    pricePkr: 2000,
    priceLabel: 'PKR 2,000',
    startingFormat: 'Web, Email & Sales Copy',
    image: '/src/assets/images/service_copywriting_1795373936326.jpg',
    accentColor: 'bg-orange-500',
    deliverables: [
      'Website & Landing Copy',
      'Sales Email Sequences',
      'Brand Storytelling & Brochures',
      '2 Revision Rounds',
    ],
  },
  {
    id: 'ad-creation',
    number: '02',
    title: 'Ad Creation & Scripts',
    tagline: 'Meta · TikTok · Google Ads',
    description:
      'Scroll-stopping ad hooks, primary copy variations, and short video scripts tailored for small budgets.',
    turnaround: '2–3 Days',
    pricePkr: 3000,
    priceLabel: 'PKR 3,000',
    startingFormat: 'Ad Angles + Scripts',
    image: '/src/assets/images/hero_winwrite_studio_1795373936173.jpg',
    accentColor: 'bg-rose-500',
    deliverables: [
      '10+ Ad Hook Headlines',
      'Video & Reel Scripts',
      'Carousel Ad Copy',
      'A/B Copy Variations',
    ],
  },
  {
    id: 'business-plan',
    number: '03',
    title: 'Business Plan Development',
    tagline: 'Startup Plans · PKR Models',
    description:
      'Practical feasibility dossiers and clear PKR financial projections built for micro and small ventures.',
    turnaround: '5–7 Days',
    pricePkr: 8000,
    priceLabel: 'PKR 8,000',
    startingFormat: 'Business Plan + Sheet',
    image: '/src/assets/images/service_business_plan_1795373937380.jpg',
    accentColor: 'bg-emerald-500',
    deliverables: [
      'Executive Growth Plan',
      'Market Sizing & Strategy',
      'PKR Financial Projections',
      'NDA Protected',
    ],
  },
  {
    id: 'business-proposals',
    number: '04',
    title: 'Business Proposals',
    tagline: 'Funding · Grants · Tenders',
    description:
      'Persuasive, structured funding, grant, and corporate proposals that help small enterprises win support.',
    turnaround: '2–4 Days',
    pricePkr: 5000,
    priceLabel: 'PKR 5,000',
    startingFormat: 'Complete Proposal Dossier',
    image: '/src/assets/images/service_proposals_1795373937345.jpg',
    accentColor: 'bg-indigo-600',
    deliverables: [
      'Funding & Grant Structure',
      'Compliance Matrix',
      'Pricing & Impact Case',
      '48h Express Option',
    ],
  },
];

export interface CaseStudy {
  id: string;
  category: 'Copywriting' | 'Business Plans' | 'Proposals';
  title: string;
  clientType: string;
  location: string;
  outcomeMetric: string;
  outcomeContext: string;
  summary: string;
  accentBar: string;
  image: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs-1',
    category: 'Business Plans',
    title: 'Solar Micro-Grid Feasibility Plan',
    clientType: 'Renewable Energy',
    location: 'Islamabad & KP',
    outcomeMetric: 'PKR 140M',
    outcomeContext: 'Financing Approved',
    summary: '38-page investor-ready feasibility plan with 5-year capex tables.',
    accentBar: 'bg-emerald-500',
    image: '/src/assets/images/service_business_plan_1795373937380.jpg',
  },
  {
    id: 'cs-2',
    category: 'Copywriting',
    title: 'Logistics SaaS Web & Ad Copy',
    clientType: 'B2B Tech',
    location: 'Lahore & UAE',
    outcomeMetric: '+162%',
    outcomeContext: 'Demo Requests',
    summary: 'Rebuilt website messaging, ad hooks, and email sequences.',
    accentBar: 'bg-orange-500',
    image: '/src/assets/images/service_copywriting_1795373936326.jpg',
  },
  {
    id: 'cs-3',
    category: 'Proposals',
    title: 'Infrastructure Supply Tender Bid',
    clientType: 'Civil Contractor',
    location: 'Peshawar Cantt',
    outcomeMetric: 'PKR 85M',
    outcomeContext: 'Contract Awarded',
    summary: 'Technical methodology and compliance matrix ranked #1.',
    accentBar: 'bg-indigo-600',
    image: '/src/assets/images/service_proposals_1795373937345.jpg',
  },
  {
    id: 'cs-4',
    category: 'Copywriting',
    title: 'E-Commerce Store & Ad Launch',
    clientType: 'Retail Brand',
    location: 'Karachi',
    outcomeMetric: '4.1x ROAS',
    outcomeContext: 'Launch Return',
    summary: 'Store messaging and paid social video scripts.',
    accentBar: 'bg-rose-500',
    image: '/src/assets/images/service_copywriting_1795373936326.jpg',
  },
];

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  description: string;
  checklist: string[];
  accentBar: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: '01',
    title: 'Share Your Business Scale',
    duration: 'Day 1',
    description:
      'Tell us about your venture scale or pick a book/service package—priced up to 3x lower than agency rates.',
    checklist: ['Micro & small business friendly', 'Transparent PKR rate', 'WhatsApp confirmation'],
    accentBar: 'bg-orange-500',
  },
  {
    step: '02',
    title: 'Research & Strategy',
    duration: 'Days 2–3',
    description: 'We align on audience, ad hooks, or PKR market assumptions.',
    checklist: ['Competitor & buyer audit', 'Messaging blueprint', 'MBA-mentored review'],
    accentBar: 'bg-amber-500',
  },
  {
    step: '03',
    title: 'Drafting & Design',
    duration: 'Days 3–5',
    description: 'Clear copywriting, ad scripts, or structured proposals crafted to convert.',
    checklist: ['Customer-focused copy', 'Linked PKR sheets', 'Clean formatting'],
    accentBar: 'bg-emerald-500',
  },
  {
    step: '04',
    title: 'Delivery & Support',
    duration: 'Final Handoff',
    description: 'Revisions completed and files delivered cleanly via WhatsApp & email.',
    checklist: ['2 revision rounds', 'Editable source files', 'WhatsApp & email delivery'],
    accentBar: 'bg-indigo-600',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  service: string;
  resultBadge: string;
  accentBar: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Winwrite turned our rough notes into a 40-page business plan and PKR financial model approved on the first review.',
    author: 'Tariq Mahmood',
    role: 'Managing Director',
    company: 'Khyber Agro Cold Storage',
    service: 'Business Plan',
    resultBadge: 'PKR 95M Financed',
    accentBar: 'bg-emerald-500',
  },
  {
    id: 't2',
    quote:
      'After Winwrite rewrote our store landing copy and ad scripts, qualified orders doubled within the first month.',
    author: 'Sanaullah Afridi',
    role: 'Founder & CEO',
    company: 'PakRoute Tech',
    service: 'Copywriting & Ads',
    resultBadge: '2.3x Lead Rate',
    accentBar: 'bg-orange-500',
  },
  {
    id: 't3',
    quote:
      'They delivered a compliant technical and commercial tender proposal in 72 hours that won us the contract.',
    author: 'Kamran Qureshi',
    role: 'Business Development',
    company: 'Frontier Civil Works',
    service: 'Proposals',
    resultBadge: '3 Tenders Won',
    accentBar: 'bg-indigo-600',
  },
];

export interface TransformSample {
  id: string;
  label: string;
  accentColor: string;
  beforeTitle: string;
  beforeText: string;
  beforeNote: string;
  afterTitle: string;
  afterText: string;
  afterNote: string;
}

export const TRANSFORM_SAMPLES: TransformSample[] = [
  {
    id: 'copy',
    label: 'Web & Ad Copy',
    accentColor: 'text-orange-600',
    beforeTitle: 'Generic Draft',
    beforeText: 'We sell high quality leather wallets at good price. Order now.',
    beforeNote: 'Weak Hook · Low Conversion',
    afterTitle: 'Winwrite Rewrite',
    afterText:
      'Full-grain Peshawari leather built to age with character—slim 8-card fit, RFID shield, 48h COD.',
    afterNote: 'High-Intent Hook · Clear Value',
  },
  {
    id: 'plan',
    label: 'Business Plan',
    accentColor: 'text-emerald-600',
    beforeTitle: 'Raw Idea',
    beforeText: 'We want PKR 50M to open a cold storage facility because demand is big.',
    beforeNote: 'Unstructured · No Math',
    afterTitle: 'Winwrite Plan',
    afterText:
      '4,000-ton solar cold storage targeting 18% KP crop loss—PKR 28.4M Year-2 EBITDA, 26-month payback.',
    afterNote: 'Structured PKR Math',
  },
  {
    id: 'proposal',
    label: 'Funding & Bid Proposal',
    accentColor: 'text-indigo-600',
    beforeTitle: 'Basic Email',
    beforeText: 'Please find attached our price quote of PKR 42M for your tender.',
    beforeNote: 'Non-Compliant',
    afterTitle: 'Winwrite Bid',
    afterText:
      'Clause-by-clause compliance matrix, ISO checkpoints, and 45-day phased delivery at PKR 42M.',
    afterNote: '100% Rubric Aligned',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Are the downloadable book PDFs full books or demo previews?',
    answer:
      'The PDF links open a free 2–3 page demo preview in a new browser tab so you can inspect the writing and contents first. Message us on WhatsApp (03700800052) to order the complete edition for PKR 1,200.',
  },
  {
    question: 'How do I order the complete book after reading the 2–3 page demo?',
    answer:
      'Click Order Full Book on WhatsApp or message 03700800052 to confirm your order and receive the complete PDF edition.',
  },
  {
    question: 'Why are Winwrite writing rates lower than market agencies?',
    answer:
      'We run Winwrite as a youth-powered social mission—charging at least 3x less than typical agencies so small businesses thrive while students earn toward their education.',
  },
  {
    question: 'How can I contact Saad Hafeez directly?',
    answer:
      'Call or WhatsApp 03700800052, email paksaadhafiz@gmail.com, or visit Deans Trade Center, Peshawar Cantt.',
  },
];

export const MARQUEE_TOP_ITEMS = [
  { text: 'All 4 Business Books · PKR 1,200 Each', color: 'text-orange-600' },
  { text: 'Free 2–3 Page PDF Previews', color: 'text-rose-600' },
  { text: 'Copywriting Services · PKR 2,000', color: 'text-amber-600' },
  { text: 'Ad Creation & Scripts · PKR 3,000', color: 'text-emerald-600' },
  { text: 'PKR Business Plans & Proposals', color: 'text-indigo-600' },
];

export const MARQUEE_BOTTOM_ITEMS = [
  { text: 'Deans Trade Center · Peshawar Cantt', color: 'text-orange-600' },
  { text: 'WhatsApp 03700800052 · Saad Hafeez', color: 'text-emerald-600' },
  { text: 'paksaadhafiz@gmail.com', color: 'text-indigo-600' },
  { text: '2–3 Page Demo PDFs · New Tab Reader', color: 'text-rose-600' },
];
