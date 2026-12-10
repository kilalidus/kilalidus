export type PageId = 'home' | 'services' | 'work' | 'about' | 'contact';

export type CaseCategory = 'all' | 'saas' | 'ecommerce' | 'cloud';

export type ContactGoal = 'quote' | 'call';

export interface NavigationContext {
  goal?: ContactGoal;
  prefillScope?: string;
  prefillBudget?: string;
  highlightCaseId?: string;
}

export const BRAND_ASSETS = {
  headerLogo: '/assets/logos/kilalidus-header-light.png',
  darkLogo: '/assets/logos/kilalidus-dark-banner.png',
  heroWorkspace: '/src/assets/images/luxury_kilalidus_hero_studio_1796639293916.jpg',
  brandEmblem: '/assets/logos/kilalidus-emblem-mark.png',
  circleBadge: '/assets/logos/kilalidus-badge-circle.png',
  appIcon: '/assets/logos/kilalidus-app-icon.png',
};

export const PROOF_METRICS = [
  {
    value: '48+',
    label: 'Production apps & platforms shipped',
    tone: 'primary' as const,
  },
  {
    value: '99.98%',
    label: 'Average client production uptime',
    tone: 'default' as const,
  },
  {
    value: '42ms',
    label: 'Median API p95 response latency',
    tone: 'default' as const,
  },
  {
    value: '2 wks',
    label: 'Sprint cadence with live staging builds',
    tone: 'secondary' as const,
  },
];

export const HOME_CAPABILITIES = [
  {
    id: 'full-stack-web',
    title: 'Full-Stack Web Applications',
    stack: 'Next.js • TypeScript • PostgreSQL',
    icon: 'layers',
    description:
      'Custom web portals, internal operations dashboards, and customer-facing products engineered with strict type safety and clean relational schemas.',
  },
  {
    id: 'saas-billing',
    title: 'SaaS Platforms & Billing',
    stack: 'Multi-Tenant • Stripe • RBAC Auth',
    icon: 'dns',
    description:
      'Subscription architectures with tenant isolation, metered usage billing, SSO authentication, and role-based permissions ready for enterprise onboarding.',
  },
  {
    id: 'business-websites',
    title: 'High-Speed Business Websites',
    stack: 'SSR • Headless CMS • 99+ Web Vitals',
    icon: 'speed',
    description:
      'Conversion-focused company sites and headless storefronts tuned for sub-second First Contentful Paint, structured SEO, and effortless content editing.',
  },
  {
    id: 'apis-cloud',
    title: 'APIs & Cloud Infrastructure',
    stack: 'Node / Go • Docker • AWS & CI/CD',
    icon: 'cloud_done',
    description:
      'Resilient REST and GraphQL services, third-party webhook pipelines, automated testing, and zero-downtime containerized deployments.',
  },
];

export interface ProjectMilestone {
  phase: string;
  timeframe: string;
  title: string;
  deliverable: string;
  outcome: string;
}

