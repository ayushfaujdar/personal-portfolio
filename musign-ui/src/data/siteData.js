const ASSET_BASE =
  'https://zljshxrqfufdgdauahdm.supabase.co/storage/v1/object/public/uploads/musign/assets';

export const HERO_BG = `${ASSET_BASE}/r6/vis/v18.webp`;
export const BRAND_FILM_POSTER = `${ASSET_BASE}/r6/film/brand-film-pip.webp`;

export const MEGA_MENU = {
  primary: [
    { label: 'Projects', href: '#works' },
    {
      label: 'About',
      href: '#stats',
      children: [
        { label: 'Company', href: '#stats' },
        { label: 'Awards', href: '#works' },
        { label: 'Insight', href: '#release' },
        { label: 'Archive', href: '#release' },
        { label: 'Mubbangi', href: '#bxlab' },
      ],
    },
    { label: 'Contact', href: '#contact' },
    { label: 'Hiring', href: '#contact' },
  ],
  services: [
    'All Services',
    'Corporate Website Development',
    'Group Website Development',
    'Multilingual Website Development',
    'Manufacturing B2B Website Development',
    'Brand E-commerce Development',
    'Website Renewal',
    'Branding & BX',
    'BX LAB',
    'AI Platform & App Build and Launch',
    'SEO & GEO',
  ],
  solutions: [
    'All Solutions',
    'm-CMS™',
    'm-COMMERCE',
    'm-CHAT™',
    'sufly®',
    'sufly® CRM',
    'CAIR by sufly',
    'reelss',
    'LENIS',
    'kakkung',
    'm-CARE',
  ],
};

export const WORKS_DATA = [
  {
    name: 'Hince',
    category: 'E-Commerce Website Renewal',
    award: '',
    img: `${ASSET_BASE}/r6/works/hince-th.webp`,
    year: '2025',
    summary:
      'Editorial beauty commerce renewal uniting high-impact product storytelling with fast global checkout flows.',
  },
  {
    name: 'CJ 4DPLEX',
    category: 'Corporate Website Renewal',
    award: 'Web Awards 2024 · Technology Services, Grand Prize',
    img: `${ASSET_BASE}/r6/works/cj4d-th.webp`,
    year: '2024',
    summary:
      'Immersive global corporate flagship for ScreenX & 4DX theater technologies with dynamic cinema showcase modules.',
  },
  {
    name: 'CJ Cheiljedang',
    category: 'Corporate Website Renewal',
    award: 'Web Awards 2025 · Large Enterprise, Excellence Award',
    img: `${ASSET_BASE}/r6/works/cjcheil-th.webp`,
    year: '2025',
    summary:
      'Enterprise-scale global corporate portal built for multi-region governance, IR clarity, and brand trust.',
  },
  {
    name: 'Lotte Duty Free',
    category: 'E-Commerce Website Renewal',
    award: 'Web Awards 2024 · Service & Brand Promotion, Excellence Award',
    img: `${ASSET_BASE}/r6/works/lotte-th.webp`,
    year: '2024',
    summary:
      'High-conversion travel retail campaign & VIP shopping platform tailored for multilingual travelers.',
  },
  {
    name: 'Ananti',
    category: 'sufly On-Demand Management',
    award: '',
    img: `${ASSET_BASE}/r6/works/ananti-th.webp`,
    year: '2025',
    summary:
      'Continuous brand design and seasonal campaign operations powered by our dedicated sufly creative team.',
  },
  {
    name: 'Osang Healthcare',
    category: 'Corporate Website Renewal',
    award: 'Web Awards 2025 · Healthcare, Grand Prize',
    img: `${ASSET_BASE}/r6/works/ohc-01.webp`,
    year: '2025',
    summary:
      'Global diagnostic healthcare enterprise website featuring investor relations and structured product architecture.',
  },
  {
    name: 'The Whoo Royal Art Gift',
    category: 'E-Commerce Website Renewal',
    award: 'IECO Award 2023 · Internet Shopping, Grand Prize',
    img: `${ASSET_BASE}/r6/works/whoo-01.webp`,
    year: '2023',
    summary:
      'Luxury heritage gifting commerce experience blending royal craft visual direction with bespoke packaging flows.',
  },
  {
    name: 'V&A Beauty',
    category: 'E-Commerce Website Renewal',
    award: '',
    img: `${ASSET_BASE}/r6/works/va-11.webp`,
    year: '2024',
    summary:
      'Art-driven beauty flagship storefront combining museum editorial aesthetics and direct-to-consumer commerce.',
  },
  {
    name: 'Ancors',
    category: 'Corporate Website Renewal',
    award: '',
    img: `${ASSET_BASE}/r6/works/ancors-th.webp`,
    year: '2025',
    summary:
      'Global cosmetics ODM/OEM B2B corporate platform built on m-CMS with interactive R&D and ESG storytelling.',
  },
  {
    name: 'Manyo Factory',
    category: 'E-Commerce Website Renewal',
    award: '',
    img: `${ASSET_BASE}/r6/works/manyo-th.webp`,
    year: '2024',
    summary:
      'Clean-beauty D2C e-commerce platform optimized for editorial discovery, routine bundles, and mobile retention.',
  },
];

