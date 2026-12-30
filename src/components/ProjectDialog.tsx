import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { Project } from "../data/portfolioData";
import { playSound } from "../lib/interfaceSounds";
import { ProjectFlow } from "./ProjectFlow";
import TechIcon from "./TechIcon";
import "./ProjectDialog.css";

export type ProjectView = "demo" | "study";

const ProjectDemo = dynamic(() => import("./ProjectDemo").then((module) => module.ProjectDemo), {
  loading: () => <p role="status">Loading demo…</p>,
});

const headings = {
  problem: "The problem",
  decision: "How I built it",
  challenge: "The trade-off",
  outcome: "What changed",
} as const;

function CaseStudy({ project }: { project: Project }) {
  return (
    <div className="pd-layout">
      <div className="pd-story">
        {(Object.keys(headings) as (keyof typeof headings)[]).map((key) => (
          <div key={key}>
            <h3>{headings[key]}</h3>
            <p>{project.study[key]}</p>
          </div>
        ))}
      </div>
      <ProjectFlow flow={project.flow} />
    </div>
  );
}

export function ProjectDialog({ project, view, onViewChange, onClose }: {
  project: Project;
  view: ProjectView;
  onViewChange: (view: ProjectView) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  // Keep an in-progress demo intact while reading the case study.
  const [demoStarted, setDemoStarted] = useState(view === "demo");

  useEffect(() => {
    const card = document.getElementById(`project-${project.id}`);
    if (!location.hash.startsWith(`#project-${project.id}/`)) return;
    const opener = document.activeElement;
    const modal = dialog.current;
    modal?.showModal();
    return () => {
      // A cached route can keep the dialog element when the page is hidden.
      modal?.close();
      // Back can unmount an open dialog without the browser restoring focus.
      if (!card || location.hash !== `#${card.id}`) return;
      const target = opener instanceof HTMLElement && card.contains(opener) ? opener : card;
      target.focus({ preventScroll: true });
    };
  }, [project.id]);

  function changeView(next: ProjectView) {
    if (next === view) return;
    playSound("filter");
    if (next === "demo") setDemoStarted(true);
    onViewChange(next);
    content.current?.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <dialog
      ref={dialog}
      className="pd"
      aria-labelledby="pd-title"
      data-lenis-prevent=""
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="pd-shell">
        <header className="pd-head">
          <div className="pd-title-row">
            <h2 id="pd-title">{project.title}</h2>
            <button className="pd-close" type="button" aria-label="Close project" onClick={onClose}>
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          <div className="pd-nav" role="group" aria-label="Project details">
            <button type="button" aria-pressed={view === "demo"} onClick={() => changeView("demo")}>Interactive demo</button>
            <button type="button" aria-pressed={view === "study"} onClick={() => changeView("study")}>Case study</button>
          </div>
        </header>
        <div className="pd-content" ref={content} tabIndex={0} role="region" aria-label={view === "demo" ? "Interactive demo" : "Case study"}>
          {(demoStarted || view === "demo") && <div hidden={view !== "demo"}><ProjectDemo project={project} /></div>}
          {view === "study" && <CaseStudy project={project} />}
          {project.caseStudyUrl && (
            <Link href={project.caseStudyUrl} prefetch={false} className="btn-quiet pd-source">
              Explore the full case study →
            </Link>
          )}
          {project.source && (
            <a href={project.source.url} className="btn-quiet pd-source" target="_blank" rel="noreferrer">
              <span aria-hidden="true"><TechIcon name="GitHub" size={17} /></span>
              {project.source.label}
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 13 13 3M4 3h9v9" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