export interface CaseStudy {
  id: string;
  category: Exclude<CaseCategory, 'all'>;
  title: string;
  shippedPeriod: string;
  durationLabel: string;
  shortSubtitle: string;
  categoryLabel: string;
  scaleBadge: string;
  liveUrl?: string;
  image: string;
  laptopImage?: string;
  phoneImage?: string;
  laptopImageLight?: string;
  phoneImageLight?: string;
  imageAlt: string;
  homeSummary: string;
  fullSummary: string;
  homeMetric: string;
  workMetric: string;
  stack: string[];
  architectureHighlights: string[];
  milestones: ProjectMilestone[];
  recommendedBudget: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kilajo-forex-risk-os',
    category: 'saas',
    title: 'KILAJO — Institutional Forex Journal & Risk OS',
    shippedPeriod: 'Q1 2026',
    durationLabel: '8 Weeks',
    shortSubtitle: 'FinTech Web OS • Live',
    categoryLabel: 'Institutional FinTech SaaS • 8 Weeks',
    scaleBadge: 'Desktop & Mobile Responsive',
    liveUrl: 'https://kilajjo.vercel.app/',
    image: '/assets/projects/kilajo-laptop-dark.jpg',
    laptopImage: '/assets/projects/kilajo-laptop-dark.jpg',
    phoneImage: '/assets/projects/kilajo-phone-dark.jpg',
    laptopImageLight: '/assets/projects/kilajo-laptop-light-full.jpg',
    phoneImageLight: '/assets/projects/kilajo-phone-light-full.jpg',
    imageAlt: 'KILAJO Institutional Forex Journal and Risk OS displayed on laptop and mobile devices',
    homeSummary:
      'Responsive institutional forex trading journal, FTMO prop firm tracker, and risk management workspace built for funded currency desks.',
    fullSummary:
      'Designed and built KILAJO from the ground up as a responsive institutional trading workspace. Unifies Smart Money execution logging, real-time FTMO and live broker drawdown guardrails, a position lot calculator, and interactive P&L calendar analytics across desktop and mobile.',
    homeMetric: 'Live on Vercel',
    workMetric: '4 Unified Desks • Desktop & Mobile Web OS',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vercel'],
    architectureHighlights: [
      'Four unified workspaces connecting Trade Ledger, Risk Desk, Lot Calculator, and P&L Calendar',
      'Real-time prop firm drawdown guardrails, discipline scoring, and session killzone compliance checks',
      'Multi-facet trade filtering by currency pair, session (LDN / NY AM / NY PM), and Smart Money setups',
    ],
    milestones: [
      {
        phase: '01',
        timeframe: 'Wk 01–02',
        title: 'Trading Domain Model & Prop Firm Rules',
        deliverable:
          'Architected state schemas for funded FTMO accounts, live broker balances, R-multiple math, pip calculations, and daily drawdown buffers.',
        outcome: 'Deterministic risk and equity tracking across accounts',
      },
      {
        phase: '02',
        timeframe: 'Wk 03–04',
        title: 'Execution Ledger & Smart Money Filters',
        deliverable:
          'Built searchable trade logs with customizable columns, outcome tabs, currency pair filters, and ICT setup tags (Silver Bullet, FVG, Breaker Block).',
        outcome: 'Instant filtering & sorting across every execution record',
      },
      {
        phase: '03',
        timeframe: 'Wk 05–06',
        title: 'Risk Desk, Lot Calculator & Spatial Canvas',
        deliverable:
          'Engineered live position sizing tools, P&L calendar analytics, discipline scorecards, and an animated 3D market topology hero backdrop.',
        outcome: 'Cohesive institutional desk aesthetic with 60fps interactions',
      },
      {
        phase: '04',
        timeframe: 'Wk 07–08',
        title: 'Responsive Mobile UX & Vercel Edge Launch',
        deliverable:
          'Tuned mobile drawer workflows, touch-friendly metric cards, and zero-CLS typography before deploying to global Vercel Edge.',
        outcome: 'Live production release at kilajjo.vercel.app',
      },
    ],
    recommendedBudget: '$15k – $35k (Full-Stack App)',
  },
  {
    id: 'suku-ethiopia-marketplace',
    category: 'ecommerce',
    title: 'Suku.com (ሱቁ) — Multi-Vendor Marketplace',
    shippedPeriod: 'Q1 2026',
    durationLabel: '12 Weeks',
    shortSubtitle: 'E-Commerce PWA • Live',
    categoryLabel: 'Multi-Vendor E-Commerce PWA • 12 Weeks',
    scaleBadge: 'Bilingual EN / አማርኛ · PWA',
    liveUrl: 'https://suku-com.vercel.app/',
    image: '/assets/projects/suku-laptop-dark.jpg?v=2',
    laptopImage: '/assets/projects/suku-laptop-dark.jpg?v=2',
    phoneImage: '/assets/projects/suku-phone-dark.jpg?v=2',
    laptopImageLight: '/assets/projects/suku-laptop.jpg?v=2',
    phoneImageLight: '/assets/projects/suku-phone.jpg?v=2',
    imageAlt: 'Suku.com Ethiopian multi-vendor marketplace displayed on laptop and mobile devices',
    homeSummary:
      'Installable multi-vendor marketplace PWA for Ethiopia with verified sellers, real-time WebSocket negotiation chat, and Telebirr / CBE payment workflows.',
    fullSummary:
      'Engineered Suku.com (ሱቁ), an installable multi-vendor marketplace PWA serving buyers and merchants across Ethiopia. Unifies bilingual English and Amharic storefronts, verified seller tiers, real-time WebSocket chat negotiation, automated Telebirr and CBE payment flows, and instant PDF receipts.',
    homeMetric: 'Live on Vercel',
    workMetric: 'Installable PWA • Telebirr & CBE Payments',
    stack: ['React', 'TypeScript', 'WebSockets', 'PWA', 'Telebirr / CBE'],
    architectureHighlights: [
      'Installable Progressive Web App with bilingual English & Amharic (አማርኛ) storefront localization',
      'Real-time buyer-seller negotiation chat rooms and live delivery updates via WebSocket channels',
      'Protected escrow and local Ethiopian payment workflows (Telebirr Automated Gateway, CBE, COD) with PDF receipts',
    ],
    milestones: [
      {
        phase: '01',
        timeframe: 'Wk 01–03',
        title: 'Multi-Vendor Catalog & Bilingual Architecture',
        deliverable:
          'Built category taxonomies across Electronics, Fashion, Vehicles, Property, and Services with instant English/Amharic switching and search indexing.',
        outcome: 'Fast discovery across 8+ marketplace verticals',
      },
      {
        phase: '02',
        timeframe: 'Wk 04–06',
        title: 'Verified Sellers, Trust Scoring & Promotions',
        deliverable:
          'Implemented seller storefront dashboards, automated account trust heuristics, verified badges, and featured homepage merchant spotlight slots.',
        outcome: 'Built-in buyer protection and merchant promotion tools',
      },
      {
        phase: '03',
        timeframe: 'Wk 07–09',
        title: 'Telebirr / CBE Payments & Real-Time Chat',
        deliverable:
          'Integrated Telebirr automated C2B checkout, CBE & Cash-on-Delivery escrow flows, live WebSocket buyer-seller chat, and jsPDF order receipts.',
        outcome: 'End-to-end local checkout and negotiation workflow',
      },
      {
        phase: '04',
        timeframe: 'Wk 10–12',
        title: 'PWA Offline Support & Vercel Production Launch',
        deliverable:
          'Added web app manifest, mobile installability, Google Sign-In, QR redirects, and responsive touch optimization across desktop and mobile.',
        outcome: 'Live production release at suku-com.vercel.app',
      },
    ],
    recommendedBudget: '$15k – $35k (Full-Stack App)',
  },
  {
    id: 'filmpora-global-cinema',
    category: 'cloud',
    title: 'Filmpora — Global Cinema, Series & Anime Platform',
    shippedPeriod: 'Q1 2026',
    durationLabel: '10 Weeks',
    shortSubtitle: 'Media & Sync APIs • Live',
    categoryLabel: 'Global Media Platform & Sync APIs • 10 Weeks',
    scaleBadge: '11 Film Industries · Live 6h Sync',
    liveUrl: 'https://filmpora.vercel.app/',
    image: '/assets/projects/filmpora-laptop-dark.jpg',
    laptopImage: '/assets/projects/filmpora-laptop-dark.jpg',
    phoneImage: '/assets/projects/filmpora-phone-dark.jpg',
    imageAlt: 'Filmpora global movie, TV series, and anime discovery platform displayed on laptop and mobile devices',
    homeSummary:
      'Zero-account global cinema, TV series, and anime platform aggregating 11 international film industries with a custom HD trailer player and 6-hour live catalog sync.',
    fullSummary:
      'Architected and launched Filmpora, a high-speed worldwide cinema discovery platform indexing Hollywood, Bollywood, K-Cinema, Japanese anime, European, Nollywood, and public-domain archives. Features an ad-clean custom HD trailer player, season episode guides, instant A–Z filtering, and automated multi-source catalog synchronization every 6 hours.',
    homeMetric: 'Live on Vercel',
    workMetric: '572+ Movies • 150+ Series • 11 Global Industries',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Multi-Source Sync APIs', 'Vercel'],
    architectureHighlights: [
      'Automated 6-hour multi-source ingestion synchronizing 11 global film industries, 7 genres, and public-domain archives',
      'Custom ad-clean HD trailer player paired with season episode guides and direct public-domain streams & torrent downloads',
      'Full SEO & GEO discovery graph with structured JSON-LD, XML sitemaps, and machine-readable llms-full.txt catalog feeds',
    ],
    milestones: [
      {
        phase: '01',
        timeframe: 'Wk 01–02',
        title: 'Multi-Industry Media Schema & Taxonomy',
        deliverable:
          'Modeled unified entities for movies, TV series, season episodes, anime, studios, and 11 regional film industry taxonomies.',
        outcome: 'Consistent discovery across 572+ movies & 150+ series',
      },
      {
        phase: '02',
        timeframe: 'Wk 03–05',
        title: 'Automated 6-Hour Multi-Source Sync Pipeline',
        deliverable:
          'Engineered resilient data aggregation pipelines refreshing trending global releases, official HD trailer embeds, and public-domain archives every 6 hours.',
        outcome: 'Fresh zero-maintenance global catalog with manual sync trigger',
      },
      {
        phase: '03',
        timeframe: 'Wk 06–08',
        title: 'Custom HD Trailer Player & Instant A–Z Search',
        deliverable:
          'Built the dark-cinema theater UI, instant client-side search across studios and titles, genre filters, and responsive mobile browsing.',
        outcome: 'Sub-second browsing with zero login friction',
      },
      {
        phase: '04',
        timeframe: 'Wk 09–10',
        title: 'SEO / GEO Indexing & Vercel Edge Launch',
        deliverable:
          'Shipped complete OpenGraph cards, Schema.org knowledge graphs, PWA web manifest, and llms.txt discovery endpoints on Vercel Edge.',
        outcome: 'Live production release at filmpora.vercel.app',
      },
    ],
    recommendedBudget: '$15k – $35k (Full-Stack App)',
  },
  {
    id: 'veltrix-cloud-billing',
    category: 'saas',
    title: 'Veltrix Cloud Billing',
    shippedPeriod: 'Q4 2025',
    durationLabel: '14 Weeks',
    shortSubtitle: 'FinTech SaaS • 14 weeks',
    categoryLabel: 'FinTech SaaS • 14 Weeks',
    scaleBadge: '1,400+ B2B Accounts',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD2PW9oJ_J5Kaj9-HS-qUlgI-LI0ZqgQfpOUboNOTlwarChh8baQyZWjzrT8mw157w3bua7jCBvNqjHUfd7EIlNTdyTtAagC0EM8nonmJNnxXRKknryRzDqY0ayljCoMkmvzDyFX9lfAqs9pnIHZEcNSx_EvIxUX6LljXNaVhDnM5dTdB__esKyBAldMT_e958sCcib_t-w7p9bEtwWU_sE2BM62Ptrdg01ZXlKC_dfx6vWAZLp_pW-QCPUpJyiWw',
    imageAlt: 'Veltrix Cloud Billing dashboard interface',
    homeSummary:
      'Re-architected multi-tenant invoicing and real-time ledger reconciliation for 1,400+ B2B accounts.',
    fullSummary:
      'Replaced a brittle monolithic billing engine with an event-driven Next.js and Node.js platform backed by PostgreSQL and Stripe metered billing. Cut p95 API latency by 62% and eliminated month-end invoice reconciliation delays.',
    homeMetric: '-62% API latency',
    workMetric: '-62% API latency • $4.2M ARR processed',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe API'],
    architectureHighlights: [
      'Idempotent webhook ingestion queue preventing duplicate invoice state transitions',
      'Row-level PostgreSQL tenant isolation with automated audit trail logging',
      'Sub-50ms ledger aggregation materialized views for finance dashboards',
    ],
    milestones: [
      {
        phase: '01',
        timeframe: 'Wk 01–03',
        title: 'Multi-Tenant Ledger & Domain Modeling',
        deliverable:
          'Audited legacy invoicing tables, designed row-level PostgreSQL tenant boundaries, and authored double-entry ledger migration scripts.',
        outcome: 'Zero schema ambiguity across 1,400+ B2B accounts',
      },
      {
        phase: '02',
        timeframe: 'Wk 04–08',
        title: 'Event-Driven Billing & Stripe Sync Engine',
        deliverable:
          'Built idempotent Node.js webhook consumers, metered usage rollups, and automated invoice state reconciliation pipelines.',
        outcome: '100% deterministic webhook replay safety',
      },
      {
        phase: '03',
        timeframe: 'Wk 09–12',
        title: 'Finance Portal & Materialized Views',
        deliverable:
          'Shipped the Next.js TypeScript billing dashboard with real-time ARR breakdowns, RBAC approvals, and indexed ledger views.',
        outcome: 'Sub-50ms dashboard queries (-62% p95 latency)',
      },
      {
        phase: '04',
        timeframe: 'Wk 13–14',
        title: 'Shadow Ledger Verification & Cutover',
        deliverable:
          'Ran dual-write reconciliation against production traffic for 10 days before executing a zero-downtime billing cutover.',
        outcome: '$4.2M ARR processed with zero invoice discrepancies',
      },
    ],
    recommendedBudget: '$35k+ (SaaS / Enterprise)',
  },
  {
    id: 'nordic-supply-commerce',
    category: 'ecommerce',
    title: 'Nordic Supply Commerce',
    shippedPeriod: 'Q2 2025',
    durationLabel: '10 Weeks',
    shortSubtitle: 'Headless E-Commerce • 10 weeks',
    categoryLabel: 'Headless E-Commerce • 10 Weeks',
    scaleBadge: '99 Lighthouse Score',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHOG9I7peJb85u8AVEpYA09WvGUMHCfuccUexW6r50ghr_x0T4sVXP2ViHMy3GryyAOaN1bBC-VMKlgoWiESP8DZhdgvAFmAv_pDNm9KL5_Z98p4N9yQYcmofYlPfaJ4oDSgZBe_PW2V1tSV4PrPg4ZeyKhXDRZWbo_mxu6hSyiQTXanqYQQLp8KX_REOXb478FXsri8McglPPPAaIxOCaygT_X3xZM5xNdWiVDCJSKJ9Q3M6s-EtA9gGDyvOhpg',
    imageAlt: 'Nordic Supply headless commerce storefront',
    homeSummary:
      'Custom Next.js storefront with edge-cached inventory sync and one-page checkout integration.',
    fullSummary:
      'Engineered a custom server-rendered storefront with real-time warehouse inventory sync, multi-currency pricing, and a streamlined mobile checkout that lifted conversion by 34%.',
    homeMetric: '+34% conversion',
    workMetric: '+34% checkout conversion • 0.6s LCP',
    stack: ['React', 'GraphQL', 'Redis', 'Edge CDN'],
    architectureHighlights: [
      'Stale-while-revalidate edge caching with instant webhook cache invalidation on SKU updates',
      'Multi-currency VAT calculation and localized checkout payment flows',
      'Real-time ERP stock reservation preventing overselling during peak drops',
    ],
    milestones: [
      {
        phase: '01',
        timeframe: 'Wk 01–02',
        title: 'Storefront Architecture & GraphQL Contracts',
        deliverable:
          'Mapped ERP inventory feeds, catalog taxonomy, and edge-caching keys for 18,000+ regional SKUs.',
        outcome: 'Unified catalog API contract across 6 EU currencies',
      },
      {
        phase: '02',
        timeframe: 'Wk 03–06',
        title: 'SSR Catalog & Redis Inventory Sync',
        deliverable:
          'Implemented server-rendered product discovery, instant facet filtering, and Redis stock reservation locks.',
        outcome: '0.6s Largest Contentful Paint at the edge',
      },
      {
        phase: '03',
        timeframe: 'Wk 07–08',
        title: 'One-Page Localized Checkout Flow',
        deliverable:
          'Built streamlined address autocomplete, real-time VAT calculation, and regional payment wallet integrations.',
        outcome: '+34% mobile & desktop checkout conversion',
      },
      {
        phase: '04',
        timeframe: 'Wk 09–10',
        title: 'Load Testing & Phased Edge Launch',
        deliverable:
          'Stress-tested peak flash-sale concurrency and migrated regional traffic cleanly via CDN routing rules.',
        outcome: '99 Lighthouse performance score in production',
      },
    ],
    recommendedBudget: '$15k – $35k (Full-Stack App)',
  },
  {
    id: 'aether-cloud-telemetry',
    category: 'cloud',
    title: 'Aether Cloud Telemetry',
    shippedPeriod: 'Q4 2024',
    durationLabel: '12 Weeks',
    shortSubtitle: 'Developer Tools • 12 weeks',
    categoryLabel: 'APIs & Cloud Infrastructure • 12 Weeks',
    scaleBadge: '80M Events / Day',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAEexMZs-VhzmXQ1LEZ3sXvSSA2Jh2XZ2bXxBngrYFA_8qud5EZHL2nhPzHd5rBn6LqCdlxnjFHXMqvqOweSGXmaAltHArWhpZ9eHgC3G_1H4E_UKtI_UIom5KaAw3GZo2Qh8WvvsGc48K_Sq6laCMUL04KfjutGSbT6FrGYbFq10ydwNogRmApyiHIQ7TwI5AjYDM_GAMnUdIaYJsLRC1gyjpuB8P-n6KNSPD5mL5hcxir61OIYfCdgECrMDY',
    imageAlt: 'Aether Telemetry cloud observability platform',
    homeSummary:
      'Built high-throughput log ingestion APIs and an interactive trace explorer handling 80M events/day.',
    fullSummary:
      'Designed high-throughput Go ingestion microservices and a responsive web trace explorer deployed on containerized AWS infrastructure with automated canary rollouts.',
    homeMetric: '99.99% uptime',
    workMetric: '99.99% uptime • 38% lower cloud spend',
    stack: ['Go', 'Docker', 'AWS ECS', 'ClickHouse'],
    architectureHighlights: [
      'Zero-allocation Go ingestion workers batching compressed spans into ClickHouse',
      'Interactive virtualized trace waterfall capable of inspecting 10,000+ spans smoothly',
      'Automated blue/green ECS deployments with synthetic canary health verification',
    ],
    milestones: [
      {
        phase: '01',
        timeframe: 'Wk 01–03',
        title: 'Ingestion Benchmarking & ClickHouse Schema',
        deliverable:
          'Profiled span payloads, designed partitioned ClickHouse storage tables, and established compression budgets.',
        outcome: '38% reduction in projected cloud compute & storage cost',
      },
      {
        phase: '02',
        timeframe: 'Wk 04–07',
        title: 'High-Throughput Go Collector Services',
        deliverable:
          'Engineered zero-allocation Go ingestion workers with adaptive backpressure and batched columnar writes.',
        outcome: 'Sustained 80M+ daily telemetry events with sub-15ms p99',
      },
      {
        phase: '03',
        timeframe: 'Wk 08–10',
        title: 'Virtualized Trace Waterfall Explorer',
        deliverable:
          'Built a responsive web trace inspector supporting instant span search, latency heatmaps, and deep links.',
        outcome: 'Smooth 60fps inspection across 10,000+ nested spans',
      },
      {
        phase: '04',
        timeframe: 'Wk 11–12',
        title: 'Containerized ECS Canary Rollouts',
        deliverable:
          'Automated Docker builds, Terraform ECS tasks, synthetic health probes, and instant rollback guardrails.',
        outcome: '99.99% sustained multi-AZ availability',
      },
    ],
    recommendedBudget: '$35k+ (SaaS / Enterprise)',
  },
];

