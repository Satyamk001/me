import StructuredData from "../../../components/StructuredData";
import { pageMetadata, profile, siteUrl } from "../../../lib/site";
import Link from "next/link";
import benchmark from "../../../data/bylineBenchmark.json";
import { BYLINE_URL, PERSONAL_INFO } from "../../../data/portfolioData";
import Architecture from "./Architecture";
import Walkthrough from "./Walkthrough";
import styles from "./byline.module.css";

const title = "Byline — Newsletter research with citations | Satyam Kumar";
const description = "See how Byline searches technical newsletters, preserves citations after edits and ranks passages. Explore the architecture and offline benchmark.";
const preview = {
  url: "/og-byline.png",
  alt: "Byline by Satyam Kumar, a newsletter research agent with verifiable citations",
};
export const metadata = pageMetadata(BYLINE_URL, title, description, preview, "article");

const methods: Record<string, string> = {
  sparse_bm25: "Keywords",
  dense_pgvector: "Semantic tags",
  hybrid_2way_rrf_k60: "Keywords + tags",
  hybrid_3way_rrf_k60: "Both + graph",
};

function Evaluation() {
  return (
    <section className={styles.chapter} id="results" aria-labelledby="results-title">
      <p className="tag"><b>03</b> — Offline evaluation</p>
      <h2 id="results-title" className="h2">What changed <span className="it">in search?</span></h2>
      <div className={styles.evaluation}>
        <div>
          <p>I ran four methods on the same {benchmark.questions.length} questions and {benchmark.passages} passages.
            Both hybrid methods found all the expected passages in the top five.</p>
          <p>The graph changed one first result. For a question about paying twice after a workflow crash,
            it moved the passage about checkpointing from second to first.</p>
        </div>
        <table className={styles.table}>
          <caption className="sr-only">Average retrieval scores across the offline benchmark</caption>
          <thead><tr><th scope="col">Method</th><th scope="col">Recall@5</th><th scope="col">MRR@5</th></tr></thead>
          <tbody>
            {benchmark.methods.map(({ id, recall, mrr }) => (
              <tr key={id}>
                <th scope="row">{methods[id]}</th>
                <td>{(recall * 100).toFixed(1)}%</td>
                <td>{mrr.toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <aside className={styles.note}>
        <strong>How to read the scores</strong>
        <p>Recall@5 measures how many expected passages made the top five.
          MRR@5 rewards finding the first relevant passage earlier.
          The offline test simulates vector search with tags and gives the graph the expected topics.
          These scores describe this small test set only.</p>
      </aside>
      <details className={styles.cases}>
        <summary>Inspect all {benchmark.questions.length} questions</summary>
        <p>Each row shows how many expected passages appeared in the top five and the rank of the first match.</p>
        <ol>
          {benchmark.questions.map(({ id, question, expected }) => (
            <li key={id}>
              <h3>{question.replaceAll("`", "")}</h3>
              <dl>
                {benchmark.methods.map(({ id: method, rankings }) => {
                  const results: string[] = rankings[id as keyof typeof rankings];
                  const hits = results.filter(pid => expected.includes(pid));
                  const rank = results.indexOf(hits[0]) + 1;
                  return (
                    <div key={method}>
                      <dt>{methods[method]}</dt>
                      <dd>{hits.length}/{expected.length} · {rank ? `Rank ${rank}` : "No hit"}</dd>
                    </div>
                  );
                })}
              </dl>
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}

export default function BylinePage() {
  return (
    <div className={styles.page}>
      <StructuredData data={{
        "@type": "TechArticle", headline: title, description, author: profile,
        url: siteUrl + BYLINE_URL, image: siteUrl + preview.url,
      }} />
      <header className={styles.nav}>
        <Link href="/#project-byline" prefetch={false}><span aria-hidden="true">←</span> Selected work</Link>
        <a href={`mailto:${PERSONAL_INFO.email}`}>Contact Satyam <span aria-hidden="true">↗</span></a>
      </header>
      <main id="main">
        <section className={styles.hero} aria-labelledby="byline-title">
          <div>
            <p className="tag"><b>01</b> — Featured project</p>
            <h1 id="byline-title">By<span className="it">line</span><span>.</span></h1>
            <p className={styles.intro}>I built a research agent that searches three technical newsletters.
              Each citation keeps the passage the agent saw, even after the author edits the article.</p>
            <div className={styles.actions}>
              <a className="btn btn-primary" href="#architecture">Explore architecture ↓</a>
              <a className="btn-quiet" href="#results">See results ↓</a>
            </div>
          </div>
          <Walkthrough />
        </section>
        <section className={styles.chapter} id="architecture" aria-labelledby="architecture-title">
          <p className="tag"><b>02</b> — Architecture</p>
          <h2 id="architecture-title" className="h2">From feed to <span className="it">footnote.</span></h2>
          <p className={styles.hint}>Select a stage to see how it works.</p>
          <Architecture />
        </section>
        <Evaluation />
      </main>
      <footer className={styles.nav}>
        <Link href="/#project-byline" prefetch={false}>← All projects</Link>
        <Link href="/#project-byline/demo" prefetch={false}>Try the ranking demo →</Link>
      </footer>
    </div>
  );
}