export const STATS_DATA = [
  { value: 13, label: 'Years of design and development', sub: 'since 2014' },
  { value: 115, label: 'Design & development awards', sub: '' },
  { value: 7, label: 'Solutions we built ourselves', sub: '' },
  { value: 5, label: 'Years, average client partnership', sub: 'we stay for the long run' },
];

export const SERVICES_DATA = [
  {
    id: 'corporation',
    tab: 'CORPORATION',
    index: '01 / 07',
    title: 'Corporation',
    subtitle: 'Corporate websites',
    description:
      'We build corporate sites that carry the brand’s own story.',
    detail:
      'From group-wide holdings portals to B2B manufacturing flagships, we align brand narrative, IA governance, and multilingual m-CMS administration.',
    img: `${ASSET_BASE}/r6/vis/v08.webp`,
  },
  {
    id: 'ecommerce',
    tab: 'E-COMMERCE',
    index: '02 / 07',
    title: 'E-commerce',
    subtitle: 'Brand stores',
    description:
      'We build stores brands sell from directly. The brand experience comes first, not the platform’s default template.',
    detail:
      'Bespoke D2C storefronts engineered for editorial conversion, custom bundle builders, and seamless ERP/CRM integration.',
    img: `${ASSET_BASE}/r6/vis/v02.webp`,
  },
  {
    id: 'mcms',
    tab: 'M-CMS™',
    index: '03 / 07',
    title: 'm-CMS™',
    subtitle: 'Our own CMS',
    description:
      'The people who own a site should be able to change it. That is why we built the management tool ourselves.',
    detail:
      'Our proprietary multi-tenant visual CMS with AI copy generation, grammar checks, automated multilingual translation, SEO/GEO automation, and 2FA.',
    img: `${ASSET_BASE}/r6/vis/v10.webp`,
  },
  {
    id: 'sufly',
    tab: 'SUFLY®',
    index: '04 / 07',
    title: 'sufly®',
    subtitle: 'On-demand creative team',
    description:
      'Instead of repeating project-by-project outsourcing, keep a team that already knows your brand.',
    detail:
      'Subscription-based dedicated creative unit covering AI visuals, brand key visuals, social campaigns, UI/UX, and annual site operations.',
    img: `${ASSET_BASE}/r6/vis/v03.webp`,
  },
  {
    id: 'mcare',
    tab: 'M-CARE™',
    index: '05 / 07',
    title: 'm-CARE™',
    subtitle: 'Operation & server care',
    description:
      'Operation starts where the build ends. The team that made it stays on.',
    detail:
      '24/7 cloud infrastructure monitoring, WAF security hardening, pooling management, and proactive SLA maintenance.',
    img: `${ASSET_BASE}/r6/vis/v04.webp`,
  },
  {
    id: 'native',
    tab: 'NATIVE APP',
    index: '06 / 07',
    title: 'Native app',
    subtitle: 'iOS · Android',
    description:
      'Apps that share one design and one back office with your website.',
    detail:
      'Unified mobile commerce and membership apps synchronized in real time with your m-CMS content and customer data.',
    img: `${ASSET_BASE}/r6/vis/v06-w800.webp`,
  },
  {
    id: 'aisaas',
    tab: 'AI SAAS',
    index: '07 / 07',
    title: 'AI SaaS',
    subtitle: 'Our own AI products',
    description:
      'AI tools we build and run ourselves, from search readiness reports to CRM.',
    detail:
      'Production SaaS suite including sufly® CRM, CAIR AI search-readiness diagnostics, and m-CHAT™ intelligent customer support.',
    img: `${ASSET_BASE}/r6/vis/v01.webp`,
  },
];