export interface ServicePillar {
  id: string;
  title: string;
  stack: string;
  icon: string;
  description: string;
  bullets: string[];
  timeline: string;
  recommendedBudget: string;
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'full-stack-apps',
    title: 'Full-Stack Web Applications',
    stack: 'Next.js • React • TypeScript • PostgreSQL',
    icon: 'layers',
    description:
      'End-to-end web software tailored to your operational workflows, customer portals, and real-time data dashboards.',
    bullets: [
      'Relational database modeling & zero-downtime migrations',
      'Accessible, responsive UI across desktop and mobile',
      'Automated end-to-end Playwright & unit test suites',
    ],
    timeline: 'Typical timeline: 6–14 wks',
    recommendedBudget: '$15k – $35k (Full-Stack App)',
  },
  {
    id: 'saas-platforms',
    title: 'SaaS Platforms & Subscriptions',
    stack: 'Multi-Tenant • Stripe • OAuth / SSO',
    icon: 'dns',
    description:
      'Scalable multi-tenant software products with secure tenant isolation, billing automation, and team permissioning.',
    bullets: [
      'Subscription tiers, metered billing & webhook sync',
      'Role-based access control (RBAC) & audit logs',
      'Admin analytics & customer onboarding flows',
    ],
    timeline: 'Typical timeline: 8–16 wks',
    recommendedBudget: '$35k+ (SaaS / Enterprise)',
  },
  {
    id: 'business-commerce',
    title: 'Custom Business & Commerce Sites',
    stack: 'SSR • Headless CMS • Edge CDN',
    icon: 'storefront',
    description:
      'Fast, search-optimized company websites and headless e-commerce storefronts engineered to convert traffic into pipeline.',
    bullets: [
      '99+ Core Web Vitals & technical SEO schema',
      'Headless CMS publishing for marketing teams',
      'CRM, analytics & payment gateway integrations',
    ],
    timeline: 'Typical timeline: 3–8 wks',
    recommendedBudget: '$5k – $15k (Website / MVP)',
  },
  {
    id: 'apis-devops',
    title: 'APIs, Integrations & Cloud DevOps',
    stack: 'REST / GraphQL • Docker • AWS / GCP',
    icon: 'cloud_done',
    description:
      'High-throughput backend services, legacy API migrations, and automated CI/CD pipelines with full observability.',
    bullets: [
      'OpenAPI documentation, rate limiting & caching',
      'Containerized deployments & infrastructure-as-code',
      'Real-time alerting, structured logs & SLA monitoring',
    ],
    timeline: 'Typical timeline: 4–10 wks',
    recommendedBudget: '$15k – $35k (Full-Stack App)',
  },
];

