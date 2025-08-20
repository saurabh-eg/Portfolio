// Site-wide structured content for production

export const company = {
  name: 'Modern Tech Agency',
  tagline: 'Unlock Your Digital Potential. We Build It. We Grow It.',
  description:
    'From cutting-edge web development and immersive digital marketing to robust SEO and seamless WordPress solutions, we empower businesses to thrive online.',
}

export const clients = [
  { name: 'Stripe', logo: 'https://logo.clearbit.com/stripe.com' },
  { name: 'Slack', logo: 'https://logo.clearbit.com/slack.com' },
  { name: 'GitHub', logo: 'https://logo.clearbit.com/github.com' },
  { name: 'Vercel', logo: 'https://logo.clearbit.com/vercel.com' },
  { name: 'Netlify', logo: 'https://logo.clearbit.com/netlify.com' },
  { name: 'Shopify', logo: 'https://logo.clearbit.com/shopify.com' },
]

export const serviceCategories = [
  {
    id: 'web-app-dev',
    title: 'Web & App Development',
    summary:
      'Custom websites, headless CMS, and performant web apps built for scale.',
    subServices: [
      {
        title: 'Custom Websites & Web Apps',
        description:
          'Next-gen web experiences using React, Vite, and modern APIs.',
        benefits: ['Fast and accessible', 'SEO-ready', 'Maintainable codebase'],
      },
      {
        title: 'Headless CMS & Commerce',
        description: 'Flexible content and storefronts with modern frameworks.',
        benefits: ['Omnichannel', 'Editor-friendly', 'Future-proof'],
      },
      {
        title: 'Performance Engineering',
        description: 'Core Web Vitals optimization and scalability practices.',
        benefits: ['Faster LCP/TTI', 'Higher conversions', 'Lower infra cost'],
      },
      {
        title: 'WordPress Engineering',
        description: 'Robust themes, blocks, and secure hosting pipelines.',
        benefits: ['Clean architecture', 'Secure', 'Editor-friendly'],
      },
    ],
  },
  {
    id: 'design-branding',
    title: 'Design & Branding',
    summary: 'Modern, consistent, and conversion-focused product design. ',
    subServices: [
      {
        title: 'UI/UX Design',
        description: 'Flows, wireframes, and pixel-perfect UI kits.',
        benefits: ['Higher task success', 'Lower churn', 'Happier users'],
      },
      {
        title: 'Design Systems',
        description: 'Reusable components and tokens across platforms.',
        benefits: ['Consistency', 'Speed', 'Quality'],
      },
      {
        title: 'Brand Identity',
        description: 'Logos, color, typography, and voice guidelines.',
        benefits: ['Recognition', 'Trust', 'Differentiation'],
      },
      {
        title: 'Creative Production',
        description: 'Illustrations, motion, and marketing visuals.',
        benefits: ['On-brand', 'Engaging', 'Memorable'],
      },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    summary: 'Full-funnel acquisition programs: SEO, content, paid, email.',
    subServices: [
      {
        title: 'SEO & Technical SEO',
        description: 'On-page, schema, sitemaps, and performance for rankings.',
        benefits: ['Qualified traffic', 'Better crawl', 'Sustained growth'],
      },
      {
        title: 'Content & Social',
        description: 'Editorial calendars, distribution, and analytics.',
        benefits: ['Thought leadership', 'Engagement', 'Brand loyalty'],
      },
      {
        title: 'Paid Acquisition',
        description: 'Google, LinkedIn, and Meta ads with creative testing.',
        benefits: ['Predictable pipeline', 'CPC efficiency', 'Scale'],
      },
      {
        title: 'Email & Lifecycle',
        description: 'Automations for activation, retention, and expansion.',
        benefits: ['Higher LTV', 'Reduced churn', 'Upsell'],
      },
    ],
  },
  {
    id: 'tech-support',
    title: 'Technology & Support',
    summary: 'Maintenance, cloud ops, and observability you can rely on.',
    subServices: [
      {
        title: 'Maintenance & SLA',
        description: 'Proactive updates, security patches, and support.',
        benefits: ['Reduced downtime', 'Secure', 'Predictable cost'],
      },
      {
        title: 'Cloud & DevOps',
        description: 'CI/CD, containers, and infrastructure as code.',
        benefits: ['Reliability', 'Scalability', 'Velocity'],
      },
      {
        title: 'Analytics & Observability',
        description: 'Dashboards, alerts, and tracing for insights.',
        benefits: ['Faster RCA', 'Better decisions', 'Uptime'],
      },
      {
        title: 'Compliance & Security',
        description: 'Best practices and guardrails for peace of mind.',
        benefits: ['Protected data', 'Policy-ready', 'Audit trails'],
      },
    ],
  },
  {
    id: 'emerging-tech',
    title: 'Emerging Tech',
    summary: 'AI assistants, automation, and LLM integrations.',
    subServices: [
      {
        title: 'AI Assistants',
        description: 'Custom assistants for support, sales, and ops.',
        benefits: ['Deflect tickets', 'Faster responses', 'Scale'],
      },
      {
        title: 'Automation & RPA',
        description: 'Reduce manual work with robust automation.',
        benefits: ['Lower cost', 'Fewer errors', 'Speed'],
      },
      {
        title: 'LLM Integrations',
        description: 'Embed intelligence into your product experiences.',
        benefits: ['Delight users', 'New features', 'Edge'],
      },
      {
        title: 'Prototyping',
        description: 'Validate concepts quickly with real user feedback.',
        benefits: ['De-risk roadmap', 'Learn fast', 'Focus'],
      },
    ],
  },
  {
    id: 'business-solutions',
    title: 'Business Solutions',
    summary: 'Integrations, CRMs, workflows, and analytics.',
    subServices: [
      {
        title: 'Systems Integrations',
        description: 'Connect apps and data for seamless operations.',
        benefits: ['Single source of truth', 'Automation', 'Fewer errors'],
      },
      {
        title: 'CRM & RevOps',
        description: 'Pipelines, scoring, and reporting that drive revenue.',
        benefits: ['Forecasting', 'Productivity', 'Alignment'],
      },
      {
        title: 'Data & BI',
        description: 'Dashboards and models to power decisions.',
        benefits: ['Clarity', 'KPIs that matter', 'Insights'],
      },
      {
        title: 'Custom Tooling',
        description: 'Internal portals and apps to accelerate teams.',
        benefits: ['Speed', 'Quality', 'Focus'],
      },
    ],
  },
]

export const testimonials = [
  {
    name: 'Alex Chen',
    role: 'VP Growth, NuWave',
    quote:
      'They rebuilt our site and launched SEO + paid in six weeks. Pipeline up 73% QoQ.',
  },
  {
    name: 'Priya Rao',
    role: 'Head of Product, Northwind',
    quote: 'Flawless delivery. Performance scores hit 98+ and onboarding time halved.',
  },
  {
    name: 'Martin Schultz',
    role: 'CEO, Helios Labs',
    quote: 'Clear strategy, great design, and meticulous engineering. Highly recommend.',
  },
  {
    name: 'Janelle Wright',
    role: 'Marketing Director, Acme Co.',
    quote: 'Our launch campaign exceeded targets by 2.4x with their targeting and creative.',
  },
]

export const projects = [
  {
    slug: 'aurora-commerce',
    title: 'Aurora Commerce',
    category: 'web-app-dev',
    client: 'Aurora',
    services: ['Web App', 'Headless CMS', 'Performance'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Legacy stack and slow storefront impacting conversion.',
    solution:
      'Replatformed to a modern headless setup with optimized product pages and caching.',
    outcome: '+42% conversion, -37% TTFB, and faster editorial workflow.',
  },
  {
    slug: 'zenfin-analytics',
    title: 'Zenfin Analytics',
    category: 'business-solutions',
    client: 'Zenfin',
    services: ['Data & BI', 'Integrations'],
    image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Disparate data sources and manual reporting.',
    solution: 'Unified warehouse with modeled metrics and self-serve dashboards.',
    outcome: 'Single source of truth; weekly reporting time reduced by 85%.',
  },
  {
    slug: 'helios-brand',
    title: 'Helios Brand System',
    category: 'design-branding',
    client: 'Helios Labs',
    services: ['Design System', 'Brand'],
    image: 'https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Inconsistent visuals across products and marketing.',
    solution: 'Design tokens and component library shared across apps.',
    outcome: 'Design velocity improved; cohesive brand across all surfaces.',
  },
  {
    slug: 'northwind-headless-store',
    title: 'Northwind Headless Storefront',
    category: 'web-app-dev',
    client: 'Northwind',
    services: ['Headless Commerce', 'Edge Caching', 'Accessibility'],
    image: 'https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Monolithic storefront couldn’t scale Black Friday traffic.',
    solution: 'Headless migration with server-side rendering, image/CDN optimization, and route-level caching.',
    outcome: '+71% revenue on peak week, 99.99% uptime, INP consistently <150ms.',
  },
  {
    slug: 'globex-partner-portal',
    title: 'Globex Partner Portal',
    category: 'business-solutions',
    client: 'Globex',
    services: ['Integrations', 'Role-based Access', 'Dashboards'],
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Partners lacked self-serve onboarding and reporting.',
    solution: 'Built a secure portal with SSO, CRM sync, and near‑real‑time analytics.',
    outcome: 'Onboarding time cut from 10 days to 2; support tickets down 58%.',
  },
  {
    slug: 'acme-growth-engine',
    title: 'Acme Growth Engine',
    category: 'digital-marketing',
    client: 'Acme Co.',
    services: ['SEO', 'Content Ops', 'Paid Media'],
    image: 'https://images.unsplash.com/photo-1494173853739-c21f58b16055?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Flat pipeline and low intent traffic.',
    solution: 'Built content clusters, technical SEO fixes, and creative testing for paid.',
    outcome: '+124% qualified demos, 32% CAC reduction in 90 days.',
  },
  {
    slug: 'nuwave-mobile-pwa',
    title: 'NuWave Mobile PWA',
    category: 'web-app-dev',
    client: 'NuWave',
    services: ['PWA', 'Offline Mode', 'Push Messaging'],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Field reps had unreliable connectivity with the native app.',
    solution: 'Shipped a PWA with offline-first caching, background sync, and compact UI.',
    outcome: 'Task completion +38%, app size -85MB compared to native build.',
  },
  {
    slug: 'veridian-design-system',
    title: 'Veridian Design System',
    category: 'design-branding',
    client: 'Veridian Bank',
    services: ['Design System', 'Figma Tokens', 'Accessibility'],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Fragmented UI and slow delivery across squads.',
    solution: 'Unified tokens, cross-platform components, and governance model.',
    outcome: 'Release velocity +45% and accessibility defects down 60%.',
  },
  {
    slug: 'moonshot-ai-assistant',
    title: 'Moonshot AI Assistant',
    category: 'emerging-tech',
    client: 'Moonshot Labs',
    services: ['AI Assistant', 'RAG', 'Observability'],
    image: 'https://images.unsplash.com/photo-1682687221213-56e8b3ed6b9b?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Support queues overwhelmed by repeat questions.',
    solution: 'Deployed RAG-based assistant with tools and guardrails, instrumented for feedback loops.',
    outcome: 'Ticket deflection ~42%, CSAT unchanged at 4.7/5 with faster responses.',
  },
  {
    slug: 'everwell-health-portal',
    title: 'Everwell Patient Portal',
    category: 'tech-support',
    client: 'Everwell Health',
    services: ['Security', 'SLA', 'Cloud'],
    image: 'https://images.unsplash.com/photo-1586773860410-3f96c8a8c6b9?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Unpredictable outages and compliance gaps.',
    solution: 'Hardened infra, automated backups, and audit-friendly logging.',
    outcome: '99.98% uptime and successful SOC 2 Type I audit.',
  },
  {
    slug: 'atlas-lms',
    title: 'Atlas LMS Modernization',
    category: 'web-app-dev',
    client: 'Atlas Education',
    services: ['Migration', 'API Design', 'Perf'],
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Legacy LMS with poor performance and no APIs.',
    solution: 'Modularized services, added GraphQL gateway, and optimized rendering.',
    outcome: 'Avg. page load from 5.6s → 1.2s; new integrations shipped in weeks.',
  },
  {
    slug: 'riverride-marketplace',
    title: 'RiverRide B2B Marketplace',
    category: 'business-solutions',
    client: 'RiverRide Logistics',
    services: ['Marketplace', 'Payments', 'Search'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Manual broker matching and poor quote accuracy.',
    solution: 'Built marketplace with availability search, pricing engine, and payouts.',
    outcome: 'Quote-to-book +29% and DSO down 9 days.',
  },
  {
    slug: 'wander-microbooking',
    title: 'Wander Micro‑Booking Microsites',
    category: 'digital-marketing',
    client: 'Wander Travel',
    services: ['Landing Systems', 'Experimentation', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Low landing page conversion for seasonal offers.',
    solution: 'Template system with rapid A/B tests and server-rendered pages.',
    outcome: '+64% conversion during spring campaign; +18% YoY organic sessions.',
  },
  {
    slug: 'greenbite-brand-refresh',
    title: 'GreenBite Brand Refresh',
    category: 'design-branding',
    client: 'GreenBite',
    services: ['Brand Identity', 'Guidelines', 'Packaging'],
    image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?q=80&w=1600&auto=format&fit=crop',
    challenge: 'Outdated visuals and inconsistent packaging.',
    solution: 'New logo, color, and type with sustainable packaging system.',
    outcome: 'Retail placement +3 chains; brand recall up 28% in surveys.',
  },
]

export const team = [
  { name: 'Avery Morgan', role: 'CEO', photo: 'https://placehold.co/200x200?text=Photo' },
  { name: 'Jordan Patel', role: 'CTO', photo: 'https://placehold.co/200x200?text=Photo' },
  { name: 'Casey Lin', role: 'Lead Designer', photo: 'https://placehold.co/200x200?text=Photo' },
  { name: 'Riley Kim', role: 'Lead Developer', photo: 'https://placehold.co/200x200?text=Photo' },
  { name: 'Harper Diaz', role: 'Marketing Lead', photo: 'https://placehold.co/200x200?text=Photo' },
  { name: 'Noah Brooks', role: 'SEO Specialist', photo: 'https://placehold.co/200x200?text=Photo' },
]

export const blogPosts = [
  {
    slug: 'ship-faster-with-vite-react',
    title: 'Ship Faster with Vite + React',
    date: '2025-08-01',
    excerpt: 'Use modern tooling and performance budgets to deliver more, sooner.',
    content: [
      'Vite shortens feedback loops by orders of magnitude compared to legacy bundlers.',
      'Pair it with a component-driven architecture and strict performance budgets.',
    ],
    categories: ['Development', 'Performance', 'Tooling'],
  },
  {
    slug: 'seo-foundations-for-product-teams',
    title: 'SEO Foundations for Product Teams',
    date: '2025-07-12',
    excerpt: 'A pragmatic checklist to make SEO everyone’s job.',
    content: [
      'Great SEO starts with accessible, fast, and meaningful content.',
      'Align product roadmaps with search intent to win sustainably.',
    ],
    categories: ['SEO', 'Content'],
  },
  {
    slug: 'design-systems-that-scale',
    title: 'Design Systems that Scale: Tokens, Kits, and Governance',
    date: '2025-06-18',
    excerpt: 'How to ship faster with shared tokens, UI kits, and a healthy contribution model.',
    content: [
      'A well-governed design system is a force multiplier for velocity and quality.',
      'Start with tokens (color, spacing, typography) and establish a stable naming scheme.',
      'Publish UI kits and component libraries with clear usage guidance and examples.',
      'Create a contribution model and release cadence to keep the system evolving without chaos.',
    ],
    categories: ['Design', 'Systems'],
  },
  {
    slug: 'optimizing-core-web-vitals-in-2025',
    title: 'Optimizing Core Web Vitals in 2025',
    date: '2025-05-30',
    excerpt: 'Pragmatic techniques to push LCP, INP, and CLS into the green.',
    content: [
      'Measure what matters with field data and synthetic checks for regressions.',
      'Speed up LCP with preloading, optimized media, and server hints (103 early hints, preload).',
      'Cut INP by deferring non-critical work and prioritizing user-blocking handlers.',
      'Stabilize layouts with aspect-ratio and careful font loading strategies.',
    ],
    categories: ['Performance', 'SEO'],
  },
  {
    slug: 'content-ops-for-high-velocity-teams',
    title: 'Content Ops for High-Velocity Teams',
    date: '2025-05-05',
    excerpt: 'Build a repeatable editorial engine with briefs, checklists, and analytics loops.',
    content: [
      'Great content starts with a brief: audience, intent, outline, and success metric.',
      'Use a workflow that includes SEO checks, accessibility, and performance budgets.',
      'Close the loop with analytics: update and republish winners on a cadence.',
    ],
    categories: ['Content', 'Process'],
  },
  {
    slug: 'migrating-to-headless-wordpress',
    title: 'Migrating to Headless WordPress without the Pain',
    date: '2025-04-14',
    excerpt: 'When, why, and how to go headless with WP to unlock performance and flexibility.',
    content: [
      'Headless WP separates content from presentation, enabling modern frontends.',
      'Use WPGraphQL or REST with a caching layer; avoid over-fetching with fragments.',
      'Plan redirects, image handling, and editor workflows ahead of the cutover.',
    ],
    categories: ['WordPress', 'Headless', 'Development'],
  },
  {
    slug: 'building-ai-assistants-for-support',
    title: 'Building AI Assistants for Support Teams',
    date: '2025-03-22',
    excerpt: 'Scope, safety, and quality loops to ship helpful assistants that deflect tickets.',
    content: [
      'Start small with a high-signal use case and tight guardrails.',
      'Ground responses in your docs with retrieval and robust evaluation sets.',
      'Add human-in-the-loop for feedback, and measure deflection and CSAT.',
    ],
    categories: ['AI', 'Automation'],
  },
  {
    slug: 'effective-b2b-paid-media',
    title: 'Effective B2B Paid Media: Creative, Targeting, and Iteration',
    date: '2025-03-02',
    excerpt: 'A practical framework for campaigns that actually generate pipeline.',
    content: [
      'Start with a crisp offer and an ICP-informed message hierarchy.',
      'Test creative variations in waves and retire underperformers quickly.',
      'Instrument end-to-end to optimize for qualified pipeline, not just CTR.',
    ],
    categories: ['Marketing', 'Paid'],
  },
  {
    slug: 'analytics-that-drive-decisions',
    title: 'Analytics that Drive Decisions (Not Dashboards that Collect Dust)',
    date: '2025-02-10',
    excerpt: 'From vanity metrics to actionable KPIs and reliable reporting.',
    content: [
      'Align metrics to real business outcomes and owners.',
      'Model your data for clarity; avoid brittle queries in dashboards.',
      'Set up alerts and reviews so insights actually change behavior.',
    ],
    categories: ['Data', 'Analytics'],
  },
  {
    slug: 'shipping-secure-and-compliant',
    title: 'Shipping Secure and Compliant by Default',
    date: '2025-01-21',
    excerpt: 'Practical guardrails for privacy, security, and compliance in product teams.',
    content: [
      'Bake security into the SDLC: threat modeling, code scanning, and reviews.',
      'Map data flows and apply least-privilege access with audit trails.',
      'Document policies and automate evidence collection for audits.',
    ],
    categories: ['Security', 'Compliance'],
  },
]

