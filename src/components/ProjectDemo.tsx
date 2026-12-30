import { useEffect, useState, type ReactNode } from "react";
import type { Project } from "../data/portfolioData";
import { playSound } from "../lib/interfaceSounds";
import { ProjectFlow } from "./ProjectFlow";

type DemoProps = { flow: Project["flow"] };

function Example({ flow, active, children, trace }: DemoProps & {
  active: string[];
  children: ReactNode;
  trace?: number;
}) {
  return (
    <div className="pd-layout">
      <div className="pd-example">
        <p className="pd-sample">Simulation · Sample data</p>
        {children}
      </div>
      <ProjectFlow key={trace} flow={flow} active={active} />
    </div>
  );
}

const run = [
  {
    node: "Supervisor",
    note: "A missing score is recorded as None. Keep every real score, including zero.",
    code: "scores = [0, None, 7]\n\n# Expected result\n[0, 7]",
    next: "Plan the change",
  },
  {
    node: "Planner",
    note: "The planner asks for a filter and a regression test that includes zero.",
    code: "def test_keeps_zero():\n    scores = [0, None, 7]\n    assert clean(scores) == [0, 7]",
    next: "Write the patch",
  },
  {
    node: "Coder",
    note: "The first patch keeps truthy values. What happens when the input contains zero?",
    code: "def clean(scores):\n    return [s for s in scores if s]",
    next: "Run test",
  },
  {
    node: "Test & review",
    note: "The test failed. Python treats zero as false, so the supervisor sends the failing example back to the coder.",
    code: "FAILED  test_keeps_zero\n\nExpected  [0, 7]\nReceived  [7]",
    next: "Revise patch",
  },
  {
    node: "Coder",
    note: "The revised filter checks for None explicitly. This keeps zero in the list.",
    code: "def clean(scores):\n    return [s for s in scores\n            if s is not None]",
    next: "Rerun test",
  },
  {
    node: "Test & review",
    note: "The revised patch passes the test. The reviewer can now inspect the change.",
    code: "PASSED  test_keeps_zero\n\nExpected  [0, 7]\nReceived  [0, 7]",
    next: "Replay",
  },
];

function CodingDemo({ flow }: DemoProps) {
  const [step, setStep] = useState(0);
  const stage = run[step];
  function move(next: number) {
    playSound(next === run.length - 1 ? "confirm" : "select");
    setStep(next);
  }

  return (
    <Example flow={flow} active={[stage.node]}>
      <h3>Keep the zero</h3>
      <div aria-live="polite" aria-atomic="true">
        <p className="pd-step">Step {step + 1} of {run.length} · {stage.node}</p>
        <p className="pd-copy">{stage.note}</p>
        <pre key={step} className="pd-code"><code>{stage.code}</code></pre>
      </div>
      <div className="pd-actions">
        <button className="btn btn-ghost" type="button" disabled={!step} onClick={() => move(step - 1)}>Back</button>
        <button className="btn btn-primary" type="button" onClick={() => move((step + 1) % run.length)}>{stage.next}</button>
      </div>
    </Example>
  );
}

const methods = ["Keyword", "Vector", "Graph"];

// Sample rankings in the same order as the controls. A missing rank contributes zero.
const passages = [
  { source: "Search fundamentals", ranks: [1, 3, 0],
    text: "Research agents search a collection of articles and compare the passages they find." },
  { source: "Controlling research costs", ranks: [2, 2, 1],
    text: "Stop when a search finds no new passages. Also set a spending limit and a maximum number of rounds." },
  { source: "Evaluating coverage", ranks: [3, 1, 2],
    text: "Once the evidence covers every part of the question, the agent can finish its report." },
];

function ResearchDemo({ flow }: DemoProps) {
  const [enabled, setEnabled] = useState(methods);
  const ranked = passages.map(passage => ({
    ...passage,
    score: passage.ranks.reduce((sum, rank, i) =>
      rank && enabled.includes(methods[i]) ? sum + 1 / (60 + rank) : sum, 0),
  })).filter(p => p.score > 0).sort((a, b) => b.score - a.score);
  const best = ranked[0];
  const active = [
    ...(enabled.includes("Keyword") || enabled.includes("Vector") ? ["Text + vectors"] : []),
    ...(enabled.includes("Graph") ? ["Claims"] : []),
    "Cited answer",
  ];

  return (
    <Example flow={flow} active={active}>
      <h3>When should a research agent stop searching?</h3>
      <p className="pd-copy">Switch search methods on or off to see which passage earns the citation.</p>
      <div className="pd-scenarios" role="group" aria-label="Search methods">
        {methods.map(method => {
          const selected = enabled.includes(method);
          return (
            <button type="button" key={method} aria-pressed={selected}
              disabled={selected && enabled.length === 1}
              onClick={() => {
                playSound("filter");
                setEnabled(selected ? enabled.filter(m => m !== method) : [...enabled, method]);
              }}>
              {method}
            </button>
          );
        })}
      </div>
      <div className="pd-answer" aria-live="polite" aria-atomic="true">
        <p className="pd-step">Top source · {best.source}</p>
        <blockquote className="pd-response">“{best.text}”</blockquote>
      </div>
      <details className="pd-answer">
        <summary>How the passages ranked</summary>
        <ol>
          {ranked.map(p => (
            <li className="pd-rank" key={p.source}>
              <span>{p.source}</span><span>{p.score.toFixed(4)}</span>
            </li>
          ))}
        </ol>
        <p className="pd-copy">Each search adds 1 / (60 + rank) to a passage’s score. The highest total wins.</p>
      </details>
    </Example>
  );
}