export const DELIVERY_STEPS = [
  {
    icon: 'architecture',
    title: 'Discovery & Spec',
    description: 'Define data models, API contracts, UI wireframes, and a fixed milestone roadmap.',
  },
  {
    icon: 'code',
    title: 'Iterative Sprints',
    description: 'Two-week engineering sprints with live staging URLs and direct Slack/GitHub visibility.',
  },
  {
    icon: 'fact_check',
    title: 'QA & Hardening',
    description: 'Automated test coverage, security audits, and load benchmarking before go-live.',
  },
  {
    icon: 'rocket_launch',
    title: 'Launch & Support',
    description: 'Zero-downtime production cutover, full documentation, and optional ongoing retainers.',
  },
];

export const PRODUCTION_STACK = [
  {
    title: 'Frontend & UI',
    technologies: 'React, Next.js, TypeScript, Tailwind CSS, Vue, Astro',
  },
  {
    title: 'Backend & APIs',
    technologies: 'Node.js, Python, Go, REST, GraphQL, WebSockets',
  },
  {
    title: 'Data & Cloud',
    technologies: 'PostgreSQL, Redis, Docker, AWS, GCP, GitHub Actions',
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    icon: 'schema',
    title: 'Architecture First',
    description:
      'We model data boundaries, API contracts, and auth flows before writing feature code—preventing costly rewrites at scale.',
  },
  {
    icon: 'bolt',
    title: 'Performance by Default',
    description:
      'Indexed queries, lean JavaScript bundles, and edge caching are built into every sprint—not bolted on after launch.',
  },
  {
    icon: 'visibility',
    title: 'Radical Transparency',
    description:
      'You own the repository from commit one. Weekly staging demos and clear documentation ensure zero lock-in.',
  },
];

