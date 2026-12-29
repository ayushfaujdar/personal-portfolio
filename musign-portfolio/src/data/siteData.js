// Ayush Faujdar — web designer & developer portfolio content.
// Every visual on the page is either a live website preview or a
// field-relevant UI mockup (FieldVisual) — no random stock imagery.

export const CONTACT = {
  name: 'Ayush Faujdar',
  role: 'Web Designer & Developer',
  email: 'ayushfaujdar007@gmail.com',
  instagramHandle: '@standal1_',
  instagramUrl: 'https://instagram.com/standal1_',
  linkedinUrl: 'https://www.linkedin.com/in/ayush-faujdar-558571225',
  linkedinLabel: 'linkedin.com/in/ayush-faujdar-558571225',
  portfolioUrl: 'https://ayush-faujdar.vercel.app/',
  portfolioLabel: 'ayush-faujdar.vercel.app',
};

export const MEGA_MENU = {
  primary: [
    { label: 'Works', href: '#works' },
    {
      label: 'About',
      href: '#about',
      children: [
        { label: 'Why me', href: '#stats' },
        { label: 'Who I build for', href: '#who' },
        { label: 'Benefits & FAQ', href: '#faq' },
      ],
    },
    { label: 'Services & prices', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],
  services: [
    { label: 'Website Design — ₹7,999 / $499', href: '#services', serviceIndex: 0 },
    { label: 'E-commerce Store — ₹14,999 / $799', href: '#services', serviceIndex: 1 },
    { label: 'AI Chatbot — ₹9,999', href: '#services', serviceIndex: 2 },
    { label: 'Online Booking — included', href: '#services', serviceIndex: 3 },
    { label: 'Automation — ₹4,999', href: '#services', serviceIndex: 4 },
    { label: 'Care Plan — ₹999/mo', href: '#services', serviceIndex: 5 },
  ],
  extras: [
    { label: 'Booking & enquiries built in', href: '#process' },
    { label: 'WhatsApp-ready contact buttons', href: '#process' },
    { label: 'Google Maps, hours & reviews', href: '#process' },
    { label: 'Fast, mobile-first pages', href: '#faq' },
    { label: 'AI chatbot answers, 24/7', href: '#services' },
    { label: 'Launch in about 7 days', href: '#process' },
  ],
};

// 11 live websites. HealUp is a live project; the rest are full demo
// concepts built for real businesses — labelled honestly on the page.
export const WORKS_DATA = [
  {
    name: 'HealUp',
    category: 'Pharmacy E-commerce Website',
    tag: 'Live project',
    url: 'https://healup-pharmacy.vercel.app/',
    accent: '#0B6B4A',
    summary:
      'A complete online pharmacy storefront — browse medicines and health products, add to cart and order, designed so repeat orders take seconds, not phone calls.',
    features: ['Medicine catalogue & search', 'Cart & checkout', 'Repeat-order friendly'],
  },
  {
    name: 'MP09 Salon',
    category: 'Salon Website · Indore, India',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/mp09-salon/',
    accent: '#14532d',
    summary:
      'Salon website concept that puts services, prices, branches and academy enquiries up front — so clients book online instead of waiting on DM replies.',
    features: ['Services & academy courses', 'Branch details', 'WhatsApp booking'],
  },
  {
    name: 'The Party Pro',
    category: 'Events Website · Delhi, India',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/the-party-pro/',
    accent: '#7c2d12',
    summary:
      'Luxury kids’ birthday and themed party decor, presented like a premium studio — galleries, packages and an enquiry flow that sells the celebration before the call.',
    features: ['Theme galleries', 'Packages', 'Date enquiry flow'],
  },
  {
    name: 'Tathastu Salon',
    category: 'Salon & Spa Website · Indore, India',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/tathastu-salon/',
    accent: '#581c1c',
    summary:
      'Dark, maroon-and-gold luxury spa concept — therapies described like rituals, salon services and academy enquiries in one calm, premium page.',
    features: ['Therapy menu', 'Salon services', 'Academy enquiries'],
  },
  {
    name: 'S. Tatsaya',
    category: 'Family Salon & Spa Website · Indore, India',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/s-tatsaya/',
    accent: '#0f766e',
    summary:
      'Light blush-and-teal calm for a family salon and spa — treatment journey, therapy menu and prices that prove the affordable positioning at a glance.',
    features: ['Treatment journey', 'Therapy prices', 'Online booking'],
  },
  {
    name: 'Momentum Fitness',
    category: 'Gym Website · Pune, India',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/momentum-fitness/',
    accent: '#1c1917',
    summary:
      'High-energy gym concept built to convert trial visits into memberships — programs, trainers, pricing and a join-now path on every screen.',
    features: ['Programs & trainers', 'Membership pricing', 'Trial booking'],
  },
  {
    name: 'M&R Café',
    category: 'Café Website · Tampa, US',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/mr-cafe/',
    accent: '#7f1d1d',
    summary:
      'Southern soul-food café concept with the full menu, hours and catering front and centre — made for hungry customers deciding in ten seconds.',
    features: ['Full menu', 'Hours & location', 'Catering enquiries'],
  },
  {
    name: 'Pawron Grooming',
    category: 'Pet Grooming Website · Miami, US',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/pawron-grooming/',
    accent: '#0B6B4A',
    summary:
      'At-home dog grooming concept for Miami & Broward — transformation galleries, services and booking that turns Instagram fans into appointments.',
    features: ['Transformation gallery', 'Service areas', 'Appointment booking'],
  },
  {
    name: 'Balloon Joy',
    category: 'Event Decor Website · Michigan, US',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/balloon-joy/',
    accent: '#9d174d',
    summary:
      'Balloon decor concept for Metro Detroit parties — occasions, galleries and a date-and-city enquiry flow instead of endless text-message threads.',
    features: ['Occasion galleries', 'Packages', 'Date & city enquiry'],
  },
  {
    name: 'Studio 421',
    category: 'Fashion Boutique E-commerce · Atlanta, US',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/studio-421/',
    accent: '#292524',
    summary:
      'Boutique shopping concept for an “it girl closet” — new fits daily, same-day pickup and DM-to-shop turned into a real storefront.',
    features: ['Shop the drop', 'Same-day pickup', 'Real checkout'],
  },
  {
    name: 'Sunny Beauty',
    category: 'Beauty Salon Website · Charlotte, US',
    tag: 'Demo concept',
    url: 'https://ayush-faujdar.vercel.app/demos/sunny-beauty/',
    accent: '#a16207',
    summary:
      'Warm, bright beauty salon concept — services, stylists and online booking designed to fill the appointment book week after week.',
    features: ['Services & stylists', 'Online booking', 'Gallery of work'],
  },
];

export const STATS_DATA = [
  { value: 11, label: 'Websites built', sub: 'live right now — click any work above to open it' },
  { value: 2, label: 'Countries served', sub: 'small businesses in India + the United States' },
  { value: 7, label: 'Days, typical launch', sub: 'from first call to a live website' },
  { value: 1, label: 'Person, end to end', sub: 'you talk to the person who designs & builds it' },
];

export const SERVICES_DATA = [
  {
    id: 'website',
    tab: 'WEBSITE DESIGN',
    index: '01 / 06',
    title: 'Website Design',
    subtitle: 'For salons, gyms, cafés & local businesses',
    price: '₹7,999',
    priceNote: '/ $499 in the US',
    description:
      'A fast, beautiful website that turns visitors into calls, bookings and walk-ins.',
    detail:
      'Home, services with prices, gallery, about, Google Maps, hours, reviews and contact — written and designed around your brand, mobile-first, with online booking and WhatsApp contact built in.',
    visual: 'website',
    features: ['Home, services & prices, gallery, about', 'Online booking + WhatsApp button', 'Google Maps, hours & reviews', 'Mobile-first, loads in under a second'], outcome: 'Customers see prices, trust you, and book — without a single DM.',
  },
  {
    id: 'ecommerce',
    tab: 'E-COMMERCE',
    index: '02 / 06',
    title: 'E-commerce Store',
    subtitle: 'Sell products online, day and night',
    price: '₹14,999',
    priceNote: '/ $799 in the US',
    description:
      'Your own online store — products, cart, checkout and orders, without marketplace commissions eating your margin.',
    detail:
      'Product catalogue, categories, cart and checkout, order notifications and a simple way to add new products yourself. Like the HealUp pharmacy store above — click it and try it.',
    visual: 'ecommerce',
    features: ['Product catalogue with categories & search', 'Cart, checkout & order notifications', 'Add products yourself in minutes', 'No marketplace commission on your sales'], outcome: 'Your shop stays open 24/7, even when your shutter is down.',
  },
  {
    id: 'chatbot',
    tab: 'AI CHATBOT',
    index: '03 / 06',
    title: 'AI Chatbot',
    subtitle: 'Answers customers while you sleep',
    price: '₹9,999',
    priceNote: 'one-time setup',
    description:
      'An AI assistant on your website that answers prices, timings and service questions instantly — 24/7.',
    detail:
      'Trained on your services, prices and policies. It answers common questions, collects enquiries and hands over to you on WhatsApp or email when a human is needed.',
    visual: 'chatbot',
    features: ['Trained on your services, prices & policies', 'Answers instantly, day and night', 'Captures name, number & enquiry', 'Hands over to you on WhatsApp when needed'], outcome: 'No customer waits till morning for a price — and no enquiry is lost.',
  },
  {
    id: 'booking',
    tab: 'BOOKING SYSTEM',
    index: '04 / 06',
    title: 'Booking System',
    subtitle: 'Appointments without the DM chaos',
    price: 'Included',
    priceNote: 'with every website',
    description:
      'Customers pick a service, date and time and book themselves — you just get the notification.',
    detail:
      'Service menu, available slots, booking form and instant enquiry alerts to your email or WhatsApp. No more “price?” DMs at midnight going unanswered.',
    visual: 'booking',
    features: ['Service menu with real prices', 'Live slots — no double bookings', 'Instant alert on your WhatsApp/email', 'Automatic reminder to the customer'], outcome: 'Your appointment book fills itself while you work.',
  },
  {
    id: 'automation',
    tab: 'AUTOMATION',
    index: '05 / 06',
    title: 'Automation',
    subtitle: 'Follow-ups that send themselves',
    price: '₹4,999',
    priceNote: 'one-time setup',
    description:
      'Enquiry alerts, review requests and follow-up messages that go out automatically, every time.',
    detail:
      'New enquiry → instant alert to you. Visit done → polite review request to the customer. Quiet week → a reminder offer. Small systems that quietly bring repeat business.',
    visual: 'automation',
    features: ['Instant enquiry alerts to you', 'Polite follow-ups on day 2 & 5', 'Review requests after every visit', 'Quiet-week reminder offers'], outcome: 'Repeat business without you remembering to chase anyone.',
  },
  {
    id: 'care',
    tab: 'CARE PLAN',
    index: '06 / 06',
    title: 'Care Plan',
    subtitle: 'Updates, fixes & small changes',
    price: '₹999/mo',
    priceNote: 'cancel anytime',
    description:
      'Your website stays fast, secure and up to date — price changes, new photos, offers, done for you.',
    detail:
      'Monthly content updates, offer banners, backups and priority fixes. You run your business; I keep the website running. No lock-in — cancel whenever you like.',
    visual: 'care',
    features: ['Price, photo & offer updates done for you', 'Backups and security checks', 'Speed kept under a second', 'Priority fixes when something breaks'], outcome: 'Your website always looks current — you never touch it.',
  },
];

// Process — what working with Ayush actually looks like.
export const PROCESS_DATA = [
  {
    num: '01',
    name: 'Discovery',
    category: 'Step 01 · Day 1 · A short call',
    description:
      'We talk about your business: what you sell, who your customers are, and what the website must do — bookings, orders or calls. I research your brand, your Instagram and your competitors before designing anything.',
    points: ['Free first call', 'Brand & competitor research', 'Fixed price, agreed upfront'],
    visual: 'discovery',
  },
  {
    num: '02',
    name: 'Design',
    category: 'Step 02 · Days 2–3 · You see it first',
    description:
      'I design your homepage around your colours, photos and prices — not a recoloured template. You review the real design and tell me what to change before I build the rest.',
    points: ['Designed around your brand', 'Your photos & real prices', 'Revisions before build'],
    visual: 'design',
  },
  {
    num: '03',
    name: 'Build',
    category: 'Step 03 · Days 4–6 · Everything wired up',
    description:
      'I build every page, connect booking or checkout, add WhatsApp contact, Google Maps and the AI chatbot if you chose one — then test it on real phones, because that is where your customers are.',
    points: ['Booking / checkout connected', 'WhatsApp & Maps wired in', 'Tested on mobile first'],
    visual: 'build',
  },
  {
    num: '04',
    name: 'Launch & Care',
    category: 'Step 04 · Day 7 · Live, then looked after',
    description:
      'Your website goes live on your domain and I show you how enquiries and orders reach you. After launch, the ₹999/mo care plan covers updates, offers and fixes — or you run it yourself, your choice.',
    points: ['Live on your domain', 'Enquiries straight to you', 'Optional ₹999/mo care plan'],
    visual: 'launch',
  },
];

// Benefits & FAQ — honest answers, no invented testimonials.
export const FAQ_DATA = [
  {
    tag: 'Benefit',
    title: 'Customers book while you sleep',
    text: 'Online booking and enquiry forms work at 2 AM, on Sundays, and during your busiest hour — the moments DMs go unanswered and customers book elsewhere. Every booking lands on your WhatsApp with the service, date and customer number — you just confirm and show up.',
    visual: 'clock',
  },
  {
    tag: 'FAQ',
    title: 'How long does it take?',
    text: 'Typically about 7 days from our first call to a live website, if photos and prices reach me on time. E-commerce stores can take a little longer depending on how many products you have.',
    visual: 'cost',
  },
  {
    tag: 'Benefit',
    title: 'One person, no agency hand-offs',
    text: 'You talk to me, I design it, I build it, I launch it. No account managers, no “the team will get back to you” — and that is exactly why the price stays honest.',
    visual: 'person',
  },
  {
    tag: 'FAQ',
    title: 'What do you need from me?',
    text: 'Your logo if you have one, photos of your work or shop, your services and prices, and 30 minutes for a first call. No logo or photos yet? I will help you sort that out too. Most clients send everything in one WhatsApp message and we are designing the next day.',
    visual: 'discovery',
  },
  {
    tag: 'Benefit',
    title: 'Found on Google, trusted instantly',
    text: 'Your services, prices, hours, map and reviews in one place. When someone searches “salon near me”, a real website is what makes them pick you over the next listing. Prices visible, booking one tap away, reviews right there — that is the difference between a search and a customer.',
    visual: 'google',
  },
  {
    tag: 'FAQ',
    title: 'What does it cost, exactly?',
    text: 'Website design ₹7,999 ($499 US), e-commerce ₹14,999 ($799 US), AI chatbot ₹9,999, automation ₹4,999, care plan ₹999/mo. Booking is included with every website. The price we agree is the price you pay.',
    visual: 'cost',
  },
  {
    tag: 'Benefit',
    title: 'An AI chatbot that answers for you',
    text: 'Prices, timings, location, “do you do bridal makeup?” — answered instantly on your website, day and night, with real enquiries passed straight to you.',
    visual: 'chatbot',
  },
  {
    tag: 'FAQ',
    title: 'I already have Instagram. Why a website?',
    text: 'Instagram is rented land — reach changes, accounts get restricted, and booking still happens in messy DMs. Your website is yours: it takes bookings, shows prices clearly and shows up on Google.',
    visual: 'instagram',
  },
];

// Who I build for — the kinds of businesses in the works above.
export const WHO_CELLS = [
  { title: 'Salons & Spas', sub: 'Services, prices & online booking' },
  { title: 'Gyms & Fitness', sub: 'Trials, plans & memberships' },
  { title: 'Cafés & Restaurants', sub: 'Menus, hours & catering' },
  { title: 'Pet Grooming', sub: 'Galleries & appointments' },
  { title: 'Events & Parties', sub: 'Packages & date enquiries' },
  { title: 'Pharmacies', sub: 'Online ordering, repeat customers' },
  { title: 'Beauty Studios', sub: 'Stylists & a full appointment book' },
  { title: 'Fashion Boutiques', sub: 'Shop the drop, same-day pickup' },
  { title: 'Local Shops', sub: 'Found on Google, trusted fast' },
  { title: 'Clinics & Wellness', sub: 'Treatments & consultation booking' },
  { title: 'Coaches & Trainers', sub: 'Programs & enquiry funnels' },
  { title: 'Your Business', sub: 'If customers book or buy, it fits' },
];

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
  'Website Design',
  'E-commerce Store',
  'AI Chatbot',
  'Booking System',
  'Automation',
  'Care Plan',
  'Not sure yet',
];
