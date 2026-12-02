import logoMarkUrl from '../assets/brand/logo-mark.webp';
import caseSeoUrl from '../assets/images/case_seo_ranking.webp';
import caseSocialUrl from '../assets/images/case_social_sales.webp';
import creativeLookbookUrl from '../assets/images/creative_campaign_lookbook.webp';
import heroAtelierUrl from '../assets/images/hero_growth_atelier.webp';
import rabiuHeadshotUrl from '../assets/images/rabiu_headshot.webp';

export interface TransformationMetric {
  label: string;
  before: string;
  after: string;
  delta: string;
}

export interface TransformationCase {
  id: string;
  category: 'seo' | 'social' | 'cro';
  categoryLabel: string;
  timeframe: string;
  title: string;
  clientContext: string;
  summary: string;
  image: string;
  imageAlt: string;
  headlineMetric: string;
  beforeSummary: string;
  afterSummary: string;
  metrics: TransformationMetric[];
  trajectoryPoints: { label: string; before: number; after: number }[];
  actionsTaken: string[];
}

export interface IndustryProject {
  id: string;
  number: string;
  domain: string;
  name: string;
  industry: string;
  focusAreas: string[];
  summary: string;
  challenge: string;
  impact: string;
  deliverables: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  titlePrefix: string;
  titleAccent: string;
  summary: string;
  businessValue: string;
  deliverables: string[];
  typicalTimeline: string;
}

export interface PackageItem {
  id: string;
  number: string;
  name: string;
  priceLabel: string;
  originalPrice?: string;
  isFree?: boolean;
  isFeatured?: boolean;
  delivery: string;
  tagline: string;
  highlights: string[];
  idealFor: string;
}