export const BUDGET_OPTIONS = [
  '$5k – $15k (Website / MVP)',
  '$15k – $35k (Full-Stack App)',
  '$35k+ (SaaS / Enterprise)',
  'Ongoing Monthly Retainer',
];

export const NAV_ITEMS: { id: PageId; label: string; path: string }[] = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'services', label: 'Services', path: '/services' },
  { id: 'work', label: 'Work', path: '/work' },
  { id: 'about', label: 'About', path: '/about' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export interface EngineeringFaq {
  question: string;
  answer: string;
}

export const ENGINEERING_FAQS: EngineeringFaq[] = [
  {
    question: 'What types of software and web applications does Kilalidus build?',
    answer:
      'Kilalidus engineers custom full-stack web applications, multi-tenant SaaS platforms with Stripe or local payment integrations, high-speed headless e-commerce PWAs, and scalable cloud APIs using React, Next.js, TypeScript, Node.js, Go, and PostgreSQL.',
  },
  {
    question: 'How long does a typical web application or SaaS build take?',
    answer:
      'Marketing sites and focused MVPs typically ship in 3 to 8 weeks. Full-stack web applications take 6 to 14 weeks, and multi-tenant SaaS or enterprise platforms take 8 to 16 weeks, delivered in transparent two-week sprints with live staging demos.',
  },
  {
    question: 'Do clients own 100% of the source code and intellectual property?',
    answer:
      'Yes. Clients retain 100% repository, architecture, and intellectual property ownership from commit one, with clean documentation, automated tests, and zero vendor lock-in. Mutual NDAs are available on request.',
  },
  {
    question: 'What are Kilalidus engagement models and typical project budgets?',
    answer:
      'Kilalidus offers fixed-scope milestone engagements ($5k–$15k for websites and MVPs, $15k–$35k for full-stack apps, $35k+ for SaaS and enterprise systems) as well as ongoing monthly engineering retainers for growing product teams.',
  },
  {
    question: 'Where is Kilalidus based, and do you work with international clients?',
    answer:
      'Kilalidus operates with global remote delivery, partnering directly with founders and product teams across Ethiopia, Europe, North America, and worldwide with overlapping working hours and under-24-hour response times.',
  },
];

export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  keywords: string;
}

