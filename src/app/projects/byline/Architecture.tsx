"use client";

import { useState } from "react";
import TechIcon from "../../../components/TechIcon";
import { playSound } from "../../../lib/interfaceSounds";
import styles from "./byline.module.css";

const stages = [
  {
    label: "RSS feeds", icon: "Inngest", tool: "Inngest · Python",
    title: "Keep old passages available",
    body: "I compare the article’s content hash with its previous version. If the text changes, I retire the old passages from search and index new ones. Earlier citations can still point to the old rows.",
  },
  {
    label: "Keywords", icon: "PostgreSQL", tool: "PostgreSQL · Full-text search",
    title: "Find the exact term",
    body: "A reader might remember a specific function name. I search the indexed text directly so a rare identifier can surface even when the rest of the question is vague.",
  },
  {
    label: "Vectors", icon: "pgvector", tool: "PostgreSQL · pgvector",
    title: "Match a paraphrase",
    body: "A question about paying twice for a failed job might never mention checkpointing. I embed the question and look for nearby passages so a different choice of words can still lead to the right source.",
  },
  {
    label: "Claims", icon: "Memgraph", tool: "Memgraph · Topic traversal",
    title: "Find a second opinion",
    body: "I check each extracted quote against its passage before storing the claim. Following a shared topic to claims by other authors can surface a competing recommendation.",
  },
  {
    label: "Rank fusion", icon: "Python", tool: "Reciprocal rank fusion",
    title: "Combine three rankings",
    body: "Each result gets 1 ÷ (60 + rank) from every list it appears in. I add those contributions by passage ID. A passage near the top of two lists can outrank a result that leads just one.",
  },
  {
    label: "Answer", icon: "RAG pipelines", tool: "FastAPI · MCP",
    title: "Save the evidence",
    body: "The agent stops when another search adds no new passages or the run hits its limits. I save the answer with its citations and the retrieved text, so readers can check what the agent saw.",
  },
];

export default function Architecture() {
  const [active, setActive] = useState(4);
  const stage = stages[active];

  function node(index: number) {
    const item = stages[index];
    return (
      <button key={item.label} aria-pressed={index === active} aria-controls="stage-detail"
        onClick={() => {
          if (active !== index) playSound("filter");
          setActive(index);
        }}>
        <span aria-hidden="true"><TechIcon name={item.icon} size={22} /></span>
        {item.label}
      </button>
    );
  }

  return (
    <div className={styles.architecture}>
      <div className={styles.diagram} role="group" aria-label="Select a stage to see how it works">
        {node(0)}
        <div className={styles.parallel}>
          {[1, 2, 3].map(node)}
        </div>
        {node(4)}
        {node(5)}
      </div>
      <div id="stage-detail" className={styles.detail} aria-live="polite" aria-atomic="true">
        <div className={styles.enter} key={active}>
          <p className={styles.source}>{stage.tool}</p>
          <h3>{stage.title}</h3>
          <p>{stage.body}</p>
        </div>
      </div>
    </div>
  );
}