export interface ClientReview {
  id: string;
  quote: string;
  handle: string;
  country: string;
  platform: string;
  orderScope: string;
  turnaround: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverable: string;
  guarantee: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const HERO_IMAGE = heroAtelierUrl;
export const PORTRAIT_IMAGE = rabiuHeadshotUrl;
export const ABOUT_PORTRAIT_IMAGE = rabiuHeadshotUrl;
export const LOGO_MARK_IMAGE = logoMarkUrl;

export const TRUST_STATS = [
  { id: 'audit', value: 0, prefix: '$', suffix: '', label: 'Free Store & SEO Audit', sub: 'Previously $49 · 48h Actionable Roadmap' },
  { id: 'seo-lift', value: 740, prefix: '+', suffix: '%', label: 'Organic Traffic Lift', sub: 'Low page-5 positions to Top-3 rankings' },
  { id: 'social-roas', value: 4.8, prefix: '', suffix: 'x', label: 'Social Funnel ROAS', sub: 'Zero conversions to scalable store sales', decimals: 1 },
  { id: 'rating', value: 5.0, prefix: '', suffix: '★', label: 'Verified Fiverr Rating', sub: 'Real client orders across US, UK, DE & JO', decimals: 1 },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'seo-low-to-high',
    category: 'seo',
    categoryLabel: 'SEO & AI Search Visibility',
    timeframe: '5-Month Engagement',
    title: 'From Page-5 Obscurity to Top-3 Organic Rankings',
    clientContext: 'Specialty Skincare & Botanical Retail Store (Shopify)',
    summary:
      'A catalog of 140+ products sat invisible past Google page four with unindexed variants, duplicate meta tags, and thin collection copy. Restructured technical architecture, search intent clusters, and JSON-LD schema to capture page-one commercial traffic.',
    image: caseSeoUrl,
    imageAlt: 'Stepped obsidian architectural blocks illuminated by a light beam symbolizing organic ranking ascent',
    headlineMetric: '#48 → #2.4 Avg Position · +740% Organic Revenue',
    beforeSummary:
      'Buried on pages 4–6 for high-intent product queries. Crawlers wasted budget on filter parameter URLs while collections lacked descriptive hierarchy or structured data.',
    afterSummary:
      'Captured Top-3 organic positions for 38 high-intent commercial keywords and surfaced in AI-assisted shopping citations, multiplying qualified non-branded clicks.',
    metrics: [
      { label: 'Avg. Commercial Keyword Rank', before: 'Pos. #48', after: 'Pos. #2.4', delta: '+45.6 spots' },
      { label: 'Monthly Organic Sessions', before: '180 / mo', after: '14,600 / mo', delta: '+8,011%' },
      { label: 'Top-3 Ranked Keywords', before: '2 terms', after: '38 terms', delta: '19x coverage' },
      { label: 'Organic Monthly Revenue', before: '$420 / mo', after: '$18,900 / mo', delta: '+740% scale' },
    ],
    trajectoryPoints: [
      { label: 'Month 1', before: 12, after: 14 },
      { label: 'Month 2', before: 13, after: 28 },
      { label: 'Month 3', before: 11, after: 52 },
      { label: 'Month 4', before: 14, after: 76 },
      { label: 'Month 5', before: 12, after: 94 },
    ],
    actionsTaken: [
      'Resolved canonical conflicts, crawl traps, and Core Web Vitals bottlenecks across 140+ SKUs',
      'Rebuilt collection taxonomy around buyer-intent keywords and internal link hubs',
      'Authored conversion-ready product & collection copy plus FAQ & Product JSON-LD schema',
      'Connected Search Console + Google Merchant Center for unified search & AI discovery',
    ],
  },
  {
    id: 'social-zero-to-sales',
    category: 'social',
    categoryLabel: 'Social Media & Commerce Funnel',
    timeframe: '90-Day Turnaround',
    title: 'From Zero Social Conversions to Massive Store Sales',
    clientContext: 'Direct-to-Consumer Lifestyle & Beauty Brand (Meta + TikTok)',
    summary:
      'Posting consistently yielded likes and profile views but zero attributed checkouts due to broken Meta Pixel events, unlinked catalogs, and generic traffic links. Rebuilt the full social-to-checkout pipeline into a repeatable sales engine.',
    image: caseSocialUrl,
    imageAlt: 'Studio campaign photograph of botanical glass skincare bottles on dark slate',
    headlineMetric: '0.1% → 3.6% Social Conversion · $68.4k/mo Attributed Sales',
    beforeSummary:
      'Inconsistent posting without conversion tracking, disconnected Instagram & Facebook Shops, and cold visitors landing on cluttered unoptimized homepages with 0.1% conversion.',
    afterSummary:
      'Clean Meta Pixel + Catalog sync, shoppable reels, problem-solution creative hooks, and Klaviyo cart recovery turned social impressions into high-margin daily orders.',
    metrics: [
      { label: 'Social Landing Conversion Rate', before: '0.1%', after: '3.6%', delta: '36x higher' },
      { label: 'Monthly Social-Driven Revenue', before: '$0 – $240', after: '$68,400 / mo', delta: 'Massive sales' },
      { label: 'Blended Return on Ad Spend', before: '0.4x', after: '4.8x ROAS', delta: 'Profitable scale' },
      { label: 'Abandoned Cart Recovery', before: '0%', after: '24% recovered', delta: '+$9.2k / mo saved' },
    ],
    trajectoryPoints: [
      { label: 'Week 2', before: 4, after: 18 },
      { label: 'Week 4', before: 5, after: 37 },
      { label: 'Week 6', before: 4, after: 58 },
      { label: 'Week 8', before: 6, after: 79 },
      { label: 'Week 12', before: 5, after: 96 },
    ],
    actionsTaken: [
      'Configured Meta Business Suite, Commerce Manager, clean catalog feeds, and verified Pixel events',
      'Replaced generic posts with conversion-focused short-form product hooks and shoppable tags',
      'Built dedicated social landing sections with clear benefits, reviews, and friction-free mobile checkout',
      'Paired social traffic with automated Klaviyo welcome & abandoned-checkout SMS/email flows',
    ],
  },
  {
    id: 'cro-storefront-retention',
    category: 'cro',
    categoryLabel: 'Storefront CRO & Retention',
    timeframe: '6-Week Sprint',
    title: 'High-Bounce Storefront Rebuilt for Repeat Purchases',
    clientContext: 'Apparel & Lifestyle Shopify Storefront',
    summary:
      'Shoppers arrived on mobile and bounced before seeing collection benefits or shipping clarity. Streamlined Shopify theme sections, product page persuasion hierarchy, and automated post-purchase retention.',
    image: creativeLookbookUrl,
    imageAlt: 'Editorial eCommerce lookbook flatlay featuring swimwear packaging and botanical oils',
    headlineMetric: '2.8x Mobile Discovery Speed · +31% Repeat Customer Rate',
    beforeSummary:
      'Heavy hero sliders, buried variant selectors, missing shipping/returns answers, and zero automated email follow-up after first visit.',
    afterSummary:
      'Editorial product presentation with sticky mobile add-to-cart, clear trust blocks, campaign lookbooks, and segmented retention campaigns.',
    metrics: [
      { label: 'Mobile Bounce Rate', before: '69%', after: '34%', delta: '-35 pts' },
      { label: 'Add-to-Cart Rate', before: '2.1%', after: '6.8%', delta: '3.2x lift' },
      { label: 'Repeat Purchase Rate', before: '9%', after: '31%', delta: '+22 pts' },
      { label: 'Email Revenue Share', before: '0%', after: '27% of total', delta: 'Automated' },
    ],
    trajectoryPoints: [
      { label: 'Week 1', before: 20, after: 24 },
      { label: 'Week 2', before: 19, after: 41 },
      { label: 'Week 3', before: 21, after: 62 },
      { label: 'Week 4', before: 20, after: 78 },
      { label: 'Week 6', before: 20, after: 91 },
    ],
    actionsTaken: [
      'Redesigned homepage & product detail hierarchy for 3-second mobile comprehension',
      'Added high-converting collection visuals, sizing clarity, and upfront shipping confidence',
      'Implemented segmented welcome, browse abandonment, and win-back CRM sequences',
    ],
  },
];

