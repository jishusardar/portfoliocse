export const profile = {
  name: "Jishu Sardar",
  user: "jishu",
  host: "portfolio",
  role: "Backend & AI Engineer",
  degree: "B.Tech — Computer Science and Engineering (2023–2027)",
  institution: "Govt. College of Engg. & Textile Technology, Berhampore",
  university: "Maulana Abul Kalam Azad University of Technology, W.B.",
  email: "jishusardar01@gmail.com",
  phone: "+91-7908936337",
  location: "Berhampore, West Bengal, India",
  resumePath: "/JISHU_SARDAR_CV.pdf",
  resumeFileName: "JISHU_SARDAR_CV.pdf",
  links: {
    github: "https://github.com/jishusardar",
    linkedin: "https://www.linkedin.com/in/jishu-sardar/",
    leetcode: "https://leetcode.com/u/jishu01/",
    gfg: "https://www.geeksforgeeks.org/user/jishusardar01",
    cesterRepo: "https://github.com/jishusardar/Cester",
    cesterDemo: "https://lnkd.in/p/dkdZHffV",
    gradyRepo: "https://github.com/jishusardar/Grady",
    gradyDemo: "https://grady-five.vercel.app/",
    hackxfusionCert:
      "https://drive.google.com/file/d/1hpMB33LC0J6-OSPjFsiisbWSIZGFzd4I/view?usp=sharing",
    nqtResult:
      "https://drive.google.com/file/d/1FCi8ouT3E82ctFs4FgsanEWPgyqQh2EG/view?usp=drive_link",
  },
};

export const ASCII_BANNER = [
  "     ██╗██╗███████╗██╗  ██╗██╗   ██╗",
  "     ██║██║██╔════╝██║  ██║██║   ██║",
  "     ██║██║███████╗███████║██║   ██║",
  "██   ██║██║╚════██║██╔══██║██║   ██║",
  "╚█████╔╝██║███████║██║  ██║╚██████╔╝",
  " ╚════╝ ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ",
];

export const CESTER_ARCH_ASCII = [
  "Client (Next.js BFF :3000)",
  "   │",
  "   ▼",
  "AICodeTesting Gateway (:8080)  ◄──►  Redis 7 (:6379) [Lua 8 req/30s]",
  "   ├──► HTTP + X-User-Auth ──► Usermanagement (:9090) ◄──► Redis Cache",
  "   ├──► HTTP SSE Stream   ──► AiModel (:8170)        ◄──► MariaDB (:3308)",
  "   │                           [Gemini → 2048-d RAG → Qwen SSE]",
  "   └──► HTTP REST         ──► audit (:8236)          ◄──► MySQL (:3307)",
  "",
  "Async Event Bus — Apache Kafka 3.9 KRaft (:9092 / :9094)",
  "   AiModel ──[Token-Event]──────────────► Usermanagement (debit + evict)",
  "   AiModel ──[Token-Transaction-Event]──► Transactions (:9870) [ledger]",
  "   AiModel & UserMgmt ──[User-Audit-Event]──► audit (merge by activityId)",
];