export const PRODUCTS_DATA = [
  {
    num: '01',
    name: 'sufly® CRM',
    category: 'B2B Sales Management SaaS',
    description:
      'From lead intake to contracts and project operations in one flow. A B2B integrated business platform where we verified firsthand the contract close rate rising from 2% to 30%.',
    logo: `${ASSET_BASE}/r5b/products/crm-logo.svg`,
    preview: `${ASSET_BASE}/r6/products/platform/crm.webp`,
    accent: '#2c6df6',
  },
  {
    num: '02',
    name: 'CAIR',
    category: 'AI Search Readiness & Behavior Report',
    description:
      'Conversion AI Report by sufly checks, from a URL alone, whether AI search engines can read your site. Install the tracking script and it shows visitor behavior and conversions in the same report.',
    logo: `${ASSET_BASE}/r5b/products/sufly-logo.svg`,
    preview: `${ASSET_BASE}/r6/products/platform/cair.webp`,
    accent: '#0ea5e9',
  },
  {
    num: '03',
    name: 'm-CMS™',
    category: 'Website Solution',
    description:
      'm-CMS is an AI-based web CMS developed in-house by musign. It supports AI content generation, grammar and typo checking, automatic multilingual translation, SEO automation, and two-step authentication.',
    logo: `${ASSET_BASE}/r5b/products/mcms-logo.svg`,
    preview: `${ASSET_BASE}/r6/vis/v10.webp`,
    accent: '#6366f1',
  },
  {
    num: '04',
    name: 'sufly®',
    category: 'On-demand Creative Team',
    description:
      'sufly is a corporate design subscription and on-demand creative team. A dedicated team handles AI visuals, brand key visuals, ads and social media, branding, UI/UX, e-commerce, and annual design operations on a monthly basis.',
    logo: `${ASSET_BASE}/r5b/products/sufly-logo.svg`,
    preview: `${ASSET_BASE}/r6/vis/v03.webp`,
    accent: '#3b82f6',
  },
  {
    num: '05',
    name: 'Commerce Apps',
    category: 'Commerce Apps for Your Own Store',
    description:
      'Three apps you install on an Imweb store. reelss shows short-form videos linked to products, LENIS shows popups and banners under set conditions and schedules, and kakkung adds product filters, build-your-own bundles, and personalized recommendations.',
    logo: `${ASSET_BASE}/r5b/products/reelss-logo.svg`,
    preview: `${ASSET_BASE}/r6/vis/v02.webp`,
    accent: '#14b8a6',
    apps: ['reelss', 'LENIS', 'kakkung'],
  },
  {
    num: '06',
    name: 'm-CARE',
    category: 'Server Management Service',
    description:
      'm-Care is musign’s server management and operations service. In partnership with Gabia AWS, it provides pooling management, access management, a web application firewall, and server monitoring in one package.',
    logo: `${ASSET_BASE}/r5b/products/mcms-logo.svg`,
    preview: `${ASSET_BASE}/r6/vis/v06-w800.webp`,
    accent: '#64748b',
  },
];