export const INDUSTRY_PROJECTS: IndustryProject[] = [
  {
    id: 'aqua-morada',
    number: '01',
    domain: 'aquamorada.com',
    name: 'Aqua Morada',
    industry: 'Swimwear & Lifestyle',
    focusAreas: ['Merchandising', 'Collection Discovery', 'Cross-Sell', 'Brand Story'],
    summary:
      'Elevated resort and swimwear merchandising with cohesive collection discovery, editorial lookbook flow, and complementary cross-sell pairing.',
    challenge:
      'Seasonal apparel shoppers needed effortless mix-and-match discovery without losing the elevated brand story between product pages.',
    impact:
      'Clearer category structure, intuitive size/fit guidance, and higher multi-item cart affinity across core swimwear collections.',
    deliverables: [
      'Collection navigation & merchandising architecture',
      'Cross-sell pairing logic on product pages',
      'Brand storytelling & mobile visual hierarchy',
    ],
  },
  {
    id: 'belania-mx',
    number: '02',
    domain: 'belania.com.mx',
    name: 'BelaniaMX',
    industry: 'Ceremony Clothing & Accessories',
    focusAreas: ['Categorization', 'Navigation', 'Localization', 'Occasion Shopping'],
    summary:
      'Structured occasion-led categorization and regional localization so families find ceremony attire quickly without sifting through unorganized listings.',
    challenge:
      'Broad ceremony and formal accessories catalog created navigation friction for parents and event shoppers on mobile.',
    impact:
      'Streamlined occasion-based filtering, clear Spanish/regional shopping cues, and faster paths from search to checkout.',
    deliverables: [
      'Occasion-driven taxonomy & mega-menu structure',
      'Localized storefront copy and sizing alignment',
      'SEO-friendly collection landing structure',
    ],
  },
  {
    id: 'dandys',
    number: '03',
    domain: 'dandys.com',
    name: "Dandy's",
    industry: 'Gardening & Landscaping Supplies',
    focusAreas: ['Large Catalog', 'Product Discovery', 'Reviews', 'Shipping Clarity'],
    summary:
      'Simplified a high-SKU landscaping supply storefront with bulk delivery clarity, verified buyer reviews, and intent-driven product discovery.',
    challenge:
      'Heavy-goods buyers hesitate when bulk quantities, pallet shipping timelines, and product specs are buried.',
    impact:
      'Upfront shipping estimators, structured category filters, and prominent social proof reduced pre-purchase hesitation.',
    deliverables: [
      'Large-catalog filtering & search relevance tuning',
      'Bulk shipping clarity & trust block placement',
      'Product review visibility across high-margin SKUs',
    ],
  },
  {
    id: 'detailing1',
    number: '04',
    domain: 'detailing1.de',
    name: 'Detailing1',
    industry: 'Automotive Care & Detailing',
    focusAreas: ['Category Navigation', 'Product Education', 'Selection Guidance'],
    summary:
      'Transformed technical automotive detailing SKUs into a guided buying experience with clear application guidance and vehicle-care navigation.',
    challenge:
      'Enthusiasts and first-time buyers struggled to match chemical products, pads, and tools to specific surface needs.',
    impact:
      'Clearer product education modules and structured category pathways improved buyer confidence and kit completion.',
    deliverables: [
      'Surface-based category navigation',
      'Product education & usage specification blocks',
      'Technical SEO metadata across German catalog pages',
    ],
  },
  {
    id: 'liberty-safe',
    number: '05',
    domain: 'libertysafe.com',
    name: 'Liberty Safe',
    industry: 'Home & Gun Safes',
    focusAreas: ['High-Consideration', 'Product Evaluation', 'Purchase Confidence'],
    summary:
      'Built decision-grade comparison clarity and trust reassurance for high-ticket, high-consideration security products.',
    challenge:
      'High-ticket buyers require deep specification transparency, fire-rating clarity, and delivery confidence before committing.',
    impact:
      'Structured specification comparison and purchase confidence signals streamlined evaluation for serious buyers.',
    deliverables: [
      'High-consideration product evaluation hierarchy',
      'Specification comparison & trust architecture',
      'Conversion friction audit & recommendations',
    ],
  },
  {
    id: 'guests-on-earth',
    number: '06',
    domain: 'guestsonearth.com',
    name: 'Guests on Earth',
    industry: 'Eco-Conscious Home Cleaning',
    focusAreas: ['Values-Led Merchandising', 'Bundles & Refills', 'Retention'],
    summary:
      'Aligned sustainability-led storytelling with refill bundle merchandising and repeat-order retention hooks.',
    challenge:
      'Mission-driven DTC brands must communicate eco-credentials quickly while making starter kits and refills effortless to subscribe or reorder.',
    impact:
      'Stronger bundle value framing and retention touchpoints supporting higher lifetime customer value.',
    deliverables: [
      'Starter kit & refill bundle presentation',
      'Values-led product storytelling',
      'Retention & email lifecycle recommendations',
    ],
  },
];

