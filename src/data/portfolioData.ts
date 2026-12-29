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
  id: "devagent" | "company-docs-assistant" | "kuku-fun" | "api-monitoring";
  num: string;
  title: string;
  kicker: string;
  desc: string;
  features: string[];
  techStack: string[];
  flow: [FlowRow, FlowRow, FlowRow];
  source?: { label: string; url: string };
  study: {
    problem: string;
    decision: string;
    challenge: string;
    outcome: string;
  };
}

export interface ExperienceItem {
  id: string;
  year: string;
  period: string;
  role: string;
  company: string;
  location: string;
  kind: "Experience" | "Education";
  bullets: string[];
  techStack?: string[];
}

export interface Achievement {
  id: string;
  label: string;
  cap: string;
  detail: string;
  num: string;
  suffix?: string;
  techStack?: string[];
}

export const PERSONAL_INFO = {
  name: "Satyam Kumar",
  title: "Software Engineer & AI Engineer",
  avatar: "/my_image.jpeg",
  location: "Delhi, India",
  headline: "Software Engineer · MapmyIndia",
  shortBio:
    "Software Engineer with ~1 year of experience building event-driven, real-time systems in Node.js and TypeScript, now focused on Agentic AI and GenAI engineering. Built RAG pipelines with hybrid search and contextual compression, and multi-agent systems using LangGraph.",
  fullBio:
    "At MapmyIndia, I work on real-time data pipelines. For DevAgent, I built a feedback loop that sends failed tests back to the coding agent so it can revise its patch.",
  email: "satyamkmr37@gmail.com",
  phone: "+91 9582906377",
  github: "https://github.com/satyamk001",
  linkedin: "https://linkedin.com/in/satyamk001",
  currentCompany: "MapmyIndia",
  educationDegree: "B.Tech in Electronics & Communication Engineering",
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
    sym: "Lc",
    name: "LangChain",
    family: "Agentic AI & GenAI",
    note: "I used document loaders to read PDFs and split them into searchable passages.",
    usedIn: ["Company Docs Assistant"],
    isRecent: true,
  },
  {
    num: "03",
    sym: "Rg",
    name: "RAG Pipelines",
    family: "Agentic AI & GenAI",
    note: "I combined keyword and vector search, then filtered out irrelevant passages before prompting the model.",
    usedIn: ["Company Docs Assistant"],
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
    sym: "Pc",
    name: "Pinecone",
    family: "Agentic AI & GenAI",
    note: "I indexed document embeddings and retrieved the passages closest to each question.",
    usedIn: ["Company Docs Assistant"],
  },
  {
    num: "07",
    sym: "Cr",
    name: "ChromaDB",
    family: "Agentic AI & GenAI",
    note: "I stored embeddings and searched for nearby vectors to retrieve relevant context.",
    usedIn: ["DevAgent", "Company Docs Assistant"],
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
    note: "I compared model answers with expected results using automated test sets.",
    usedIn: ["DevAgent", "Company Docs Assistant"],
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
    note: "I built an async coding assistant with LangGraph and FastAPI and tested its changes with pytest.",
    usedIn: ["DevAgent"],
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
    note: "I exposed the coding assistant through asynchronous Python endpoints.",
    usedIn: ["DevAgent"],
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
    note: "I stored user profiles in relational tables and cached frequent lookups in Redis.",
    usedIn: ["KuKu Fun"],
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
    usedIn: ["API Monitoring & Analytics", "DevAgent"],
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
    id: "devagent",
    num: "01",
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
    id: "company-docs-assistant",
    num: "02",
    title: "Company Docs Assistant",
    kicker: "Document search",
    desc: "Ask a question about internal PDFs and get an answer with citations. The assistant combines keyword and vector search to find relevant passages.",
    features: [
      "Recursive PDF chunking and Gemini embeddings",
      "Multiple queries to find alternate wording",
      "Contextual compression before Llama generates a reply",
    ],
    techStack: [
      "Node.js",
      "LangChain",
      "Pinecone",
      "Gemini Embeddings",
      "Groq",
      "Llama 3.3 70B",
    ],
    flow: [
      [{ label: "PDF ingestion", icon: "LangChain" }],
      [{ label: "Vector search", icon: "Pinecone" }, { label: "Keywords", icon: "RAG pipelines" }],
      [{ label: "Cited answer", icon: "Llama" }],
    ],
    source: { label: "PDF ingestion code", url: "https://github.com/Satyamk001/ai-chat-bot/blob/main/prepare.js" },
    study: {
      problem: "People searching company PDFs often describe a policy in different words from the document. They also need to check the original passage.",
      decision: "I split PDFs into passages and used Gemini embeddings with Pinecone. Combining semantic search with keyword matches keeps both paraphrases and exact terms in play.",
      challenge: "Alternate queries can bring back more text than the answer needs. Contextual compression narrows the passages before Llama generates a response through Groq.",
      outcome: "The assistant returns an answer with citations so the reader can check the exact passage in the source PDF.",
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

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "exp-msit",
    year: "2021",
    period: "Dec 2021 — May 2025",
    role: "B.Tech in Electronics & Communication Engineering",
    company: "Maharaja Surajmal Institute of Technology (MSIT)",
    location: "Delhi, India",
    kind: "Education",
    bullets: [
      "Graduated with 7.9 CGPA, focusing on signal processing, embedded systems, and core computer science fundamentals.",
      "Solved 600+ problems across LeetCode and GeeksforGeeks, cultivating deep algorithmic problem-solving capabilities in C++ and Python.",
    ],
    techStack: ["C++", "Python", "SQL"],
  },
  {
    id: "exp-comely",
    year: "2025",
    period: "Jan 2025 — May 2025",
    role: "Full Stack Developer Intern",
    company: "Comely Enterprises Pvt. Ltd.",
    location: "Delhi, India",
    kind: "Experience",
    bullets: [
      "Built and maintained scalable cross-platform web and mobile applications using Angular, AngularJS, React Native, Express.js, Redis, and MySQL.",
      "Improved development team delivery efficiency by 25% through modular, reusable component patterns.",
      "Designed and deployed secure RESTful APIs with Node.js and Express.js, reducing response times by 30% and ensuring high reliability under concurrent load.",
    ],
    techStack: ["Angular", "React Native", "Express.js", "Redis", "MySQL", "Node.js"],
  },
  {
    id: "exp-mapmyindia",
    year: "2025",
    period: "July 2025 — Present",
    role: "Associate Software Developer",
    company: "MapmyIndia",
    location: "Delhi, India",
    kind: "Experience",
    bullets: [
      "Applied security best practices including input validation, error handling, and modular architecture to improve system resilience and code maintainability.",
      "Optimized frontend and backend pipelines, achieving 40% faster page loads and dramatically reducing server error rates.",
      "Implemented Redis for temporary data caching and asynchronous task queuing, offloading query load from core relational databases.",
    ],
    techStack: ["Node.js", "Redis", "PostgreSQL", "TypeScript", "Apache Kafka"],
  },
];

