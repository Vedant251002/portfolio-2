export const profile = {
  name: "Vedant Pandya",
  title: "AI Product Engineer",
  subtitle: "Full Stack Software Engineer",
  location: "Ahmedabad, India",
  email: "vedantpandya56@gmail.com",
  phone: "+91-8401091024",
  linkedin: "https://linkedin.com/in/vedantpandya25",
  github: "https://github.com/Vedant251002",
  summary:
    "Full Stack Software Engineer with 3+ years of experience building end-to-end web applications using React.js, Next.js, Node.js, and TypeScript. Currently developing both frontend interfaces and backend infrastructure for an enterprise AI agents platform with real-time streaming UIs, CI/CD pipelines, and distributed systems on AWS.",
};

export const skills = {
  Languages: ["TypeScript", "JavaScript", "SQL"],
  Frontend: ["React.js", "Next.js", "TailwindCSS", "Redux", "shadcn/ui", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js", "REST API", "WebSockets", "SSE", "Event-Driven"],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Sequelize", "Mongoose"],
  "Cloud & Infra": ["AWS Lambda", "EC2", "ECS", "S3", "SQS", "Docker", "GitHub Actions"],
  "AI & LLM": ["Vercel AI SDK", "Prompt Engineering", "AI Agents", "MCP Tools"],
};

export const experience = [
  {
    id: "avesta-labs",
    company: "AvestaLabs.ai",
    role: "AI Product Engineer",
    period: "May 2025 – Present",
    location: "Ahmedabad, Gujarat",
    color: "#00d4ff",
    stats: [
      { label: "Enterprise Clients", value: "50+" },
      { label: "Concurrent Sessions", value: "500+" },
      { label: "Background Jobs/Day", value: "10K+" },
      { label: "Test Coverage", value: "80%+" },
    ],
    highlights: [
      "Built end-to-end features for Efficia, an enterprise GenAI SaaS platform serving 50+ enterprise clients",
      "Developed no-code/low-code Agent Builder UI with 30+ reusable components, reducing agent creation time by 60%",
      "Built real-time streaming chat interface using SSE/WebSockets handling 500+ concurrent sessions",
      "Designed multi-tenant backend architecture supporting 20+ organizations with RBAC and OAuth",
      "Developed event-driven backend using Redis and BullMQ, processing 10,000+ background jobs/day",
      "Reduced LLM costs by 25% through intelligent multi-provider AI orchestration",
      "Reduced deployment time from 45 min to 12 min with GitHub Actions CI/CD",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "Redis", "BullMQ", "Vercel AI SDK", "Docker", "AWS S3"],
  },
  {
    id: "avesta-hq",
    company: "AvestaHq.com",
    role: "Software Engineer",
    period: "Feb 2023 – Apr 2025",
    location: "Ahmedabad, Gujarat",
    color: "#00ff88",
    stats: [
      { label: "Answer Sheets/Year", value: "100K+" },
      { label: "Daily Evaluators", value: "200+" },
      { label: "Laptops Automated", value: "150+" },
      { label: "Daily Jobs", value: "500+" },
    ],
    highlights: [
      "Worked on a digital assessment platform processing 100,000+ scanned answer sheets annually",
      "Developed responsive evaluation dashboards used by 200+ evaluators daily",
      "Built OTA-based automation system reducing setup time from 2 hours to 15 minutes per device",
      "Enabled remote DB restore & SQL execution workflows, reducing manual intervention by 70%",
      "Developed 15+ REST APIs using Node.js and Express.js following OOP and TDD practices",
    ],
    stack: ["React.js", "AngularJS", "Node.js", "Express.js", "TailwindCSS", "PostgreSQL", "MySQL", "MongoDB", "AWS"],
  },
];

export const projects = [
  {
    id: "jobtrackr",
    name: "JobTrackr",
    tagline: "AI-Powered Job Application Tracker",
    description:
      "A full-stack job search CRM with Kanban board, resume management, analytics dashboard, and email integration supporting 1,000+ tracked applications.",
    color: "#00d4ff",
    accentColor: "#7b2fff",
    stats: [
      { label: "Tracked Applications", value: "1,000+" },
      { label: "AI Match Accuracy", value: "95%" },
      { label: "Jobs/Day", value: "5,000+" },
    ],
    features: [
      "Kanban board with drag-and-drop application tracking",
      "AI Resume-Job Fit Analyzer with 95% match scoring accuracy",
      "Cover letter generation using Vercel AI SDK (OpenAI, Anthropic, Google AI)",
      "Background job processing with BullMQ + Redis for PDF parsing",
      "Automated reminder notifications",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Node.js", "PostgreSQL", "Redis", "BullMQ", "Prisma", "Docker"],
    github: "https://github.com/Vedant251002",
    live: null,
    icon: "📋",
  },
  {
    id: "schemavision",
    name: "SchemaVision AI",
    tagline: "AI-Powered Database Schema Designer",
    description:
      "A natural language to normalized database schema generator with interactive ER diagrams and chat-based refinement with diff previews.",
    color: "#00ff88",
    accentColor: "#00d4ff",
    stats: [
      { label: "Table Schemas/Session", value: "50+" },
      { label: "Export Formats", value: "6" },
      { label: "Schema Gen Latency", value: "<2s" },
    ],
    features: [
      "Natural language to normalized database schema generation",
      "Interactive ER diagrams with React Flow",
      "Chat-based refinement with diff previews",
      "Multi-dialect SQL export (PostgreSQL, MySQL, SQLite, SQL Server)",
      "ORM model generation (Prisma, SQLAlchemy, TypeORM)",
      "Version history with snapshot restore and public sharing links",
    ],
    stack: ["Next.js 14", "React 18", "TypeScript", "Hono", "Drizzle ORM", "PostgreSQL", "React Flow", "OpenAI SDK", "Docker"],
    github: "https://github.com/Vedant251002",
    live: null,
    icon: "🗄️",
  },
];

export const education = {
  university: "SilverOak University",
  degree: "B.E. in IT Engineering",
  cgpa: "9.2/10",
  period: "2020 – 2024",
  location: "Ahmedabad, Gujarat",
};

export const certifications = [
  { name: "Claude with the Anthropic API", issuer: "Anthropic", year: "2026" },
  { name: "Introduction to Model Context Protocol", issuer: "Anthropic", year: "2026" },
];