export const CREATIVE_CAMPAIGNS = [
  { id: 'athletiq', title: 'AthletiQ', type: 'Brand hero banner · Fitness apparel', focus: 'High-impact above-the-fold positioning and collection entry CTA' },
  { id: 'solidarity', title: 'Solidarity Sales', type: 'Campaign banner · Footwear sale', focus: 'Urgency-led seasonal promotional creative for paid social & storefront' },
  { id: 'sand-editorial', title: 'Sand Editorial', type: 'Collection hero · Womenswear', focus: 'Editorial lookbook framing designed for mobile collection discovery' },
  { id: 'neutral-edit', title: 'Neutral Edit', type: 'Collection visual · Outerwear', focus: 'Tonal visual merchandising aligned with elevated product cards' },
  { id: 'boutique-basics', title: 'Boutique Basics', type: 'Store banner · Essentials', focus: 'Clean storefront banner built for evergreen multi-item bundling' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'shopify-optimization',
    number: '01',
    titlePrefix: 'Shopify Store ',
    titleAccent: 'Optimization',
    summary:
      'Remove friction across your homepage, collections, and product pages so mobile and desktop visitors convert with confidence.',
    businessValue: 'Make the store easier to understand, navigate, and shop while improving the conditions that support conversion.',
    deliverables: [
      'Homepage layout and visual hierarchy improvements',
      'Shopify theme customization and custom section design',
      'Product page structure: gallery, benefits, FAQs, shipping & trust signals',
      'Collection organization, filters, speed & checkout friction diagnostics',
    ],
    typicalTimeline: '5–10 days',
  },
  {
    id: 'seo-geo-visibility',
    number: '02',
    titlePrefix: 'SEO, GEO & ',
    titleAccent: 'AI Search Visibility',
    summary:
      'Move your store from buried page-four rankings to page-one organic traffic—structured for Google and modern AI discovery engines.',
    businessValue: 'Build a stronger organic discovery foundation and improve the quality and relevance of store content.',
    deliverables: [
      'Technical SEO review, crawl hygiene and indexability checks',
      'Commercial keyword research for products & key collections',
      'Page titles, meta descriptions, heading hierarchy & internal links',
      'Structured JSON-LD schema & Generative Engine Optimization (GEO)',
    ],
    typicalTimeline: '7–14 days',
  },
  {
    id: 'social-commerce',
    number: '03',
    titlePrefix: 'Social Commerce & ',
    titleAccent: 'Sales Funnels',
    summary:
      'Stop settling for empty likes. Connect your catalog, fix conversion tracking, and turn Facebook, Instagram, and TikTok into measurable sales channels.',
    businessValue: 'Make products easier to discover through social channels and convert views into tracked checkout orders.',
    deliverables: [
      'Meta Business Suite, Commerce Manager & TikTok Shop catalog setup',
      'Product synchronization, variants and catalog consistency review',
      'Meta Pixel & Conversion API event verification',
      'Shoppable post-to-product journey & creative hook optimization',
    ],
    typicalTimeline: '3–7 days',
  },
  {
    id: 'google-shopping',
    number: '04',
    titlePrefix: 'Google Shopping & ',
    titleAccent: 'Merchant Center',
    summary:
      'Get products approved, clean up feed errors, and surface eligible SKUs cleanly across Google Shopping and local business search.',
    businessValue: 'Improve product data quality and establish a reliable foundation for product discovery on Google.',
    deliverables: [
      'Google Merchant Center setup, website claim & policy alignment',
      'Product feed optimization, GTIN/attribute hygiene & disapproval fixes',
      'Shopify Google & YouTube channel synchronization',
      'Google Business Profile optimization & Search Console linking',
    ],
    typicalTimeline: '5–10 days',
  },
  {
    id: 'crm-retention',
    number: '05',
    titlePrefix: 'CRM & Email ',
    titleAccent: 'Retention Systems',
    summary:
      'Capture first-time visitors and recover lost checkouts automatically with Klaviyo and Shopify Email lifecycle flows.',
    businessValue: 'Follow up with interested shoppers, recover abandoned carts, and create repeat purchases.',
    deliverables: [
      'CRM requirements, platform selection & sign-up capture',
      'Welcome series & customer onboarding automation',
      'Abandoned-cart, abandoned-checkout & browse-abandonment flows',
      'Post-purchase review requests, segmentation & win-back campaigns',
    ],
    typicalTimeline: '5–10 days',
  },
  {
    id: 'cro-analytics',
    number: '06',
    titlePrefix: 'Conversion CRO & ',
    titleAccent: 'Analytics',
    summary:
      'Replace guesswork with funnel telemetry, behavioral analysis, and prioritized store experiments backed by real shopper data.',
    businessValue: 'Make improvement decisions evidence-based instead of relying on guesswork.',
    deliverables: [
      'Customer journey, collection-page & product-page usability review',
      'Analytics, GA4 & Shopify conversion tracking verification',
      'Mobile usability & funnel drop-off analysis',
      'Prioritized improvement roadmap & before/after evaluation',
    ],
    typicalTimeline: 'Ongoing / Sprint',
  },
  {
    id: 'content-video',
    number: '07',
    titlePrefix: 'Product Content & ',
    titleAccent: 'eCommerce Video',
    summary:
      'Banners, collection lookbooks, and short-form product videos engineered to communicate product value clearly and prompt buyer action.',
    businessValue: 'Communicate product value clearly and give buyers useful visual proof before purchasing.',
    deliverables: [
      'Product demonstration videos & short-form social content',
      'Storefront hero banners & seasonal campaign visuals',
      'Product listing copywriting & merchandising guidance',
    ],
    typicalTimeline: '3–7 days',
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: 'free-audit',
    number: '01',
    name: 'Free Store & SEO Audit',
    priceLabel: 'Free ($0)',
    originalPrice: '$49',
    isFree: true,
    isFeatured: true,
    delivery: '48–72 hours',
    tagline:
      'A clear, prioritized diagnostic on what is holding your store back across SEO rankings, social tracking, and checkout UX—completely free.',
    highlights: [
      'Homepage, collection & product page UX friction review',
      'SEO technical health, title tags, indexing & AI search check',
      'Social tracking (Meta Pixel / catalog) & funnel leak check',
      'Clear 30-day action roadmap delivered via PDF & walkthrough',
    ],
    idealFor: 'Any store owner ready to uncover hidden growth bottlenecks before spending a dollar.',
  },
  {
    id: 'store-design',
    number: '02',
    name: 'Store Design & Optimization',
    priceLabel: 'from $249',
    delivery: '5–10 days',
    tagline: 'A cleaner, faster, more convincing storefront that is easier to shop on mobile and desktop.',
    highlights: [
      'Homepage layout & visual hierarchy improvements',
      'Shopify theme customization & custom sections',
      'Product page structure: gallery, benefits, FAQs, shipping & returns',
      'Collection organization, filters & mobile navigation polish',
    ],
    idealFor: 'Stores receiving clicks that leave without adding to cart.',
  },
  {
    id: 'seo-geo',
    number: '03',
    name: 'SEO & GEO Growth Package',
    priceLabel: 'from $499',
    delivery: '7–14 days',
    tagline: 'Help Google and AI search tools understand what you sell so high-intent shoppers find you first.',
    highlights: [
      'Technical SEO audit, crawl & indexation review',
      'Keyword research for key collections & products',
      'Page titles, meta descriptions, headings & internal links',
      'Product & collection copy improvements + JSON-LD schema',
    ],
    idealFor: 'Brands tired of paying for every click and ready for compounding organic traffic.',
  },
  {
    id: 'social-commerce',
    number: '04',
    name: 'Social Commerce (Facebook & Instagram)',
    priceLabel: 'from $349',
    delivery: '3–7 days',
    tagline: 'Connect your catalog to Facebook, Instagram, and TikTok Shops with clean tracking that converts views into orders.',
    highlights: [
      'Meta Business Suite & Commerce Manager setup',
      'Facebook & Instagram product catalog synchronization',
      'Product variants & catalog consistency check',
      'Meta Pixel setup & conversion event verification',
    ],
    idealFor: 'Brands getting social engagement with little to no attributed store revenue.',
  },
  {
    id: 'google-presence',
    number: '05',
    name: 'Google Presence (Shopping & Business)',
    priceLabel: 'from $279',
    delivery: '5–10 days',
    tagline: 'Get your products and business information ready for Google Shopping and local search.',
    highlights: [
      'Google Merchant Center setup & website claim',
      'Product feed review & attribute improvements',
      'Shipping, returns & policy information alignment',
      'Google & YouTube channel connection on Shopify',
    ],
    idealFor: 'Stores blocked by Merchant Center errors or missing Google Shopping listings.',
  },
  {
    id: 'crm-email',
    number: '06',
    name: 'CRM & Email Campaign Package',
    priceLabel: 'from $499',
    delivery: '5–10 days',
    tagline: 'Automated emails that follow up with shoppers, recover abandoned carts, and bring customers back.',
    highlights: [
      'CRM requirements & platform selection (Klaviyo / Shopify Email)',
      'Sign-up form setup & welcome series',
      'Abandoned cart & abandoned checkout recovery flows',
      'Post-purchase follow-up & win-back automation',
    ],
    idealFor: 'Stores losing 70%+ of cart starters without automated follow-up.',
  },
  {
    id: 'full-store-az',
    number: '07',
    name: 'Full Store A–Z Growth Build',
    priceLabel: 'from $1,799',
    delivery: '3–6 weeks',
    tagline: 'A complete build and growth setup—design, products, SEO, Google, social channels, and email automation all connected under one plan.',
    highlights: [
      'Store setup, theme customization & catalog organization',
      'Full SEO & GEO foundation + Google Merchant Center & Search Console',
      'Facebook & Instagram catalog, Meta Pixel & conversion tracking',
      'CRM email automation flows + 30 days post-launch support',
    ],
    idealFor: 'New or relaunching brands wanting one accountable specialist from launch to scale.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    quote:
      'Rabiu and I worked great together, maintaining communication, creative problem-solving, flexibility, and teamwork to make this a successful business venture, and I am confident it will succeed.',
    handle: 'texascoffee76',
    country: 'United States',
    platform: 'Verified Fiverr Order',
    orderScope: 'eCommerce Growth & Store Setup',
    turnaround: '2 days · $100–$200',
  },
  {
    id: 'rev-2',
    quote:
      'Outstanding experience! Rabiu delivered high-quality product designs that exceeded my expectations. Communication was excellent throughout the project, and they were responsive to feedback and made revisions quickly.',
    handle: 'tommyfrankfurt7',
    country: 'Germany',
    platform: 'Verified Fiverr Order',
    orderScope: 'Storefront & Product Design',
    turnaround: '5 days · 5.0★',
  },
  {
    id: 'rev-3',
    quote:
      "I'm really impressed with the quality of work delivered. The seller understood exactly what I needed and executed it perfectly. They helped me set up everything properly and made the whole process smooth and stress free.",
    handle: 'henderson_white',
    country: 'United States',
    platform: 'Verified Fiverr Order',
    orderScope: 'Store Setup & Optimization',
    turnaround: '3 days · 5.0★',
  },
  {
    id: 'rev-4',
    quote:
      'Working with this social media manager has been amazing. My social media posting is now more consistent, professional, and engaging. They always use the right captions, hashtags, and posting strategies to help my page grow organically.',
    handle: 'henderson_white',
    country: 'United States',
    platform: 'Verified Fiverr Order',
    orderScope: 'Social Media Management',
    turnaround: '7 days · 5.0★',
  },
  {
    id: 'rev-5',
    quote: 'Lovely working with, great help and will use again 100%.',
    handle: 'brroklandcarpar',
    country: 'United Kingdom',
    platform: 'Verified Fiverr Order',
    orderScope: 'eCommerce Optimization',
    turnaround: '1 day · $200–$400',
  },
  {
    id: 'rev-6',
    quote:
      'Great seller! They helped me set up my store perfectly and made the whole process easy to understand. Very professional, responsive, and supportive. Highly recommend their service.',
    handle: 'cleff_max',
    country: 'United States',
    platform: 'Verified Fiverr Order',
    orderScope: 'Shopify Store Setup',
    turnaround: '3 days · 5.0★',
  },
  {
    id: 'rev-7',
    quote: 'Easy to work with and very professional. Highly recommend.',
    handle: 'landencummings',
    country: 'United States',
    platform: 'Verified Fiverr Order',
    orderScope: 'Store Optimization',
    turnaround: '2 days · $100–$200',
  },
  {
    id: 'rev-8',
    quote: 'Great work — Great! Highly recommend.',
    handle: 'bahaaizat',
    country: 'Jordan',
    platform: 'Verified Fiverr Order',
    orderScope: 'eCommerce Support',
    turnaround: '2 days · $50',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Claim Your Free Store Audit',
    duration: 'Day 1',
    summary:
      'Share your store URL, products, and biggest bottleneck—whether low Google rankings, zero social sales, or leaky product pages.',
    deliverable: 'Zero-cost intake & baseline snapshot',
    guarantee: '100% Free · No upfront commitment',
  },
  {
    step: '02',
    title: 'Deep Diagnostic & Opportunity Map',
    duration: 'Days 2–3',
    summary:
      'I inspect your technical SEO, Google Merchant feed, Meta Pixel tracking, mobile UX, and buyer journey to pinpoint the exact revenue leaks.',
    deliverable: 'Prioritized Free Audit PDF & actionable findings',
    guarantee: 'Specific to your store, never a generic template',
  },
  {
    step: '03',
    title: 'Clear Scope & Fixed Quote',
    duration: 'Day 4',
    summary:
      'If you choose to implement together, you receive a transparent breakdown of deliverables, timeline, and written quote before work begins.',
    deliverable: 'Written scope, timeline & fixed milestone plan',
    guarantee: 'No hidden retainers or surprise add-ons',
  },
  {
    step: '04',
    title: 'Precision Implementation',
    duration: 'Weeks 1–3',
    summary:
      'Execution across Shopify sections, technical SEO & schema, social catalogs, or Klaviyo retention flows—using minimum required store permissions.',
    deliverable: 'Clean theme, SEO, catalog & tracking rollout',
    guarantee: 'Direct specialist execution end-to-end',
  },
  {
    step: '05',
    title: 'QA Testing & Baseline Proof',
    duration: 'Launch Week',
    summary:
      'Every link, structured schema, Pixel purchase event, and mobile checkout interaction is verified and documented against your starting baseline.',
    deliverable: 'Verification checklist & performance documentation',
    guarantee: 'Verified tracking before any traffic scale',
  },
  {
    step: '06',
    title: 'Compound & Scale Next Priority',
    duration: 'Ongoing',
    summary:
      'Review ranking momentum, social ROAS, and cart recovery gains—then decide the next highest-leverage growth sprint when it makes business sense.',
    deliverable: 'Next-phase growth roadmap',
    guarantee: 'Built for long-term store independence',
  },
];