export const ACHIEVEMENTS_LIST: Achievement[] = [
  {
    id: "ach-1",
    label: "DSA Problems Solved",
    cap: "Algorithmic Foundation",
    detail: "LeetCode & GFG: Graphs, Dynamic Programming, Trees & Systems",
    num: "600",
    suffix: "+",
    techStack: ["C++", "Python"],
  },
  {
    id: "ach-2",
    label: "Page Load Speedup",
    cap: "MapmyIndia Pipelines",
    detail: "Optimized frontend & backend pipelines with 40% faster load times",
    num: "40",
    suffix: "%",
    techStack: ["Node.js", "Redis"],
  },
  {
    id: "ach-3",
    label: "Message Durability",
    cap: "RabbitMQ Event Architecture",
    detail: "Circuit breakers, retry mechanisms and Dead Letter Queues",
    num: "99.9",
    suffix: "%",
    techStack: ["RabbitMQ", "Docker"],
  },
  {
    id: "ach-4",
    label: "Latency Reduction",
    cap: "Comely Enterprises APIs",
    detail: "Optimized RESTful services, Redis caching and query indexing",
    num: "30",
    suffix: "%",
    techStack: ["Express.js", "MySQL"],
  },
  {
    id: "ach-5",
    label: "Autonomous Agents",
    cap: "DevAgent Architecture",
    detail: "Supervisor, Planner, Coder & Reviewer coordinated via LangGraph",
    num: "4",
    techStack: ["LangGraph", "Python"],
  },
  {
    id: "ach-6",
    label: "Sliding-Window Protection",
    cap: "KuKu Fun Messaging Rate Limit",
    detail: "30 DMs per 10-second window Redis limiter with Kafka streaming",
    num: "30",
    suffix: "/10s",
    techStack: ["Redis", "Apache Kafka", "Socket.IO"],
  },
];