export const cesterServices = [
  {
    name: "AICodeTesting",
    port: ":8080",
    role: "API Gateway & Orchestrator",
    desc: "Public entrypoint (/api/testing). Google OIDC login + HS256 JWT (user_jwt_tokens), Redis Lua rate limiting (8 req/30s, Retry-After), MySQL guest quota (3 calls on PUBLIC_ENDPOINT_LIMIT), TokenIntercepter credit checks (0.5 / 0.1 cr), and GlobalExceptionHandler logging errors to MySQL (user_errors, error_logs).",
  },
  {
    name: "AiModel",
    port: ":8170",
    role: "Two-Stage AI, RAG & SSE Streaming",
    desc: "Stage 1 PromptChatClient (gemini-3.5-flash-lite + 40-msg JDBC ChatMemory in MariaDB). Indexes last 3 messages as deterministic UUID vectors (nvidia/nemotron-3.5-embed-1b:free, 2048-dim cosine). Stage 2 CodingChatClient (Groq qwen/qwen3.8-27b) streams SSE with SafeGuardAdvisor (LLM_BLOCKED_WORDS) and RetrievalAugmentationAdvisor (topK=4, sim >= 0.5).",
  },
  {
    name: "Usermanagement",
    port: ":9090",
    role: "Users, Credits & Redis Cache",
    desc: "Internal-only via Filters (X-Microservice-Name: AICODETESTING) & AuthInterceptor (X-User-Auth). Soft-delete CRUD, 10 initial credits, consumes Kafka Token-Event to deduct balances (clamped at 0), emits User-Audit-Event. Redis Spring Cache: 'User' TTL 2m, 'UserCredit' TTL 10m.",
  },
  {
    name: "audit",
    port: ":8236",
    role: "Activity Audit & Chat History",
    desc: "Consumes User-Audit-Event and stores UserActivity in MySQL (user_activities). Idempotently merges partial events from AiModel and Usermanagement by activityId without overwriting chat activityTypes. Serves activities, chat history, and usage summaries.",
  },
  {
    name: "Transactions",
    port: ":9870",
    role: "Event-Driven Token Ledger",
    desc: "Purely Kafka-driven microservice with zero HTTP endpoints. Listens to Token-Transaction-Event (group Transaction-Logs) and persists token debit records into MySQL Transactions table.",
  },
  {
    name: "frontend",
    port: ":3000",
    role: "Next.js UI & BFF Proxy",
    desc: "Next.js client with /api/* server-side proxy routes forwarding requests and SSE streams to AICodeTesting.",
  },
];

export const cesterDetails = {
  period: "Aug. 2026 – Present",
  summary:
    "Microservices-based AI code mentoring, debugging, and test-assistance platform built with 5 Spring Boot microservices (Java 21) and 1 Next.js frontend, backed by MySQL 8.4, MariaDB 11.8, Redis 7, and Apache Kafka 3.9 KRaft.",
  flows: [
    "OIDC Login -> HS256 JWT stored in user_jwt_tokens + HttpOnly CESTER_JWT cookie -> POST Usermanagement /api/users/save (10 initial credits) -> USER_REGISTERED / USER_LOGIN audit event.",
    "Authenticated Code Analysis (POST /api/testing/code/Codetalk, 0.5 cr) / Quick Chat (GET /api/testing/code/talk, 0.1 cr) -> Lua rate check (8 req/30s) -> cached credit check -> 2-stage RAG + Groq Qwen SSE stream -> ON_COMPLETE emits Token-Event, Token-Transaction-Event, and User-Audit-Event.",
    "Guest Preview (POST /api/testing/public/codetalk) -> MySQL PUBLIC_ENDPOINT_LIMIT (max 3 calls/IP) -> PromptChatClient + SafeGuardAdvisor + CodingChatClient under userId=\"Guest\" (no RAG, no billing).",
  ],
  errorHandling: [
    "401 AUTH_REQUIRED (missing/expired/revoked JWT) · 402 INSUFFICIENT_CREDITS (pre-flight TokenIntercepter)",
    "429 RATE_LIMIT_EXCEEDED (Redis Lua + Retry-After header) · 429 PUBLIC_LIMIT_REACHED (guest limit 3)",
    "502 AI_STREAM_ERROR / EXTERNAL_SERVICE_ERROR · 503 Redis/DB failure (persistError=false on DB errors)",
  ],
  infra:
    "Docker Compose with multi-stage Dockerfiles (Java 21 non-root, Node 22 non-root), healthchecked startup ordering, named volumes (mysql_data, mariadb_data, redis_data, kafka_data), and live-reload dev override (docker-compose.dev.yml).",
  stack:
    "Java 21 · Spring Boot · Spring AI · Apache Kafka 3.9 KRaft · Redis 7 + Lua · MariaDB 11.8 Vector · MySQL 8.4 · Flyway · Google OIDC / HS256 JWT · SSE · Next.js · Docker Compose",
};

export const gradyDetails = {
  period: "May 2024 – April 2026",
  badge: "HackXFusion 2024 Winner",
  summary:
    "Full-stack collaborative hackathon judging and scoring platform enabling multiple judges to evaluate participants concurrently with live analytics dashboards.",
  highlights: [
    "Integrated Clerk RBAC for secure judge and organizer role separation, enabling simultaneous multi-judge participant evaluation.",
    "Built real-time scoring dashboards and dynamic data visualizations so organizers can analyze scores, rankings, and trends live.",
    "Designed a normalized MySQL schema powered by Drizzle ORM for efficient server-side queries and lower dashboard latency.",
  ],
  stack: "Next.js · Drizzle ORM · MySQL · Clerk RBAC",
};