const limit = 30;
const windowMs = 10_000;

function ChatDemo({ flow }: DemoProps) {
  const [online, setOnline] = useState(true);
  const [sent, setSent] = useState<number[]>([]);
  const [result, setResult] = useState("Send a message to an online recipient or try a burst to reach the limit.");
  const [delivery, setDelivery] = useState(0);
  const oldest = sent[0];

  useEffect(() => {
    if (oldest === undefined) return;
    const timer = window.setTimeout(() => {
      const cutoff = Date.now() - windowMs;
      setSent(times => times.filter(t => t > cutoff));
    }, Math.max(0, oldest + windowMs - Date.now()) + 1);
    return () => window.clearTimeout(timer);
  }, [oldest]);

  function send(count: number) {
    const now = Date.now();
    const recent = sent.filter(t => t > now - windowMs);
    const delivered = Math.min(count, limit - recent.length);
    const blocked = count - delivered;
    setSent([...recent, ...Array<number>(delivered).fill(now)]);
    if (delivered) setDelivery(value => value + 1);
    const route = online ? "Background events queued." : "Direct delivery bypassed Kafka.";
    setResult(`${delivered} delivered. ${blocked ? blocked + " rate-limited. " : ""}${delivered ? route : "The window was full."}`);
    playSound(delivered ? "confirm" : "filter");
  }

  return (
    <Example flow={flow} trace={delivery}
      active={online ? ["Socket.IO", "Room routing", "Message queue", "Delivery"] : ["Socket.IO", "Room routing", "Delivery"]}>
      <h3>Send a burst of messages</h3>
      <div className="pd-switch">
        <span>Kafka queue</span>
        <button type="button" role="switch" aria-label="Kafka queue" aria-checked={online} onClick={() => {
          playSound("filter");
          setOnline(!online);
          setResult(online ? "Queue offline. Try direct delivery with the recipient still connected." : "Queue online. Background jobs can run again.");
        }}>{online ? "Online" : "Offline"}<i /></button>
      </div>
      <p className="pd-count"><strong>{sent.length}</strong> / {limit} sent in the last 10 seconds</p>
      <div className="pd-meter" aria-hidden="true">
        {Array.from({ length: limit }, (_, i) => <i key={i} data-filled={i < sent.length} />)}
      </div>
      <div className="pd-actions">
        <button className="btn btn-primary" type="button" onClick={() => send(1)}>Send 1</button>
        <button className="btn btn-ghost" type="button" onClick={() => send(limit + 1)}>Send {limit + 1}</button>
        <button className="btn-quiet" type="button" onClick={() => {
          setSent([]);
          setResult("Window cleared. All 30 slots are available.");
        }}>Reset</button>
      </div>
      <p role="status" className="pd-copy">{result}</p>
    </Example>
  );
}

const scenarios = [
  { name: "Normal", latency: [75, 80, 72, 93, 81, 100, 88, 84, 105, 91, 82, 88], rate: 120, errors: 0,
    note: "Workers are keeping up. Events go straight to the log." },
  { name: "Surge", latency: [75, 80, 72, 93, 185, 320, 460, 370, 270, 210, 165, 148], rate: 960, errors: 6,
    note: "Traffic spikes. The queue absorbs the burst as workers catch up and latency falls." },
  { name: "Failure", latency: [75, 80, 72, 93, 210, 320, 510, 680, 720, 740, 775, 790], rate: 240, errors: 84,
    note: "A service is failing. The circuit breaker isolates it, and events that exhaust their retries go to the dead letter queue." },
];

function MonitoringDemo({ flow }: DemoProps) {
  const [selected, setSelected] = useState(0);
  const { latency, rate, errors, note } = scenarios[selected];
  const points = latency.map((value, i) => `${i * 30},${100 - value / 8}`).join(" ");
  return (
    <Example flow={flow} trace={selected} active={["API events", "RabbitMQ", selected === 2 ? "Failed events" : "Event logs"]}>
      <h3>Watch the API under load</h3>
      <div className="pd-scenarios" role="group" aria-label="Traffic scenario">
        {scenarios.map(({ name }, index) => (
          <button type="button" key={name} aria-pressed={selected === index} onClick={() => {
            playSound("filter");
            setSelected(index);
          }}>{name}</button>
        ))}
      </div>
      <div aria-live="polite">
        <dl className="pd-stats">
          <div><dt>Requests/s</dt><dd>{rate}</dd></div>
          <div><dt>Errors/s</dt><dd>{errors}</dd></div>
          <div><dt>Peak latency</dt><dd>{Math.max(...latency)} ms</dd></div>
        </dl>
        <figure className="pd-chart">
          <svg key={selected} viewBox="0 -5 330 106" preserveAspectRatio="none" role="img"
            aria-label={`Latency starts at ${latency[0]} ms, peaks at ${Math.max(...latency)} ms and ends at ${latency.at(-1)} ms`}>
            <path d="M0 0H330M0 50H330M0 100H330" stroke="var(--line)" />
            <polyline fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" points={points} pathLength="1" />
          </svg>
          <figcaption>Latency over 1 minute <strong>{latency.at(-1)} ms now</strong></figcaption>
        </figure>
        <p className="pd-copy">{note}</p>
      </div>
    </Example>
  );
}

const demos = {
  devagent: CodingDemo,
  "byline": ResearchDemo,
  "kuku-fun": ChatDemo,
  "api-monitoring": MonitoringDemo,
};

export function ProjectDemo({ project }: { project: Project }) {
  const Demo = demos[project.id];
  return <Demo flow={project.flow} />;
}
