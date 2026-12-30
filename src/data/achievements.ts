import benchmark from "./bylineBenchmark.json";
import {
  BYLINE_URL, PERSONAL_INFO, developmentEfficiency, responseTime, type Achievement,
} from "./portfolioData";

// Keep the full rankings on the server. The homepage only needs the count.
const hybrid = benchmark.methods.find(method => method.id === "hybrid_3way_rrf_k60");
if (!hybrid) throw new Error("Missing Byline three-way retrieval results");
const rankings: Record<string, string[]> = hybrid.rankings;
const firstHits = benchmark.questions.filter(({ id, expected }) =>
  expected.includes(rankings[id][0])
).length;

export const achievements: Achievement[] = [
  { ...PERSONAL_INFO.pageSpeed, source: PERSONAL_INFO.currentCompany, href: "#exp-mapmyindia" },
  { ...responseTime, source: "Comely Enterprises", href: "#exp-comely" },
  {
    label: "questions with a relevant first result",
    num: String(firstHits),
    suffix: `/${benchmark.questions.length}`,
    source: "Byline · Offline test",
    href: `${BYLINE_URL}#results`,
  },
  { label: "message durability at peak traffic", num: "99.9", suffix: "%", source: "API Monitoring", href: "#project-api-monitoring" },
  { ...developmentEfficiency, source: "Comely Enterprises", href: "#exp-comely" },
  { label: "problems solved", num: PERSONAL_INFO.dsaCount.replace("+", ""), suffix: "+", source: "LeetCode & GeeksforGeeks", href: "#exp-msit" },
];