export const skills = [
  { group: "LANGUAGES", items: "C++ (OOP, STL), Java (Core Java, Java 21), C, SQL, Lua Script" },
  { group: "BACKEND", items: "Spring Boot, Spring MVC, Spring Security, Spring Data JPA, Hibernate, Apache Kafka" },
  { group: "AI / GENAI", items: "Spring AI, Two-Stage RAG, MariaDB Vector Store (2048-d), Agentic Workflow, SSE" },
  { group: "FRONTEND", items: "Next.js, Tailwind CSS, HTML5, CSS3" },
  { group: "DATA & OPS", items: "MySQL 8.4, PostgreSQL, MariaDB 11.8, Redis 7, Flyway, Docker Compose, Git, GitHub, Linux, Postman, DBeaver" },
  { group: "TESTING", items: "JUnit, Mockito" },
];

export const achievements = [
  {
    year: "2024",
    title: "Winner, HackXFusion",
    detail: "Full-Stack Collaborative Grading Platform Hackathon (Grady)",
    links: [{ label: "Certificate", href: profile.links.hackxfusionCert }],
  },
  {
    year: "Jun 2026",
    title: "TCS iON (NQT)",
    detail: "Qualified with 100% score in Hands-On Programming Assessment",
    links: [{ label: "Result", href: profile.links.nqtResult }],
  },
  {
    year: "2023–Now",
    title: "Competitive Programming & DSA",
    detail: "Solved 800+ algorithmic problems across LeetCode & GeeksforGeeks",
    links: [
      { label: "LeetCode", href: profile.links.leetcode },
      { label: "GFG", href: profile.links.gfg },
    ],
  },
  {
    year: "Aug 2026",
    title: "Adobe University Hackathon",
    detail: "Qualified Round 1 consisting of Core Subjects, DSA, and SQL questions",
    links: [],
  },
];

export const education = [
  {
    degree: "B.Tech. (CSE)",
    institute: "Govt. College of Engg. & Textile Technology, Berhampore (MAKAUT)",
    score: "Pursuing",
    year: "2023–2027",
  },
  {
    degree: "Senior Secondary",
    institute: "Jawahar Navodaya Vidyalaya (CBSE)",
    score: "72.8%",
    year: "2023",
  },
  {
    degree: "Secondary",
    institute: "Jawahar Navodaya Vidyalaya (CBSE)",
    score: "79.0%",
    year: "2021",
  },
];

export const coursework = [
  "Data Structures & Algorithms",
  "Design & Analysis of Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "Database Management Systems",
  "Computer Networks",
  "Distributed Systems",
  "System Design",
];

export const leadership = [
  {
    period: "Aug. 2024 – Present",
    role: "Student Member",
    org: "Training & Placement Cell, GCETTB",
    detail: "Coordinating campus placement activities, technical prep, and student outreach.",
  },
  {
    period: "Sept. 2025 – Nov. 2026",
    role: "DSA and CP Lead",
    org: "Google Developer Group, GCETTB",
    detail: "Leading algorithmic problem-solving sessions, contests, and competitive programming mentorship.",
  },
];

export const skillMeters = [
  { group: "LANGUAGES", level: 100, items: "C++ (OOP, STL) · Java 21 · C · SQL · Lua" },
  { group: "BACKEND", level: 100, items: "Spring Boot · MVC · Security · JPA · Kafka" },
  { group: "AI / RAG", level: 100, items: "Spring AI · 2-Stage RAG · MariaDB Vector · SSE" },
  { group: "FRONTEND", level: 100, items: "Next.js · Tailwind CSS · HTML5 · CSS3" },
  { group: "DATA / OPS", level: 100, items: "MySQL · Postgres · MariaDB · Redis · Flyway · Docker" },
  { group: "TESTING", level: 100, items: "JUnit · Mockito" },
];

export const QUICK_COMMANDS = [
  "about",
  "projects",
  "skills",
  "achievements",
  "education",
  "leadership",
  "contact",
];