export const ABOUT_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'Understand before implementing.',
    description: 'I start by learning about your store and its objectives instead of recommending the same package to every business.',
  },
  {
    number: '02',
    title: 'Prioritize what matters.',
    description: 'Not every store needs a redesign or another marketing app. The right starting point depends on the evidence and the business goal.',
  },
  {
    number: '03',
    title: 'Combine strategy with implementation.',
    description: 'I help translate recommendations into practical changes, with an agreed scope and clear deliverables.',
  },
  {
    number: '04',
    title: 'Make progress understandable.',
    description: 'I explain the work, document what has been completed, and use relevant metrics where available to evaluate progress.',
  },
  {
    number: '05',
    title: 'Build for the longer term.',
    description: 'Where it makes sense, I help businesses move from isolated fixes towards an ongoing improvement process.',
  },
];

export const ABOUT_EXPERTISE = [
  'Shopify Store Optimization',
  'SEO & AI Search Visibility',
  'Google Shopping & Merchant Center',
  'Social Commerce Integration',
  'Conversion Rate Optimization',
  'CRM & Customer Retention',
  'eCommerce Content & Product Videos',
  'Store Banners & Campaign Visuals',
];

export const ABOUT_TOOLS = [
  'Shopify themes and sections',
  'Google Merchant Center',
  'Google Search Console',
  'Google Business Profile',
  'Meta Commerce Manager & Pixel',
  'TikTok Shop',
  'Klaviyo',
  'Shopify Email',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'What types of businesses do you work with?',
    a: 'I work with eCommerce businesses, particularly Shopify stores, that want to improve their storefront experience, online visibility, marketing integrations, conversion opportunities, or customer retention systems.',
  },
  {
    q: 'Is the Store & SEO Audit really free?',
    a: 'Yes. The initial Store & SEO Audit is completely free ($0, previously $49). I review your homepage, collection/product pages, technical SEO basics, and social tracking so you know exactly what is holding back growth before deciding on any paid package.',
  },
  {
    q: 'Do you only build Shopify stores?',
    a: 'No. My services also cover store optimization, eCommerce SEO, social commerce, CRM, marketing automation, product content, and related growth systems. The exact scope depends on your platform and requirements.',
  },
  {
    q: 'Can you work on a store that is already live?',
    a: 'Yes. Many improvements can be made to an existing store. The right starting point depends on its current setup, goals, and the opportunities identified in your free audit.',
  },
  {
    q: 'Do you guarantee sales or first-page Google rankings?',
    a: 'No honest specialist should promise overnight guarantees, because search algorithms and ad auctions involve external factors. I focus on agreed deliverables, sound implementation, and measurable indicators where reliable data is available—as demonstrated in my SEO and social growth case studies.',
  },
  {
    q: 'Do I have to purchase every service?',
    a: 'No. You can start with the Free Store Audit, then choose a single focused service or package. Additional services are only recommended when they directly support your business objectives.',
  },
  {
    q: 'Will you need access to my Shopify store?',
    a: 'Some implementations require collaborator access or permissions in relevant platforms. I request only the minimum access needed for the agreed work. Never share passwords or payment credentials unnecessarily.',
  },
  {
    q: 'How much do your services cost?',
    a: 'The initial Store Audit is Free ($0). Implementation packages display a starting price in USD. The final quote depends on scope, catalog size, integrations, and timeline—and is always confirmed with you in writing before work begins.',
  },
  {
    q: 'How do I pay?',
    a: 'This website does not take payments. After we agree on the scope and quote, I share the payment arrangement with you directly, including milestone terms stated in the proposal. We can also work through Fiverr.',
  },
  {
    q: 'How long does a project take?',
    a: 'Free audits are delivered in 48–72 hours. Implementation packages typically run 3–14 days (or 3–6 weeks for a Full Store A–Z build), with exact timelines confirmed in your written proposal.',
  },
  {
    q: 'How do I start?',
    a: 'Claim your Free Store Audit right on this site, send your store URL via WhatsApp or email, or pick a package on the Contact page. Include your store link and what you want to improve, and I will reply with practical next steps.',
  },
];

export const CONTACT_LINKS = {
  whatsapp: 'https://wa.me/message/MLJZCZ3E7WQJL1',
  instagram: 'https://instagram.com/rabi_uyustech',
  fiverr: 'https://www.fiverr.com/rabiuusuf5',
  tiktok: 'https://vm.tiktok.com/ZS9UNLNrSfpdq-0pKYT/',
  linkedin: 'https://www.linkedin.com/in/rabiu-yusuf-45b459408/',
  email: 'rabiuyustech3@gmail.com',
  website: 'https://rabiuyustech.site',
};
