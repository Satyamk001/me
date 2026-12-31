"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { PROJECTS_LIST, type Project } from "../data/portfolioData";
import { playSound } from "../lib/interfaceSounds";
import { track } from "../lib/analytics";
import { useNearViewport } from "../lib/useNearViewport";
import TechIcon from "./TechIcon";
import TapButton from "./TapButton";
import { ProjectFlow } from "./ProjectFlow";
import { ProjectDialog, type ProjectView } from "./ProjectDialog";

const last = PROJECTS_LIST.length - 1;
const stacked = "(max-width: 1024px)";

function projectHash(index: number) {
  return `#project-${PROJECTS_LIST[index].id}`;
}

function ProjectCard({ project, active, showIcons, open }: {
  project: Project;
  active: boolean;
  showIcons: boolean;
  open: (view: ProjectView) => void;
}) {
  return (
    <div className="wk-body" id={`wk-${project.id}`} inert={!active} aria-hidden={!active}>
      <div className="wk-text">
        <p className="wk-kick"><b>{project.num}</b> {project.kicker}</p>
        <h3>{project.title}</h3>
        <p className="wk-desc">{project.desc}</p>
        <ul className="wk-feat">
          {project.features.map((feature) => <li key={feature}>{feature}</li>)}
        </ul>
        <div className="wk-actions">
          <button type="button" className="btn btn-primary" aria-haspopup="dialog" onClick={() => open("demo")}>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4 2.8a1 1 0 0 1 1.52-.85l8.3 5.2a1 1 0 0 1 0 1.7l-8.3 5.2A1 1 0 0 1 4 13.2Z" />
            </svg>
            Try demo
          </button>
          {project.caseStudyUrl ? (
            <Link href={project.caseStudyUrl} prefetch={false} className="btn-quiet">
              Case study <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <button type="button" className="btn-quiet" aria-haspopup="dialog" onClick={() => open("study")}>
              Case study
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 13 13 3M4 3h9v9" />
              </svg>
            </button>
          )}
        </div>
        <ul className="wk-tech" aria-label="Tech stack">
          {project.techStack.map((tech) => (
            <li key={tech}>
              <span aria-hidden="true">{showIcons && <TechIcon name={tech} size={14} />}</span>
              {tech}
            </li>
          ))}
        </ul>
      </div>
      <ProjectFlow flow={project.flow} showIcons={showIcons} />
    </div>
  );
}

export default function ProjectsRail() {
  const [current, setCurrent] = useState(0);
  const [view, setView] = useState<ProjectView | null>(null);
  const hover = useRef<number | undefined>(undefined);
  const drag = useRef<{ id: number; x: number; y: number; dx: number } | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const railVisible = useNearViewport(rail, "0px");

  function cancelHover() {
    window.clearTimeout(hover.current);
    hover.current = undefined;
  }

  function select(index: number, preview = false) {
    cancelHover();
    if (index < 0 || index > last || index === current) return;
    if (!preview) {
      playSound("panel");
      track("project_open", { project: PROJECTS_LIST[index].title });
    }
    history.replaceState(null, "", projectHash(index));
    setCurrent(index);
  }

  function showDetails(next: ProjectView) {
    cancelHover();
    track(next === "demo" ? "project_demo" : "case_study", { project: PROJECTS_LIST[current].title });
    const card = projectHash(current);
    const url = `${card}/${next}`;
    if (!view) {
      playSound("panel");
      // Back should close the dialog on this card, even after scrolling here.
      history.replaceState(null, "", card);
      history.pushState({ projectDialog: true }, "", url);
    } else {
      history.replaceState({ projectDialog: history.state?.projectDialog }, "", url);
    }
    setView(next);
  }

  function closeDetails() {
    if (history.state?.projectDialog) {
      history.back();
    } else {
      // A shared URL may be the first page in the visitor's history.
      history.replaceState(null, "", projectHash(current));
      setView(null);
    }
  }

  useEffect(() => {
    function openFromHash() {
      cancelHover();
      const [card, detail] = location.hash.split("/");
      const index = PROJECTS_LIST.findIndex((_, i) => card === projectHash(i));
      if (index === -1) {
        setView(null);
        return;
      }
      setCurrent(index);
      if (detail === "demo" || detail === "study") {
        document.getElementById(card.slice(1))?.scrollIntoView({ behavior: "instant" });
        setView(detail);
      } else {
        setView(null);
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
        if (view || event.altKey || event.ctrlKey || event.metaKey) return;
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
              <TapButton
                key={step} type="button" aria-label={step < 0 ? "Previous project" : "Next project"}
                aria-disabled={current + step < 0 || current + step > last}
                onPress={() => select(current + step)}
              >
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path transform={step < 0 ? "rotate(180 12 12)" : undefined} d="M4 12h16m-7-7 7 7-7 7" />
                </svg>
              </TapButton>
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
                    aria-expanded={active}
                    aria-controls={`wk-${project.id}`}
                    onPointerMove={(event) => {
                      if (active || event.pointerType !== "mouse" || hover.current !== undefined) return;
                      hover.current = window.setTimeout(() => select(index, true), 140);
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
                  <ProjectCard project={project} active={active} showIcons={active || railVisible} open={showDetails} />
                </article>
              );
            })}
          </div>
        </div>
        {view && (
          <ProjectDialog key={current} project={PROJECTS_LIST[current]} view={view}
            onViewChange={showDetails} onClose={closeDetails} />
        )}
      </div>
    </section>
  );
}