export const PAGE_SEO: Record<PageId, PageSeoMeta> = {
  home: {
    title: 'Kilalidus — Software & Full-Stack Web Development',
    description:
      'Partner with Kilalidus for custom full-stack web apps, SaaS platforms, e-commerce PWAs, and cloud APIs. Direct senior engineering and 2-week sprints.',
    path: '/',
    keywords:
      'Kilalidus, full-stack web developer, custom software engineering, SaaS development, React TypeScript studio, KILAJO, Suku.com, Filmpora, cloud APIs',
  },
  services: {
    title: 'Engineering Services — Kilalidus Full-Stack Studio',
    description:
      'Explore Kilalidus engineering services: Next.js & React web apps, multi-tenant SaaS billing, headless e-commerce PWAs, and Go/Node cloud DevOps.',
    path: '/services',
    keywords:
      'full-stack engineering services, SaaS platform architecture, Next.js PostgreSQL development, headless e-commerce PWA, cloud DevOps studio',
  },
  work: {
    title: 'Work & Case Studies — Kilalidus Shipped Systems',
    description:
      'Inspect live products and case studies built by Kilalidus, including KILAJO Forex Risk OS, Suku.com Marketplace, and Filmpora Global Cinema.',
    path: '/work',
    keywords:
      'software engineering portfolio, KILAJO forex journal, Suku.com marketplace, Filmpora global movies, FinTech SaaS case studies, full-stack web development work',
  },
  about: {
    title: 'About Kilalidus — Senior Full-Stack Engineering',
    description:
      'Meet Kilalidus: direct principal full-stack engineering with 6+ years of production delivery, 100% code ownership, and zero agency layers.',
    path: '/about',
    keywords:
      'about Kilalidus, senior full-stack software studio, principal web engineer, direct engineering partnership, code ownership',
  },
  contact: {
    title: 'Contact & Project Quote — Kilalidus Engineering',
    description:
      'Request a clear software project quote or book a 30-minute engineering discovery call with Kilalidus. Direct senior replies within 1 business day.',
    path: '/contact',
    keywords:
      'hire full-stack developer, software project quote, book engineering discovery call, Kilalidus contact, SaaS development estimate',
  },
};
