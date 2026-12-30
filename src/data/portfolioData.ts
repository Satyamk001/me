export interface SkillElement {
  num: string;
  sym: string;
  name: string;
  family: string;
  note: string;
  usedIn: string[];
  isRecent?: boolean;
}

interface FlowNode {
  label: string;
  icon: string;
}

type FlowRow = [FlowNode] | [FlowNode, FlowNode];

export interface Project {
  id: "byline" | "devagent" | "kuku-fun" | "api-monitoring";
  num: string;
  title: string;
  kicker: string;
  desc: string;
  features: string[];
  techStack: string[];
  flow: [FlowRow, FlowRow, FlowRow];
  source?: { label: string; url: string };
  caseStudyUrl?: string;
  study: {
    problem: string;
    decision: string;
    challenge: string;
    outcome: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  logo: string;
  role: string;
  kind: "Current role" | "Internship" | "Education";
  result: Pick<Achievement, "num" | "suffix" | "label">;
  bullets: string[];
  techStack: string[];
}

export interface Achievement {
  label: string;
  num: string;
  suffix: string;
  source: string;
  href: string;
}

// Full-time experience starts with the first role after the internship.
export const careerStart = Date.parse("2025-07-01T00:00:00Z");
export const careerStartLabel = new Intl.DateTimeFormat("en-US", {
  month: "short", year: "numeric", timeZone: "UTC",
}).format(careerStart);
const specialization = "AI/ML";
const pageSpeed = { num: "40", suffix: "%", label: "faster page loads" };

export const PERSONAL_INFO = {
  name: "Satyam Kumar",
  title: "Software Engineer",
  avatar: "/my_image.jpeg",
  location: "Delhi, India",
  headline: "Software Engineer · MapmyIndia",
  pageSpeed,
  shortBio: "Software engineer at MapmyIndia building backend services and AI agents. Explore Byline, a research agent that answers questions with newsletter citations.",
  email: "satyamkmr37@gmail.com",
  phone: "+91 9582906377",
  github: "https://github.com/satyamk001",
  linkedin: "https://linkedin.com/in/satyamk001",
  currentCompany: "MapmyIndia",
  specialization,
  educationDegree: `B.Tech in Electronics & Communication Engineering with a specialization in ${specialization}`,
  educationSchool: "Maharaja Surajmal Institute of Technology, Delhi",
  cgpa: "7.9",
  dsaCount: "600+",
};

export const SKILL_FAMILIES = [
  "All",
  "Agentic AI & GenAI",
  "Languages",
  "Backend Systems",
  "Frontend",
  "Databases & Cloud",
] as const;

export const SKILLS_LIST: SkillElement[] = [
  // Agentic AI & GenAI
  {
    num: "01",
    sym: "Lg",
    name: "LangGraph",
    family: "Agentic AI & GenAI",
    note: "I built a supervisor that assigns work to specialist agents and sends failed tests back to the coder.",
    usedIn: ["DevAgent"],
    isRecent: true,
  },
  {
    num: "02",
    sym: "Mc",
    name: "MCP",
    family: "Agentic AI & GenAI",
    note: "I used an MCP server to expose newsletter search, source lookup and research tools to AI clients.",
    usedIn: ["Byline"],
    isRecent: true,
  },
  {
    num: "03",
    sym: "Rg",
    name: "RAG Pipelines",
    family: "Agentic AI & GenAI",
    note: "I combined keyword, vector and graph results with reciprocal rank fusion to find passages for cited answers.",
    usedIn: ["Byline"],
    isRecent: true,
  },
  {
    num: "04",
    sym: "Ma",
    name: "Multi-Agent Systems",
    family: "Agentic AI & GenAI",
    note: "I ran independent coding tasks in parallel and combined their results into one shared state.",
    usedIn: ["DevAgent"],
    isRecent: true,
  },
  {
    num: "05",
    sym: "Tc",
    name: "Tool Calling (ReAct)",
    family: "Agentic AI & GenAI",
    note: "I gave agents tools to edit files, run pytest and check Python code for lint errors.",
    usedIn: ["DevAgent"],
    isRecent: true,
  },
  {
    num: "06",
    sym: "Pv",
    name: "pgvector",
    family: "Agentic AI & GenAI",
    note: "I stored passage embeddings in PostgreSQL to find newsletter articles even when the query uses different words.",
    usedIn: ["Byline"],
  },
  {
    num: "07",
    sym: "Me",
    name: "Memgraph",
    family: "Agentic AI & GenAI",
    note: "I used a knowledge graph to connect authors and topics to claims supported by quotes from the source article.",
    usedIn: ["Byline"],
  },
  {
    num: "08",
    sym: "Ls",
    name: "LangSmith",
    family: "Agentic AI & GenAI",
    note: "I traced agent runs to see where time and tokens went and debug failed steps.",
    usedIn: ["DevAgent"],
    isRecent: true,
  },
  {
    num: "09",
    sym: "Ev",
    name: "LLM Evals",
    family: "Agentic AI & GenAI",
    note: "I compared retrieval strategies and checked whether answers cited supporting passages.",
    usedIn: ["Byline", "DevAgent"],
  },

  // Languages
  {
    num: "10",
    sym: "Ts",
    name: "TypeScript",
    family: "Languages",
    note: "I used strict types and generics to keep data contracts consistent across backend services.",
    usedIn: ["MapmyIndia", "KuKu Fun", "DevAgent"],
    isRecent: true,
  },
  {
    num: "11",
    sym: "Js",
    name: "JavaScript",
    family: "Languages",
    note: "I wrote asynchronous handlers for API requests and real-time chat events.",
    usedIn: ["MapmyIndia", "Comely Enterprises", "KuKu Fun"],
  },
  {
    num: "12",
    sym: "Py",
    name: "Python",
    family: "Languages",
    note: "I use Python for research workflows, retrieval pipelines and coding agents.",
    usedIn: ["Byline", "DevAgent"],
    isRecent: true,
  },
  {
    num: "13",
    sym: "Cp",
    name: "C++",
    family: "Languages",
    note: "I practiced choosing data structures and algorithms with memory use in mind.",
    usedIn: ["600+ DSA Solutions"],
  },
  {
    num: "14",
    sym: "Sq",
    name: "SQL",
    family: "Languages",
    note: "I tuned joins and indexes by reading query plans for relational databases.",
    usedIn: ["MapmyIndia", "Comely Enterprises", "KuKu Fun"],
  },

  // Backend Systems
  {
    num: "15",
    sym: "No",
    name: "Node.js",
    family: "Backend Systems",
    note: "I used the event loop and background workers to handle concurrent requests and chat messages.",
    usedIn: ["MapmyIndia", "KuKu Fun", "API Monitoring & Analytics"],
    isRecent: true,
  },
  {
    num: "16",
    sym: "Ex",
    name: "Express.js",
    family: "Backend Systems",
    note: "I built REST routes and shared middleware for handling requests across endpoints.",
    usedIn: ["MapmyIndia", "Comely Enterprises"],
  },
  {
    num: "17",
    sym: "Ns",
    name: "NestJS",
    family: "Backend Systems",
    note: "I organized backend features into modules and used dependency injection to share services.",
    usedIn: ["MapmyIndia"],
  },
  {
    num: "18",
    sym: "Fa",
    name: "FastAPI",
    family: "Backend Systems",
    note: "I used FastAPI to expose asynchronous endpoints for research runs and coding tasks.",
    usedIn: ["Byline", "DevAgent"],
  },
  {
    num: "19",
    sym: "Ed",
    name: "Event-Driven",
    family: "Backend Systems",
    note: "I separated message delivery from background processing using publishers and consumers.",
    usedIn: ["API Monitoring & Analytics", "KuKu Fun"],
  },
  {
    num: "20",
    sym: "Ms",
    name: "Microservices",
    family: "Backend Systems",
    note: "I split monitoring into services so an outage in one worker wouldn’t bring down the rest.",
    usedIn: ["MapmyIndia", "API Monitoring & Analytics"],
  },
  {
    num: "21",
    sym: "Ra",
    name: "REST APIs",
    family: "Backend Systems",
    note: "I designed endpoints with rate limits and documented how clients can safely retry requests.",
    usedIn: ["MapmyIndia", "Comely Enterprises"],
  },

  // Frontend
  {
    num: "22",
    sym: "Ng",
    name: "Angular",
    family: "Frontend",
    note: "I used reusable components and RxJS streams to keep application views in sync with incoming data.",
    usedIn: ["Comely Enterprises", "API Monitoring & Analytics"],
  },
  {
    num: "23",
    sym: "Re",
    name: "React.js",
    family: "Frontend",
    note: "I used hooks to manage interactive views, from chat rooms to this skills table.",
    usedIn: ["KuKu Fun", "Portfolio"],
  },
  {
    num: "24",
    sym: "Nx",
    name: "Next.js",
    family: "Frontend",
    note: "I built this portfolio with the App Router, keeping interactive features in client components.",
    usedIn: ["KuKu Fun", "Portfolio"],
    isRecent: true,
  },

  // Databases & Cloud
  {
    num: "25",
    sym: "Kf",
    name: "Apache Kafka",
    family: "Databases & Cloud",
    note: "I routed direct messages and offline notifications through Kafka for background processing.",
    usedIn: ["KuKu Fun"],
    isRecent: true,
  },
  {
    num: "26",
    sym: "Rm",
    name: "RabbitMQ",
    family: "Databases & Cloud",
    note: "I routed failed monitoring events through retries and a dead letter queue.",
    usedIn: ["API Monitoring & Analytics"],
  },
  {
    num: "27",
    sym: "Rd",
    name: "Redis",
    family: "Databases & Cloud",
    note: "I cached profiles and limited each user to 30 direct messages in a 10-second window.",
    usedIn: ["MapmyIndia", "KuKu Fun", "Comely Enterprises"],
    isRecent: true,
  },
  {
    num: "28",
    sym: "Pg",
    name: "PostgreSQL",
    family: "Databases & Cloud",
    note: "I used PostgreSQL for full-text and vector search in Byline and for user profiles in KuKu Fun.",
    usedIn: ["Byline", "KuKu Fun"],
  },
  {
    num: "29",
    sym: "My",
    name: "MySQL",
    family: "Databases & Cloud",
    note: "I modeled application data in normalized tables and pooled database connections.",
    usedIn: ["Comely Enterprises"],
  },
  {
    num: "30",
    sym: "Mg",
    name: "MongoDB",
    family: "Databases & Cloud",
    note: "I stored monitoring logs and used TTL indexes to expire old entries automatically.",
    usedIn: ["API Monitoring & Analytics"],
  },
  {
    num: "31",
    sym: "Dk",
    name: "Docker",
    family: "Databases & Cloud",
    note: "I used Compose to run the monitoring services together on a shared container network.",
    usedIn: ["Byline", "API Monitoring & Analytics", "DevAgent"],
  },
  {
    num: "32",
    sym: "Ws",
    name: "Socket.IO",
    family: "Databases & Cloud",
    note: "I used a Redis adapter to route chat messages between rooms across multiple servers.",
    usedIn: ["KuKu Fun"],
  },
];

export const PROJECTS_LIST: Project[] = [
  {
    id: "byline",
    num: "01",
    title: "Byline",
    caseStudyUrl: "/projects/byline",
    kicker: "Featured · Newsletter research",
    desc: "Ask a question across three technical newsletters and trace the answer to the passages behind it, even after an article changes.",
    features: [
      "Ranks passages using keywords, vectors and a knowledge graph",
      "Checks quoted claims against the original article",
      "Stops when a search finds no new evidence",
    ],
    techStack: ["Python", "FastAPI", "Inngest", "pgvector", "Memgraph", "MCP"],
    flow: [
      [{ label: "RSS ingestion", icon: "Inngest" }],
      [{ label: "Text + vectors", icon: "pgvector" }, { label: "Claims", icon: "Memgraph" }],
      [{ label: "Cited answer", icon: "RAG pipelines" }],
    ],
    study: {
      problem: "I can remember an idea from a newsletter without remembering its author or the words they used. A keyword search can miss it, and an article edit can change the passage I wanted to cite.",
      decision: "I used Inngest to import RSS feeds, PostgreSQL and pgvector to find passages by wording and meaning, and Memgraph to trace claims to authors. I combined the three rankings with reciprocal rank fusion.",
      challenge: "Repeated searches can burn through a budget without finding new evidence. I capped each run by cost and number of rounds, and made the agent stop when a search adds no new passages.",
      outcome: "Each answer keeps a snapshot of its sources. Readers can inspect the evidence behind an earlier answer, and AI tools can query the same archive through MCP.",
    },
  },
  {
    id: "devagent",
    num: "02",
    title: "DevAgent",
    kicker: "Multi-agent coding assistant",
    desc: "DevAgent breaks a coding task into steps, edits files and runs tests. If a test fails, the supervisor sends the result back to the coder.",
    features: [
      "Parallel file changes with LangGraph’s Send API",
      "Checkpoints for human review and resuming a run",
      "LangSmith traces for latency and token use",
    ],
    techStack: [
      "LangGraph",
      "Python",
      "Tool Calling",
      "pytest",
      "LangSmith",
      "FastAPI",
    ],
    flow: [
      [{ label: "Supervisor", icon: "LangGraph" }],
      [{ label: "Planner", icon: "Multi-agent systems" }, { label: "Coder", icon: "Tool calling" }],
      [{ label: "Test & review", icon: "pytest" }],
    ],
    source: { label: "Agent source", url: "https://github.com/Satyamk001/production_langgraph_practice/tree/main/dev_agent" },
    study: {
      problem: "A coding assistant can produce a plausible patch that still fails a test. I wanted the failure to inform the next edit.",
      decision: "I split planning, coding and review into separate LangGraph nodes. A supervisor routes the task and uses the test result to decide whether to send it back to the coder.",
      challenge: "Parallel file edits make a run harder to follow. Checkpoints let a person inspect the state before resuming, and LangSmith traces show where the run spends time and tokens.",
      outcome: "A failed test now leads to another edit and review. A person can pause and resume the run without starting the task over.",
    },
  },
  {
    id: "kuku-fun",
    num: "03",
    title: "KuKu Fun",
    kicker: "Real-time chat",
    desc: "KuKu Fun routes direct messages across chat servers. Redis keeps rooms in sync, and Kafka handles background work and offline notifications.",
    features: [
      "Direct delivery when Kafka is unavailable",
      "A sliding limit of 30 messages per user every 10 seconds",
      "PostgreSQL profiles cached in Redis for five minutes",
    ],
    techStack: [
      "Next.js",
      "Node.js",
      "Socket.IO",
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
    ],
    flow: [
      [{ label: "Socket.IO", icon: "Socket.IO" }],
      [{ label: "Room routing", icon: "Redis" }, { label: "Message queue", icon: "Apache Kafka" }],
      [{ label: "Delivery", icon: "Node.js" }],
    ],
    source: { label: "Frontend source", url: "https://github.com/Satyamk001/kuku_fun/tree/main/frontend" },
    study: {
      problem: "Two people in one chat room can be connected to different servers. A delayed notification job should never hold up their conversation.",
      decision: "I used Socket.IO for delivery and Redis to route messages across servers. Kafka handles offline notifications and other background work separately.",
      challenge: "A burst of messages can overwhelm a room. A sliding window checks each user’s recent sends across the last ten seconds, avoiding a sudden reset at a fixed clock boundary.",
      outcome: "Direct messages still reach connected users when Kafka is unavailable. Each sender can deliver up to 30 messages in a rolling ten-second window.",
    },
  },
  {
    id: "api-monitoring",
    num: "04",
    title: "API Monitoring & Analytics",
    kicker: "Service monitoring",
    desc: "This platform tracks API health across microservices. RabbitMQ distributes events to workers, and circuit breakers isolate failing services.",
    features: [
      "99.9% message durability under peak traffic",
      "Retries with exponential backoff and a dead letter queue",
      "MongoDB TTL indexes for automatic log expiry",
    ],
    techStack: [
      "Angular",
      "Node.js",
      "RabbitMQ",
      "MongoDB",
      "Docker",
      "REST APIs",
    ],
    flow: [
      [{ label: "API events", icon: "REST APIs" }],
      [{ label: "RabbitMQ", icon: "RabbitMQ" }],
      [{ label: "Event logs", icon: "MongoDB" }, { label: "Failed events", icon: "Event-driven" }],
    ],
    study: {
      problem: "A slow service can cause monitoring events to pile up. Losing those events makes the incident harder to diagnose.",
      decision: "I routed events through RabbitMQ so workers can process them independently. Circuit breakers isolate failing services while MongoDB stores logs with automatic expiry.",
      challenge: "Immediate retries can make an outage worse. Workers wait progressively longer between attempts and move exhausted events to a dead letter queue for inspection.",
      outcome: "The system achieved 99.9% message durability under peak traffic. That figure measures event retention, separate from API uptime and the simulated latency shown in the demo.",
    },
  },
];

const responseTime = { num: "30", suffix: "%", label: "lower API latency" };

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "exp-mapmyindia",
    period: `${careerStartLabel} — Present`,
    company: PERSONAL_INFO.currentCompany,
    logo: "/organizations/mapmyindia.jpg",
    role: "Associate Software Developer",
    kind: "Current role",
    result: pageSpeed,
    bullets: [
      "Optimized frontend and backend pipelines to load pages faster and reduce server errors.",
      "Used Redis to cache frequently requested data and queue background tasks, reducing the load on relational databases.",
      "Added input validation and error handling to make services more resilient.",
    ],
    techStack: ["Node.js", "Redis", "PostgreSQL", "TypeScript", "Apache Kafka"],
  },
  {
    id: "exp-comely",
    period: "Jan 2025 — May 2025",
    company: "Comely Enterprises",
    logo: "/organizations/comely-enterprises.jpg",
    role: "Full Stack Developer Intern",
    kind: "Internship",
    result: responseTime,
    bullets: [
      "Reduced response times for Node.js and Express APIs with Redis caching and database indexing.",
      "Built web and mobile apps with Angular, AngularJS and React Native.",
      "Improved team delivery efficiency by 25% by making components reusable across features.",
    ],
    techStack: ["Angular", "React Native", "Express.js", "Redis", "MySQL", "Node.js"],
  },
  {
    id: "exp-msit",
    period: "Dec 2021 — May 2025",
    company: "MSIT Delhi",
    logo: "/organizations/msit.png",
    role: PERSONAL_INFO.educationDegree,
    kind: "Education",
    result: { num: PERSONAL_INFO.cgpa, suffix: "", label: "CGPA" },
    bullets: [
      `Studied signal processing, embedded systems and computer science at ${PERSONAL_INFO.educationSchool}.`,
      `Solved ${PERSONAL_INFO.dsaCount} problems on LeetCode and GeeksforGeeks using C++ and Python.`,
    ],
    techStack: ["C++", "Python", "SQL"],
  },
];

export const ACHIEVEMENTS_LIST: Achievement[] = [
  { ...pageSpeed, source: PERSONAL_INFO.currentCompany, href: "#exp-mapmyindia" },
  { ...responseTime, source: "Comely Enterprises", href: "#exp-comely" },
  { label: "message durability at peak traffic", num: "99.9", suffix: "%", source: "API Monitoring", href: "#project-api-monitoring" },
  { label: "problems solved", num: PERSONAL_INFO.dsaCount.replace("+", ""), suffix: "+", source: "LeetCode & GeeksforGeeks", href: "#exp-msit" },
  { label: "search methods combined in one ranking", num: "3", suffix: "", source: "Byline", href: "#project-byline" },
  { label: "message limit per user", num: "30", suffix: "/10s", source: "KuKu Fun", href: "#project-kuku-fun" },
];