export const RELEASE_DATA = [
  {
    tag: 'Magazine',
    title: 'm-CMS GA4 INSIGHT REPORT',
    img: `${ASSET_BASE}/r6/vis/v13.webp`,
    href: 'https://blog.naver.com/musigncorp',
  },
  {
    tag: 'Magazine',
    title: 'MUSIGN X OSANG HEALTHCARE',
    img: `${ASSET_BASE}/r5/rel/224375007497.webp`,
    href: 'https://blog.naver.com/musigncorp/224375007497',
  },
  {
    tag: 'Magazine',
    title: 'WHAT IS m-CMS',
    img: `${ASSET_BASE}/r5/rel/224317908618.webp`,
    href: 'https://blog.naver.com/musigncorp/224317908618',
  },
  {
    tag: 'Magazine',
    title: 'SUFLY CRM JUNE UPDATE',
    img: `${ASSET_BASE}/r5/rel/224307055822.webp`,
    href: 'https://blog.naver.com/musigncorp/224307055822',
  },
  {
    tag: 'Magazine',
    title: 'AI ANSWER VISIBILITY',
    img: `${ASSET_BASE}/r5/rel/224338418483.webp`,
    href: 'https://blog.naver.com/musigncorp/224338418483',
  },
  {
    tag: 'Magazine',
    title: 'MUSIGN X ILLUMIEL',
    img: `${ASSET_BASE}/r5/rel/224310831617.webp`,
    href: 'https://blog.naver.com/musigncorp/224310831617',
  },
  {
    tag: 'Magazine',
    title: 'WHEN YOU NEED SUFLY CRM',
    img: `${ASSET_BASE}/r5/rel/224305768577.webp`,
    href: 'https://blog.naver.com/musigncorp/224305768577',
  },
  {
    tag: 'Magazine',
    title: 'SUFLY CRM CUSTOMER 360',
    img: `${ASSET_BASE}/r5/rel/224320926830.webp`,
    href: 'https://blog.naver.com/musigncorp/224320926830',
  },
];

export const CLIENT_LOGOS = Array.from({ length: 30 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `partner_${num}`,
    url: `${ASSET_BASE}/logos/partner_${num}.png`,
    alt: `Partner ${num}`,
  };
});

export const BGM_TRACKS = [
  { id: 'pulses', title: 'Clipped Analog Pulses', dur: '02:48', bpm: 118, freq: 110 },
  { id: 'slide', title: 'Slide into the Beat', dur: '03:12', bpm: 122, freq: 130.81 },
  { id: 'angular-motif', title: 'Angular Motif', dur: '02:54', bpm: 124, freq: 146.83 },
  { id: 'nocturnal-polish', title: 'Nocturnal Polish', dur: '03:36', bpm: 108, freq: 98 },
  { id: 'runway-tension', title: 'Runway Tension', dur: '02:40', bpm: 126, freq: 164.81 },
  { id: 'studio-echo', title: 'Studio Echoes', dur: '03:04', bpm: 114, freq: 123.47 },
];

export const SFX_PRESETS = [
  { id: 'soft', label: 'Soft' },
  { id: 'tick', label: 'Tick' },
  { id: 'bubble', label: 'Bubble' },
  { id: 'wood', label: 'Wood' },
  { id: 'pop', label: 'Pop' },
  { id: 'chime', label: 'Chime' },
  { id: 'glass', label: 'Glass' },
  { id: 'key', label: 'Keys' },
  { id: 'off', label: 'Off' },
];

export const ENQUIRY_SERVICES = [
  'Website',
  'E-commerce',
  'App development',
  'Branding',
  'sufly services',
  'CRM & project portal',
  'AI platform',
  'Maintenance & operations',
  'm-CARE infra & servers',
  'Other',
];
