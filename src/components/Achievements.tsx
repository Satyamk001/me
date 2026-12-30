"use client";

import { useEffect, useRef } from "react";
import type { Achievement } from "../data/portfolioData";

function Counter({ value }: { value: string }) {
  const number = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = number.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!node || motion.matches || !("IntersectionObserver" in window)) return;

    const precision = value.split(".")[1]?.length ?? 0;
    const target = Number(value);
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (time: number) => {
        const t = Math.min(1, Math.max(0, (time - start) / 850));
        const next = motion.matches ? target : target * (1 - (1 - t) ** 3);
        node.textContent = next.toFixed(precision);
        if (t < 1 && !motion.matches) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .5 });

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={number} aria-hidden="true">{value}</span>
    </>
  );
}

export default function Achievements({ metrics }: { metrics: Achievement[] }) {
  return (
    <section id="achievements" className="sec" aria-labelledby="ac-title">
      <div className="wrap">
        <p className="tag"><b>05</b> — Achievements</p>
        <h2 className="h2" id="ac-title">
          By the <span className="it">numbers.</span>
        </h2>
        <ul className="ac-grid">
          {metrics.map((metric) => (
            <li key={metric.label}>
              <a
                href={metric.href}
                data-native-scroll=""
                onClick={(event) => {
                  if (!metric.href.startsWith("#") || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                  // Reveal the supporting work before the browser scrolls to it.
                  const entry = document.getElementById(metric.href.slice(1));
                  const details = entry?.querySelector("details");
                  if (details) details.open = true;
                }}
              >
                <span className="ac-number">
                  <Counter value={metric.num} />
                  <span className="ac-unit">{metric.suffix}</span>
                </span>
                <span className="ac-label">{metric.label}</span>
                <span className="ac-source">
                  {metric.source}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path d="M3 13 13 3M4 3h9v9" />
                  </svg>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
