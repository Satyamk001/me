"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { PROJECTS_LIST, type Project } from "../data/portfolioData";
import { playSound } from "../lib/interfaceSounds";
import TechIcon from "./TechIcon";

const last = PROJECTS_LIST.length - 1;
const stacked = "(max-width: 1024px)";

function ProjectFlow({ flow }: { flow: Project["flow"] }) {
  return (
    <figure className="wk-flow">
      <figcaption>System flow</figcaption>
      <ol>
        {flow.map((row, index) => {
          const previous = flow[index - 1];
          return (
            <li key={index}>
              {previous && (
                <svg className="wk-lines" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
                  {previous.length === row.length ? (
                    <path d="M50 0V24" />
                  ) : (
                    <path
                      transform={row.length === 1 ? "rotate(180 50 12)" : undefined}
                      d="M50 0V12H29Q24 12 24 17V24 M50 12H71Q76 12 76 17V24"
                    />
                  )}
                </svg>
              )}
              {row.map((node) => (
                <span key={node.label} className="wk-node">
                  <span aria-hidden="true"><TechIcon name={node.icon} size={20} /></span>
                  {node.label}
                </span>
              ))}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

function ProjectCard({ project, active }: { project: Project; active: boolean }) {
  return (
    <div className="wk-body" id={`wk-${project.id}`} inert={!active} aria-hidden={!active}>
      <div className="wk-text">
        <p className="wk-kick"><b>{project.num}</b> {project.kicker}</p>
        <h3>{project.title}</h3>
        <p className="wk-desc">{project.desc}</p>
        <ul className="wk-feat">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <ul className="wk-tech" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <li key={tech}>
              <span aria-hidden="true"><TechIcon name={tech} size={14} /></span>
              {tech}
            </li>
          ))}
        </ul>
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-quiet wk-gh">
            <span aria-hidden="true"><TechIcon name="GitHub" size={16} /></span>
            GitHub profile
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </a>
        )}
      </div>
      <ProjectFlow flow={project.flow} />
    </div>
  );
}

export default function ProjectsRail() {
  const [current, setCurrent] = useState(0);
  const hover = useRef<number | undefined>(undefined);
  const handledTap = useRef(false);
  const drag = useRef<{ id: number; x: number; y: number; dx: number } | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  function cancelHover() {
    window.clearTimeout(hover.current);
    hover.current = undefined;
  }

  function select(index: number) {
    cancelHover();
    if (index < 0 || index > last || index === current) return;
    playSound("panel");
    setCurrent(index);
  }

  useEffect(() => {
    function openFromHash() {
      const index = PROJECTS_LIST.findIndex(({ id }) => location.hash === `#project-${id}`);
      if (index !== -1) {
        cancelHover();
        setCurrent(index);
      }
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => {
      cancelHover();
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || event.pointerType === "mouse" ||
        (event.target as Element).closest("a, button") || !matchMedia(stacked).matches) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0 };
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    if (!start.dx) {
      if (Math.abs(dx) < 8) return;
      if (Math.abs(dx) <= Math.abs(event.clientY - start.y)) {
        drag.current = null;
        return;
      }
      event.currentTarget.dataset.dragging = "";
    }
    start.dx = dx;
    const atEdge = (current === 0 && dx > 0) || (current === last && dx < 0);
    event.currentTarget.style.setProperty("--drag", `${atEdge ? dx * .18 : dx}px`);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
    event.currentTarget.style.removeProperty("--drag");
    const threshold = Math.min(64, event.currentTarget.clientWidth * .16);
    if (event.type === "pointerup" && Math.abs(start.dx) >= threshold) {
      select(current - Math.sign(start.dx));
    }
  }

  return (
    <section
      id="work" className="sec" aria-labelledby="work-title"
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        select(current + (event.key === "ArrowRight" ? 1 : -1));
        rail.current?.focus({ preventScroll: true });
      }}
    >
      <div className="wrap">
        <div className="wk-top">
          <p className="tag"><b>01</b> — Selected work</p>
          <h2 className="h2" id="work-title">Things I’ve <span className="it">built.</span></h2>
          <div className="wk-controls">
            <span aria-live="polite" aria-atomic="true">
              <b>{PROJECTS_LIST[current].num}</b> / {String(PROJECTS_LIST.length).padStart(2, "0")}
              <span className="sr-only"> {PROJECTS_LIST[current].title}</span>
            </span>
            {[-1, 1].map((step) => (
              <button
                key={step} type="button" aria-label={step < 0 ? "Previous project" : "Next project"}
                aria-disabled={current + step < 0 || current + step > last}
                onPointerDown={() => { handledTap.current = false; }}
                onPointerUp={(event) => {
                  // A recent swipe can suppress the browser's synthesized click.
                  if (event.pointerType !== "touch" || !event.isPrimary) return;
                  handledTap.current = true;
                  const target = document.elementFromPoint(event.clientX, event.clientY);
                  if (event.currentTarget.contains(target)) select(current + step);
                }}
                onClick={(event) => {
                  if (!handledTap.current || event.detail === 0) select(current + step);
                }}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path transform={step < 0 ? "rotate(180 12 12)" : undefined} d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
              </button>
            ))}
          </div>
        </div>
        <div className="wk-frame">
          <div
            ref={rail} className="wk-rail" role="group" tabIndex={-1} aria-label="Projects"
            style={{
              "--closed": last,
              "--tracks": PROJECTS_LIST.map((_, i) => i === current ? "var(--expanded)" : "var(--spine)").join(" "),
            } as CSSProperties}
            onPointerDown={startDrag} onPointerMove={moveDrag}
            onPointerUp={endDrag} onPointerCancel={endDrag}
            onLostPointerCapture={(event) => {
              if (event.target === event.currentTarget) endDrag(event);
            }}
          >
            {PROJECTS_LIST.map((project, index) => {
              const active = index === current;
              return (
                <article
                  key={project.id} id={`project-${project.id}`} tabIndex={-1}
                  aria-label={project.title}
                  className={`wk-panel${active ? " is-open" : ""}`}
                  style={{ "--offset": index - current } as CSSProperties}
                  onFocus={(event) => {
                    if (event.target === event.currentTarget) {
                      cancelHover();
                      setCurrent(index);
                    }
                  }}
                >
                  <button
                    type="button" className="wk-spine" tabIndex={active ? -1 : 0}
                    aria-label={`Open project ${project.title}`} aria-expanded={active}
                    aria-controls={`wk-${project.id}`}
                    onPointerMove={(event) => {
                      if (active || event.pointerType !== "mouse" || hover.current !== undefined) return;
                      hover.current = window.setTimeout(() => select(index), 140);
                    }}
                    onPointerLeave={cancelHover}
                    onClick={(event) => {
                      select(index);
                      if (event.detail === 0) rail.current?.focus({ preventScroll: true });
                    }}
                  >
                    <span>{project.num}</span>
                    <strong>{project.title}</strong>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M10 3v14M3 10h14" />
                    </svg>
                  </button>
                  <ProjectCard project={project} active={active} />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
