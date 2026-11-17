import {
  BioSpec,
  AboutDossier,
  CareerRole,
  ProjectItem,
  TechStackCategory,
} from "@/types/portfolio";

export const BIO_DATA: BioSpec = {
  biosVersion: "ROM BIOS v4.2 // INITIALIZED // ALL SYSTEMS NOMINAL",
  name: "ANSHIT CHAUHAN",
  title: "Software Developer & Backend Systems Engineer",
  experienceSummary: "1.5+ Years Building Scalable Backends, APIs & Web Services",
  specialty: "Backend Architecture, REST & GraphQL APIs, Node.js/TypeScript, Background Jobs & Database Optimization",
  location: "Banglore, India // Remote Available",
  motto: '"Clean code, resilient backends, zero unnecessary bloat."',
  baudRate: "9600 BAUD",
};

export const ABOUT_DATA: AboutDossier = {
  summary:
    "I am a backend-focused Software Developer with approximately 1.5 years of hands-on experience designing and building reliable software systems. I specialize in developing resilient REST and GraphQL APIs, distributed background job processing, and scalable full-stack web applications using Node.js, TypeScript, and modern database architectures.",
  principles: [
    "Simplicity over accidental complexity",
    "Deterministic testing & reliable uptime",
    "Clean data modeling & low-latency execution",
    "Readable, maintainable git commits",
  ],
  education: {
    degree: "B.Tech (CSE)",
    institution: "LPU",
    year: "2025",
  },
  focusAreas: [
    "Systems programming & API design patterns",
    "High-throughput asynchronous job workers",
    "Relational & document database tuning",
  ],
};

export const EXPERIENCE_DATA: CareerRole[] = [
  {
    id: "mountblue",
    title: "SD1",
    company: "MountBlue Technologies",
    period: "Oct 2025 - Present",
    location: "Banglore | On-site",
    summary: "Full-stack and backend development across mobile and web platforms.",
    bullets: [
      "Worked as a full-stack developer on React Native and Django systems.",
      "Added Razorpay payment gateway to ensure smooth, secure user checkout experiences.",
      "Integrated Claude code review into CI/CD pipelines to automate pull request reviews.",
    ],
  },
  {
    id: "chicmic",
    title: "Backend Developer Intern",
    company: "ChicMic Studios",
    period: "Jan 2025 - Sep 2025",
    location: "India",
    summary: "Microservice backends and enterprise system architecture.",
    bullets: [
      "Worked on Node.js micro-service architecture and developed an internal ERP system.",
      "Developed a crypto-exchange platform from scratch, enabling seamless transactions for vendors and users.",
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "codejudge",
    name: "CODEJUDGE",
    tag: "[FULL STACK / SYSTEM]",
    techStack: "Node.js / Express / TypeScript / Docker / PostgreSQL",
    description:
      "Online code execution and evaluation platform designed to run, test, and benchmark code submissions in isolated, secure execution environments.",
    features: [
      "Secure sandboxed code runner",
      "Automated test case verification",
      "Execution time & memory metrics",
    ],
  },
  {
    id: "keyvelocity",
    name: "KEYVELOCITY",
    tag: "[TOOL / WEB APP]",
    techStack: "TypeScript / React / Next.js / Tailwind CSS",
    description:
      "High-performance typing speed and accuracy testing application with real-time WPM calculation, keystroke analytics, and responsive retro-tactile ergonomics.",
    features: [
      "Real-time keystroke tracking",
      "Instantaneous WPM and accuracy analysis",
      "Session history and typing statistics",
    ],
  },
  {
    id: "crypto-exchange",
    name: "CRYPTO_EXCHANGE_BACKEND",
    tag: "[BACKEND / FINANCIAL]",
    techStack: "Node.js / TypeScript / Express / MongoDB / Redis",
    description:
      "Robust backend architecture for a digital asset exchange featuring order book processing, transaction ledgers, authenticated wallet APIs, and background settlement jobs.",
    features: [
      "Order placement & matching logic",
      "Rate limiting and JWT authentication",
      "Atomic ledger transactions",
    ],
  },
  {
    id: "django-task-manager",
    name: "DJANGO_TASK_MANAGER_API",
    tag: "[REST API]",
    techStack: "Python / Django / Django REST Framework / PostgreSQL",
    description:
      "Production-ready task management REST API supporting role-based access control, task prioritization, automated background status scheduling, and relational database indexing.",
    features: [
      "Role-based access control & permissions",
      "JWT token authentication",
      "Search, filter, and pagination optimizations",
    ],
  },
  {
    id: "url-shortener",
    name: "URL_SHORTENER",
    tag: "[BACKEND / MICROSERVICE]",
    techStack: "Node.js / Express / MongoDB / Redis",
    description:
      "High-throughput URL shortening service featuring Base62 alias encoding, distributed caching for sub-millisecond redirection latencies, and click analytics tracking.",
    features: [
      "Sub-millisecond redirection with Redis caching",
      "Base62 custom slug collision handling",
      "Click-through count & analytics metrics",
    ],
  },
];

export const TECH_STACK_DATA: TechStackCategory[] = [
  {
    category: "BACKEND & APIS",
    skills: [
      { name: "Node.js", detail: "Concurrency, async I/O, event loop" },
      { name: "TypeScript & JavaScript", detail: "Type-safe system architecture" },
      { name: "Express.js", detail: "RESTful microservices & middleware" },
      { name: "REST & GraphQL APIs", detail: "Schema design, queries & mutations" },
      { name: "Background Jobs", detail: "Asynchronous task workers & queues" },
      { name: "Django & Python", detail: "Robust REST framework & ORM" },
    ],
  },
  {
    category: "DATABASES & STORAGE",
    skills: [
      { name: "MongoDB", detail: "Document schemas, aggregations, indexing" },
      { name: "PostgreSQL", detail: "ACID transactions, relational queries" },
      { name: "Redis", detail: "Fast in-memory caching & session storage" },
      { name: "Data Validation", detail: "Zod / Joi schema sanitization" },
    ],
  },
  {
    category: "FRONTEND & DEVOPS",
    skills: [
      { name: "React & Next.js", detail: "App Router, SSR, Server Components" },
      { name: "Tailwind CSS", detail: "Design systems & responsive layouts" },
      { name: "Docker & Linux", detail: "Containerization & shell automation" },
      { name: "Git & CI/CD", detail: "Automated pipelines & review workflows" },
    ],
  },
];
