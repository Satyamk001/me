"use client";

import { useRef, useState } from "react";
import { playSound } from "../../../lib/interfaceSounds";
import styles from "./byline.module.css";

// Short excerpts from the two saved passages in evals/labeled_traces.jsonl,
// trace-pass-04. The question and passage IDs match the trace.
const passages = [
  {
    publication: "The Neural Maze",
    title: "The AI Engineer’s Guide to Scaling Retrieval",
    id: "p-nm-04",
    excerpt: "adding a cross-encoder reranker often adds unnecessary latency without proportional gain",
    context: "This pipeline already combines three ranked lists. Its priority is a quick response, so the extra model has to justify the delay.",
  },
  {
    publication: "Decoding AI",
    title: "Production RAG Architecture Patterns",
    id: "p-da-01",
    excerpt: "filter noisy top-20 chunks down to the highest-precision top-5 context window",
    context: "This pipeline has twenty candidates and space for five. Its priority is selecting the strongest evidence before generating an answer.",
  },
];

export default function Walkthrough() {
  const [step, setStep] = useState(0);
  const next = useRef<HTMLButtonElement>(null);
  const passage = passages[step - 1];

  function show(index: number) {
    playSound("panel");
    if (!step || !index) next.current?.focus({ preventScroll: true });
    setStep(index);
  }

  return (
    <section className={styles.paper} aria-label="Byline walkthrough">
      <header className={styles.paperHead}>
        <span>Test walkthrough</span>
        <span>0{step + 1} / 03</span>
      </header>
      <div aria-live="polite" aria-atomic="true" className={styles.reading}>
        <div key={step} className={styles.enter}>
          {passage ? (
            <>
              <p className={styles.source}>[{step}] {passage.publication}</p>
              <h2>{passage.title}</h2>
              <blockquote>“<mark>{passage.excerpt}</mark>”</blockquote>
              <p>{passage.context}</p>
              <small>Saved passage · {passage.id}</small>
            </>
          ) : (
            <>
              <p className={styles.source}>Research question</p>
              <h2>Do AI engineers agree on whether production RAG pipelines always need a cross-encoder reranker?</h2>
              <p className={styles.answer}>
                No. One team skips the extra model to keep responses fast
                {" "}<button onClick={() => show(1)} aria-label="Read passage 1">[1]</button>.
                Another uses it to narrow twenty candidates down to the five most relevant passages
                {" "}<button onClick={() => show(2)} aria-label="Read passage 2">[2]</button>.
              </p>
              <small>Condensed answer · 2 sources</small>
            </>
          )}
        </div>
      </div>
      <footer className={styles.paperFoot}>
        <button disabled={!step} aria-label="Previous step" onClick={() => show(step - 1)}>←</button>
        <button ref={next} onClick={() => show((step + 1) % 3)}>
          {["Inspect citations", "Compare sources", "Back to answer"][step]}
          <span aria-hidden="true">{step === 2 ? "↺" : "→"}</span>
        </button>
      </footer>
    </section>
  );
}
