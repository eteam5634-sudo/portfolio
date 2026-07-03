// Update your name, email, profile image path, and CV link here.
export const SITE_CONFIG = {
  name: "Loveth",
  title: "Full Stack Developer",
  tagline: "Crafting premium digital experiences with scalable code and refined interfaces.",
  email: "lovethsquad47@gmail.com",
  location: "San Francisco, CA",
  cvUrl: "/cv.pdf",
  profileImage: "/images/profile.png",
};

// Replace these placeholder URLs with your real social profiles.
export const SOCIAL_LINKS = {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://x.com/yourusername",
  whatsapp: "https://wa.me/1234567890",
  gmail: "mailto:lovethsquad47@gmail.com",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const TYPEWRITER_WORDS = [
  "Full Stack Developer",
  "SaaS Architect",
  "UI Engineer",
  "API Specialist",
];

export const ABOUT_CONTENT = {
  bio: "I design and build high-performance web products that feel premium from the first interaction. With a strong foundation in frontend polish and backend reliability, I help teams ship scalable SaaS platforms, dashboards, and automation workflows that users love.",
  skills: [
    "React & Next.js",
    "TypeScript",
    "Node.js APIs",
    "Database Design",
    "Cloud Deployment",
    "AI Integrations",
  ],
  counters: [
    { label: "Years Experience", value: 6, suffix: "+" },
    { label: "Projects Delivered", value: 48, suffix: "+" },
    { label: "Happy Clients", value: 32, suffix: "+" },
    { label: "Technologies", value: 24, suffix: "+" },
  ],
};

export const TECH_CATEGORIES = [
  {
    title: "Frontend",
    accent: "blue" as const,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    accent: "emerald" as const,
    items: ["Node.js", "Express", "Python"],
  },
  {
    title: "Database",
    accent: "blue" as const,
    items: ["MongoDB", "PostgreSQL", "Supabase", "Firebase"],
  },
  {
    title: "DevOps",
    accent: "emerald" as const,
    items: ["Docker", "GitHub", "Vercel"],
  },
  {
    title: "AI Tools",
    accent: "blue" as const,
    items: ["OpenAI", "LangChain", "Automation"],
  },
  {
    title: "APIs",
    accent: "emerald" as const,
    items: ["REST", "GraphQL", "Webhooks"],
  },
];

// Add, remove, or edit service cards here.
export const SERVICES = [
  {
    title: "Full Stack Web Development",
    description: "End-to-end product engineering with modern React, Next.js, and robust backend services.",
    icon: "code",
  },
  {
    title: "SaaS Development",
    description: "Subscription-ready platforms with authentication, billing, analytics, and admin tooling.",
    icon: "cloud",
  },
  {
    title: "API Integration",
    description: "Reliable integrations across third-party services, payment gateways, and internal systems.",
    icon: "api",
  },
  {
    title: "Dashboard Development",
    description: "Data-rich dashboards with real-time insights, role-based access, and polished UX.",
    icon: "dashboard",
  },
  {
    title: "Database Architecture",
    description: "Schema design, optimization, migrations, and secure data modeling for growth.",
    icon: "database",
  },
  {
    title: "UI/UX Frontend Design",
    description: "Premium interfaces with motion, accessibility, and conversion-focused layouts.",
    icon: "design",
  },
  {
    title: "Automation & AI Integration",
    description: "Workflow automation and AI copilots that reduce manual work and unlock new product value.",
    icon: "ai",
  },
];

// Add new projects to this array for the carousel.
export const PROJECTS = [
  {
    title: "Nova Analytics",
    description: "A real-time SaaS analytics platform with custom dashboards, team workspaces, and export automation.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername",
  },
  {
    title: "Pulse Commerce",
    description: "Headless commerce storefront with inventory sync, payment flows, and conversion-focused UI.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername",
  },
  {
    title: "Orbit Ops",
    description: "Internal operations dashboard for monitoring deployments, incidents, and team performance.",
    image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
    technologies: ["Next.js", "Express", "Docker", "Supabase"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername",
  },
  {
    title: "Aurora AI Studio",
    description: "AI-assisted content workspace with prompt templates, collaboration, and workflow automation.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    technologies: ["TypeScript", "Python", "OpenAI", "Vercel"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/yourusername",
  },
];

export const EXPERIENCE = [
  {
    role: "Senior Full Stack Developer",
    company: "Lumen Labs",
    period: "2023 — Present",
    description: "Led delivery of multi-tenant SaaS products, improved release velocity, and mentored frontend engineers.",
  },
  {
    role: "Full Stack Engineer",
    company: "Northline Digital",
    period: "2020 — 2023",
    description: "Built customer dashboards, API layers, and design systems for high-growth startup clients.",
  },
  {
    role: "Frontend Developer",
    company: "Pixel & Code",
    period: "2018 — 2020",
    description: "Delivered responsive marketing sites and product interfaces with React and modern CSS tooling.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Maya Chen",
    role: "Product Lead, Lumen Labs",
    quote: "Loveth transformed our roadmap into a polished product with exceptional attention to detail and performance.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Daniel Ortiz",
    role: "Founder, Northline Digital",
    quote: "Reliable, fast, and design-aware. The codebase was clean, documented, and easy for our team to extend.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Priya Shah",
    role: "CTO, Orbit Ops",
    quote: "From architecture to launch, the execution felt premium. Our users immediately noticed the upgrade.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
];
