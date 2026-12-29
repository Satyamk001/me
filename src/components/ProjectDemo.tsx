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

const questions = [
  {
    question: "Can I work from home?",
    passage: "Eligible staff may work remotely up to two days per week with their manager’s approval.",
    source: "Employee handbook · p. 8",
    match: "Vector search",
    reason: "“Work from home” matches the meaning of “work remotely” in the handbook.",
    answer: "Yes, with manager approval, for up to two days a week.",
  },
  {
    question: "When are expenses due?",
    passage: "Submit all travel expenses within 14 calendar days of returning from a trip.",
    source: "Travel policy · p. 3",
    match: "Keywords",
    reason: "The exact term “expenses” brings the travel policy into the results.",
    answer: "Submit travel expenses within 14 days of your return.",
  },
  {
    question: "Who can replace a lost badge?",
    passage: "For missing access cards, contact Facilities on extension 204. The old card will be deactivated.",
    source: "Office guide · p. 5",
    match: "Vector search",
    reason: "The phrase “lost badge” retrieves the passage about missing access cards.",
    answer: "Call Facilities at extension 204 to replace your badge.",
  },
];

function DocumentsDemo({ flow }: DemoProps) {
  const [selected, setSelected] = useState(0);
  const item = questions[selected];
  return (
    <Example flow={flow} active={[item.match, "Cited answer"]} trace={selected}>
      <h3>Ask the handbook</h3>
      <label className="pd-question">
        Choose a sample question
        <select value={selected} onChange={(event) => {
          playSound("select");
          setSelected(Number(event.target.value));
        }}>
          {questions.map(({ question }, index) => <option key={question} value={index}>{question}</option>)}
        </select>
      </label>
      <div key={selected} className="pd-answer" aria-live="polite">
        <p className="pd-step">{item.match}</p>
        <p className="pd-copy">{item.reason}</p>
        <p className="pd-response">{item.answer}</p>
        <details>
          <summary>Source · {item.source}</summary>
          <blockquote>“{item.passage}”</blockquote>
        </details>
      </div>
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
  "company-docs-assistant": DocumentsDemo,
  "kuku-fun": ChatDemo,
  "api-monitoring": MonitoringDemo,
};

export function ProjectDemo({ project }: { project: Project }) {
  const Demo = demos[project.id];
  return <Demo flow={project.flow} />;
}
