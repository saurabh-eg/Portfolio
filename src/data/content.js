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
    summary: 'Enterprise-grade web solutions that drive measurable business results.',
    description: 'We craft high-performance web applications using cutting-edge technologies like React, Next.js, and modern headless architectures. Our solutions are built for scale, security, and exceptional user experiences.',
    pricing: 'Starting from $8,000',
    deliveryTime: '6-16 weeks',
    clientResults: '40% faster load times, 65% increase in conversions',
    subServices: [
      {
        title: 'Custom Websites & Web Apps',
        description: 'Full-stack web applications with React, TypeScript, and modern APIs. Built for performance and scalability.',
        benefits: ['Sub-2s load times', 'SEO score 95+', 'Maintainable architecture'],
        technologies: ['React', 'Next.js', 'TypeScript', 'Node.js'],
        pricing: '$8,000 - $25,000',
        timeline: '6-12 weeks'
      },
      {
        title: 'Headless CMS & Commerce',
        description: 'Decoupled content management with Strapi, Sanity, or Contentful for omnichannel experiences.',
        benefits: ['Omnichannel ready', 'Developer velocity', 'Future-proof'],
        technologies: ['Strapi', 'Sanity', 'Shopify Plus', 'GraphQL'],
        pricing: '$12,000 - $35,000',
        timeline: '8-16 weeks'
      },
      {
        title: 'Performance Engineering',
        description: 'Core Web Vitals optimization, caching strategies, and performance monitoring for existing applications.',
        benefits: ['90+ Lighthouse scores', '35% conversion lift', 'Reduced hosting costs'],
        technologies: ['Webpack', 'Vite', 'CDN', 'Performance APIs'],
        pricing: '$5,000 - $15,000',
        timeline: '4-8 weeks'
      },
      {
        title: 'WordPress Engineering',
        description: 'Custom WordPress solutions with modern development practices, security, and performance optimization.',
        benefits: ['Clean codebase', 'Security hardened', 'Editor-friendly'],
        technologies: ['WordPress', 'ACF', 'WooCommerce', 'Gutenberg'],
        pricing: '$6,000 - $20,000',
        timeline: '5-12 weeks'
      },
    ],
  },
  {
    id: 'design-branding',
    title: 'Design & Branding',
    summary: 'Strategic design that converts visitors into customers.',
    description: 'We create cohesive brand identities and user experiences that drive engagement and conversions. Every design decision is backed by user research and conversion optimization principles.',
    pricing: 'Starting from $4,000',
    deliveryTime: '4-12 weeks',
    clientResults: '127% increase in user engagement, 89% brand recognition lift',
    subServices: [
      {
        title: 'UI/UX Design',
        description: 'User-centered design process from research to high-fidelity prototypes, optimized for conversions.',
        benefits: ['85% task completion', '40% lower bounce rate', 'A/B tested designs'],
        technologies: ['Figma', 'Adobe Creative Suite', 'Principle', 'InVision'],
        pricing: '$4,000 - $12,000',
        timeline: '4-8 weeks'
      },
      {
        title: 'Design Systems',
        description: 'Comprehensive design systems with component libraries, style guides, and design tokens for consistency at scale.',
        benefits: ['3x faster development', 'Brand consistency', 'Scalable components'],
        technologies: ['Figma', 'Storybook', 'Tokens Studio', 'React'],
        pricing: '$8,000 - $20,000',
        timeline: '6-12 weeks'
      },
      {
        title: 'Brand Identity',
        description: 'Complete brand packages including logo design, color systems, typography, and comprehensive brand guidelines.',
        benefits: ['Memorable identity', '60% brand recall', 'Market differentiation'],
        technologies: ['Adobe Illustrator', 'After Effects', 'Brand.ai', 'Figma'],
        pricing: '$3,500 - $10,000',
        timeline: '3-8 weeks'
      },
      {
        title: 'Creative Production',
        description: 'High-impact visual content for marketing campaigns, social media, and digital advertising with consistent brand application.',
        benefits: ['40% higher engagement', 'Brand consistency', 'Multi-platform ready'],
        technologies: ['Adobe Creative Suite', 'Canva Pro', 'Lottie', 'Figma'],
        pricing: '$2,000 - $8,000',
        timeline: '2-6 weeks'
      },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    summary: 'Data-driven marketing that generates qualified leads and revenue.',
    description: 'Our integrated digital marketing approach combines SEO, content marketing, paid advertising, and email automation to create sustainable growth engines for your business.',
    pricing: 'Starting from $3,000/month',
    deliveryTime: 'Ongoing campaigns',
    clientResults: '300% ROI average, 45% lead quality improvement',
    subServices: [
      {
        title: 'SEO & Technical SEO',
        description: 'Comprehensive SEO strategy including technical audits, on-page optimization, and content strategy for sustainable organic growth.',
        benefits: ['Top 3 rankings', '250% organic traffic', 'Technical excellence'],
        technologies: ['Ahrefs', 'Screaming Frog', 'Google Analytics', 'Search Console'],
        pricing: '$2,500 - $8,000/month',
        timeline: '3-6 months for results'
      },
      {
        title: 'Content & Social',
        description: 'Strategic content marketing with editorial calendars, social media management, and community building.',
        benefits: ['Thought leadership', '180% engagement', 'Brand authority'],
        technologies: ['HubSpot', 'Hootsuite', 'Canva', 'Google Analytics'],
        pricing: '$3,000 - $10,000/month',
        timeline: 'Ongoing monthly'
      },
      {
        title: 'Paid Acquisition',
        description: 'Performance marketing across Google Ads, Facebook, LinkedIn, and other platforms with continuous optimization.',
        benefits: ['3.5x ROAS average', '40% lower CPC', 'Scalable campaigns'],
        technologies: ['Google Ads', 'Facebook Ads', 'LinkedIn Ads', 'Google Analytics'],
        pricing: '$2,000 + 15% ad spend',
        timeline: '2-4 weeks setup'
      },
      {
        title: 'Email & Lifecycle',
        description: 'Automated email sequences, lifecycle campaigns, and retention strategies that nurture leads into customers.',
        benefits: ['45% open rates', '25% higher LTV', '60% retention boost'],
        technologies: ['Mailchimp', 'Klaviyo', 'HubSpot', 'Zapier'],
        pricing: '$1,500 - $5,000/month',
        timeline: '2-3 weeks setup'
      },
    ],
  },
  {
    id: 'tech-support',
    title: 'Technology & Support',
    summary: 'Reliable infrastructure and support that keeps your business running.',
    description: 'We provide comprehensive technical support, cloud infrastructure management, and proactive monitoring to ensure your digital assets perform optimally 24/7.',
    pricing: 'Starting from $2,000/month',
    deliveryTime: '24/7 monitoring',
    clientResults: '99.9% uptime, 75% faster issue resolution',
    subServices: [
      {
        title: 'Maintenance & SLA',
        description: '24/7 monitoring, proactive updates, security patches, and guaranteed response times with comprehensive SLA coverage.',
        benefits: ['99.9% uptime SLA', '2-hour response', 'Proactive monitoring'],
        technologies: ['New Relic', 'DataDog', 'PagerDuty', 'AWS CloudWatch'],
        pricing: '$2,000 - $8,000/month',
        timeline: 'Ongoing support'
      },
      {
        title: 'Cloud & DevOps',
        description: 'Complete CI/CD pipelines, containerization, infrastructure as code, and cloud optimization for scalability.',
        benefits: ['10x deployment speed', '99.99% reliability', 'Cost optimization'],
        technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
        pricing: '$5,000 - $20,000 setup',
        timeline: '4-8 weeks'
      },
      {
        title: 'Analytics & Observability',
        description: 'Comprehensive monitoring dashboards, alerting systems, and performance analytics for data-driven decisions.',
        benefits: ['Real-time insights', '80% faster debugging', 'Predictive alerts'],
        technologies: ['Grafana', 'Prometheus', 'ELK Stack', 'DataDog'],
        pricing: '$3,000 - $12,000 setup',
        timeline: '3-6 weeks'
      },
      {
        title: 'Compliance & Security',
        description: 'Security audits, compliance frameworks (SOC2, GDPR), penetration testing, and ongoing security monitoring.',
        benefits: ['Compliance ready', 'Zero breaches', 'Audit trails'],
        technologies: ['AWS Security', 'Cloudflare', 'Auth0', 'Compliance tools'],
        pricing: '$5,000 - $25,000',
        timeline: '6-12 weeks'
      },
    ],
  },
  {
    id: 'emerging-tech',
    title: 'Emerging Tech',
    summary: 'AI-powered solutions that give you a competitive advantage.',
    description: 'We integrate cutting-edge AI technologies, automation systems, and machine learning solutions to streamline operations and create innovative user experiences.',
    pricing: 'Starting from $10,000',
    deliveryTime: '8-20 weeks',
    clientResults: '60% operational efficiency gain, 40% cost reduction',
    subServices: [
      {
        title: 'AI Assistants',
        description: 'Custom chatbots and AI assistants powered by GPT-4, Claude, and other LLMs for customer support and sales.',
        benefits: ['85% ticket deflection', '24/7 availability', '3x faster resolution'],
        technologies: ['OpenAI GPT-4', 'Anthropic Claude', 'Langchain', 'Vector DBs'],
        pricing: '$10,000 - $30,000',
        timeline: '8-12 weeks'
      },
      {
        title: 'Automation & RPA',
        description: 'Robotic Process Automation and workflow automation to eliminate manual tasks and reduce operational costs.',
        benefits: ['70% time savings', '95% error reduction', 'ROI in 6 months'],
        technologies: ['Zapier', 'Make', 'UiPath', 'Python scripts'],
        pricing: '$8,000 - $25,000',
        timeline: '6-10 weeks'
      },
      {
        title: 'LLM Integrations',
        description: 'Seamlessly integrate large language models into your applications for content generation, analysis, and user interactions.',
        benefits: ['Enhanced UX', '50% content velocity', 'Intelligent features'],
        technologies: ['OpenAI API', 'Hugging Face', 'LangChain', 'Pinecone'],
        pricing: '$12,000 - $40,000',
        timeline: '10-16 weeks'
      },
      {
        title: 'Prototyping',
        description: 'Rapid prototyping of AI-powered features and proof-of-concepts to validate ideas before full development.',
        benefits: ['Fast validation', '80% risk reduction', 'User feedback'],
        technologies: ['React', 'Python', 'Jupyter', 'Streamlit'],
        pricing: '$5,000 - $15,000',
        timeline: '4-8 weeks'
      },
    ],
  },
  {
    id: 'business-solutions',
    title: 'Business Solutions',
    summary: 'Custom software and integrations that optimize your operations.',
    description: 'We build custom business applications, integrate existing systems, and create data-driven solutions that streamline operations and drive growth.',
    pricing: 'Starting from $15,000',
    deliveryTime: '8-24 weeks',
    clientResults: '50% operational efficiency, 90% data accuracy improvement',
    subServices: [
      {
        title: 'Systems Integrations',
        description: 'Connect disparate business systems with custom APIs, middleware, and data synchronization for unified operations.',
        benefits: ['Single source of truth', '90% manual work reduction', 'Real-time sync'],
        technologies: ['REST APIs', 'GraphQL', 'Zapier', 'MuleSoft'],
        pricing: '$15,000 - $50,000',
        timeline: '8-16 weeks'
      },
      {
        title: 'CRM & RevOps',
        description: 'Custom CRM solutions, sales pipeline optimization, and revenue operations automation for predictable growth.',
        benefits: ['30% sales velocity', '95% forecast accuracy', 'Team alignment'],
        technologies: ['Salesforce', 'HubSpot', 'Pipedrive', 'Custom builds'],
        pricing: '$20,000 - $60,000',
        timeline: '10-20 weeks'
      },
      {
        title: 'Data & BI',
        description: 'Custom dashboards, data warehouses, and business intelligence solutions for data-driven decision making.',
        benefits: ['Real-time insights', '70% faster decisions', 'KPI clarity'],
        technologies: ['Tableau', 'Power BI', 'Looker', 'Custom dashboards'],
        pricing: '$18,000 - $75,000',
        timeline: '12-24 weeks'
      },
      {
        title: 'Custom Tooling',
        description: 'Bespoke internal applications, admin panels, and workflow tools tailored to your specific business processes.',
        benefits: ['Perfect fit', '60% time savings', 'Scalable solution'],
        technologies: ['React', 'Node.js', 'Python', 'Database design'],
        pricing: '$12,000 - $40,000',
        timeline: '8-16 weeks'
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

