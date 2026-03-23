export const siteConfig = {
  name: "Osmany",
  role: "Backend Developer & API Architect",
  tagline: "Building robust systems. Shipping clean code.",
  email: "contact@osmany.dev",
  location: "Remote",
  social: {
    github: "https://github.com/osmany",
    linkedin: "https://linkedin.com/in/osmany",
  },
};

export const aboutData = {
  headline: "Turning complexity into clean, reliable systems.",
  description:
    "I'm a developer focused on backend architecture, API integrations, and system optimization. I build solutions that are maintainable, well-documented, and production-ready. My approach combines technical depth with clear communication — every system I build is designed to scale, debug easily, and evolve with the product.",
  specialties: [
    "Backend Architecture",
    "API Design & Integration",
    "Performance Optimization",
    "Technical Documentation",
    "Version Control & Git Workflows",
    "Deployment & CI/CD",
  ],
};

export const skillsData = {
  categories: [
    {
      title: "Backend",
      skills: ["Node.js", "Python", "Express", "NestJS", "REST APIs", "GraphQL"],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Prisma", "TypeORM"],
    },
    {
      title: "DevOps & Tools",
      skills: ["Git", "Docker", "CI/CD", "Linux", "Nginx", "Vercel"],
    },
    {
      title: "Integration",
      skills: ["REST", "Webhooks", "OAuth", "JWT", "WebSockets", "Third-party APIs"],
    },
  ],
};

export const experienceData = [
  {
    year: "2024",
    role: "Senior Backend Developer",
    company: "Tech Company",
    description:
      "Led backend architecture for microservices platform. Designed and implemented API gateway, optimized database queries reducing response times by 40%. Managed deployment pipelines and technical documentation.",
    stack: ["Node.js", "PostgreSQL", "Docker", "Redis"],
  },
  {
    year: "2023",
    role: "Backend Developer",
    company: "Software Studio",
    description:
      "Built and maintained REST APIs serving 50k+ daily requests. Integrated third-party payment and notification services. Established Git workflows and code review practices for the team.",
    stack: ["Python", "MongoDB", "Express", "AWS"],
  },
  {
    year: "2022",
    role: "Full Stack Developer",
    company: "Digital Agency",
    description:
      "Developed full-stack applications with focus on backend logic and API design. Implemented authentication systems, file processing pipelines, and automated testing suites.",
    stack: ["NestJS", "React", "MySQL", "Docker"],
  },
  {
    year: "2021",
    role: "Junior Developer",
    company: "Startup",
    description:
      "Built internal tools and automated workflows. First production experience with API integrations, database management, and version control in a fast-paced environment.",
    stack: ["Node.js", "Express", "PostgreSQL", "Git"],
  },
];

export const projectsData = [
  {
    title: "API Gateway Platform",
    category: "Backend Architecture",
    problem: "Multiple microservices needed unified access control and rate limiting.",
    solution:
      "Designed a centralized API gateway with authentication, rate limiting, request routing, and real-time monitoring dashboard.",
    stack: ["Node.js", "Redis", "Docker", "PostgreSQL"],
    result: "40% faster response times, unified auth across 12 services.",
    image: null,
    color: "#00d4ff",
  },
  {
    title: "Payment Integration Hub",
    category: "API Integration",
    problem: "E-commerce platform needed to support multiple payment providers with failover.",
    solution:
      "Built abstraction layer supporting Stripe, PayPal, and local providers with automatic failover, retry logic, and transaction reconciliation.",
    stack: ["Python", "PostgreSQL", "Webhooks", "REST"],
    result: "99.9% payment success rate, 3 providers integrated.",
    image: null,
    color: "#7c3aed",
  },
  {
    title: "DevOps Pipeline System",
    category: "CI/CD & Deployment",
    problem: "Manual deployments were error-prone and slow, blocking the team.",
    solution:
      "Implemented automated CI/CD pipeline with staging environments, automated testing, rollback capabilities, and deployment notifications.",
    stack: ["Docker", "GitHub Actions", "Nginx", "Linux"],
    result: "Deploy time reduced from 45min to 3min, zero downtime deployments.",
    image: null,
    color: "#10b981",
  },
  {
    title: "Real-time Notification Engine",
    category: "System Design",
    problem: "Users needed instant notifications across multiple channels without delays.",
    solution:
      "Architected event-driven notification system with WebSocket connections, email queues, push notifications, and delivery tracking.",
    stack: ["Node.js", "WebSockets", "Redis", "MongoDB"],
    result: "Sub-second delivery, 1M+ notifications/day capacity.",
    image: null,
    color: "#f59e0b",
  },
];

export const contactData = {
  headline: "Let's build something solid.",
  description:
    "I'm open to backend development opportunities, API consulting, and technical collaborations. If you need someone who writes clean code and thinks in systems, let's talk.",
  cta: "Get in touch",
};
