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
]

// Expand to 20 projects with seeded images
for (let i = projects.length; i < 20; i++) {
  projects.push({
    slug: `project-${i + 1}`,
    title: `Project ${i + 1}`,
    category: ['web-app-dev', 'design-branding', 'digital-marketing', 'business-solutions', 'tech-support', 'emerging-tech'][i % 6],
    client: ['Aurora', 'Zenfin', 'Helios', 'Northwind', 'Acme', 'Globex'][i % 6],
    services: ['Design', 'Web', 'SEO'].slice(0, (i % 3) + 1),
    image: `https://picsum.photos/seed/proj-extra-${i}/1200/800`,
    challenge: 'Short timeline and outdated stack.',
    solution: 'Modernized architecture and refined UX flows.',
    outcome: 'Improved KPIs and maintainability.',
  })
}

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
  },
]

