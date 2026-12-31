"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  PROJECTS_LIST,
  SKILLS_LIST,
  SKILL_FAMILIES,
  type SkillElement,
} from "../data/portfolioData";
import TechIcon, { getTechIconPath } from "./TechIcon";
import { playSound } from "../lib/interfaceSounds";
import { track } from "../lib/analytics";
import { useNearViewport } from "../lib/useNearViewport";

const CORE = "Core stack";
const RECENT = "Recently used";
const filters = [CORE, SKILL_FAMILIES[0], RECENT, ...SKILL_FAMILIES.slice(1)];
// Keep the same element numbers when switching between the shortlist and all skills.
const coreSkills = [
  "Node.js", "TypeScript", "Redis", "PostgreSQL",
  "Python", "FastAPI", "RAG Pipelines", "pgvector",
  "Memgraph", "MCP", "LangGraph", "LLM Evals",
].map(name => {
  const skill = SKILLS_LIST.find(item => item.name === name);
  if (!skill) throw new Error(`Unknown core skill: ${name}`);
  return skill;
});
const compact = "(max-width: 900px)";
const reduced = "(prefers-reduced-motion: reduce)";

function subscribeToLayout(update: () => void) {
  const media = matchMedia(compact);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function skillsFor(filter: string) {
  if (filter === CORE) return coreSkills;
  if (filter === "All") return SKILLS_LIST;
  return SKILLS_LIST.filter((skill) => filter === RECENT ? skill.isRecent : skill.family === filter);
}

const destinations = new Map([
  ...PROJECTS_LIST.map(({ title, id, caseStudyUrl }) => [title, caseStudyUrl ?? `#project-${id}`] as const),
  ["MapmyIndia", "#exp-mapmyindia"],
  ["Comely Enterprises", "#exp-comely"],
  ["600+ DSA Solutions", "#exp-msit"],
  ["Portfolio", "#hero"],
]);

// These local SVGs are single-color silhouettes. Keep multicolor assets intact.
const brandColors: Record<string, string> = {
  LangChain: "#17584d", LangSmith: "#17584d", TypeScript: "#3178c6",
  Python: "#3776ab", "C++": "#00599c", "Node.js": "#418035",
  NestJS: "#d51c46", FastAPI: "#008879", Angular: "#d20d43",
  "React.js": "#0788b6", RabbitMQ: "#e66009", Redis: "#cf3329",
  PostgreSQL: "#336791", MySQL: "#00758f", MongoDB: "#16803b", Docker: "#1674d9",
};

function SkillLogo({ name }: { name: string }) {
  const color = brandColors[name];
  return color ? (
    <span className="sk-icon" style={{ backgroundColor: color, maskImage: `url("${getTechIconPath(name)}")` }} />
  ) : (
    <TechIcon name={name} size={48} className="sk-icon" />
  );
}

function SkillDetails({ skill, close }: { skill: SkillElement; close?: () => void }) {
  return (
    <>
      <div className="sk-identity">
        <div className="sk-logo" aria-hidden="true"><SkillLogo name={skill.name} /></div>
        <div>
          <p className="sk-family">{skill.family}</p>
          <h3 id={close ? "sk-sheet-title" : "sk-inspector-title"}>{skill.name}</h3>
        </div>
      </div>
      <p className="sk-note">{skill.note}</p>
      <div className="sk-used">
        <p>Applied in</p>
        <ul>
          {skill.usedIn.map((name) => (
            <li key={name}>
              <a href={destinations.get(name)} data-native-scroll="" onClick={(event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                close?.();
                if (!event.currentTarget.hash) return;
                const entry = document.getElementById(event.currentTarget.hash.slice(1));
                const details = entry?.querySelector<HTMLDetailsElement>(".xp-details");
                if (details) details.open = true;
              }}>
                {name}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 8h10m-5-5 5 5-5 5" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

function SkillSheet({ skill, sheet }: {
  skill: SkillElement;
  sheet: React.RefObject<HTMLDialogElement | null>;
}) {
  const startY = useRef(0);
  const close = () => sheet.current?.close();

  useEffect(() => {
    const small = matchMedia(compact);
    const onResize = () => {
      if (!small.matches) sheet.current?.close();
    };
    small.addEventListener("change", onResize);
    return () => small.removeEventListener("change", onResize);
  }, [sheet]);

  return (
    <dialog ref={sheet} className="sk-sheet" aria-labelledby="sk-sheet-title" data-lenis-prevent=""
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}
    >
      <div className="sk-sheet-inner">
        <div className="sk-sheet-bar"
          onPointerDown={(event) => {
            if (!event.isPrimary || event.target !== event.currentTarget) return;
            startY.current = event.clientY;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
            const distance = Math.max(0, event.clientY - startY.current);
            sheet.current?.style.setProperty("translate", `0 ${distance}px`);
          }}
          onPointerUp={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId) && event.clientY - startY.current > 65) close();
          }}
          onLostPointerCapture={() => sheet.current?.style.removeProperty("translate")}
        >
          <span aria-hidden="true">No. {skill.num}</span>
          <button type="button" aria-label="Close skill details" onClick={close}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
        <SkillDetails skill={skill} close={close} />
      </div>
    </dialog>
  );
}

function tiles(grid: HTMLUListElement) {
  return Array.from(grid.children) as HTMLLIElement[];
}

export default function SkillsTable() {
  const small = useSyncExternalStore(subscribeToLayout, () => matchMedia(compact).matches, () => false);
  const [filter, setFilter] = useState(CORE);
  const [active, setActive] = useState(coreSkills[0]);
  const [pinned, setPinned] = useState(false);
  const grid = useRef<HTMLUListElement>(null);
  const showIcons = useNearViewport(grid);
  const inspector = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const previous = useRef(new Map<string, DOMRect>());
  const skills = skillsFor(filter);

  useEffect(() => {
    const list = grid.current;
    if (!list || matchMedia(reduced).matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const columns = getComputedStyle(list).gridTemplateColumns.split(" ").length;
      tiles(list).forEach((tile, index) => {
        const delay = (Math.floor(index / columns) + index % columns) * 21;
        tile.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
          { duration: 310, delay, fill: "backwards", easing: "ease-out" });
      });
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const list = grid.current;
    if (!list || !previous.current.size) return;
    // Measure the reflow once, then animate only the tiles that changed position.
    const positions = tiles(list).map((tile) => {
      tile.getAnimations().forEach((animation) => animation.cancel());
      return { tile, from: previous.current.get(tile.dataset.num!), to: tile.getBoundingClientRect() };
    });
    previous.current.clear();
    for (const { tile, from, to } of positions) {
      // Fade in distant tiles instead of carrying them across several rows.
      const start = from && Math.hypot(from.x - to.x, from.y - to.y) < to.height * 2
        ? { transform: `translate(${from.x - to.x}px,${from.y - to.y}px)` }
        : { opacity: 0, transform: "scale(.95)" };
      tile.animate([start, { transform: "none", opacity: 1 }], { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" });
    }
  }, [filter]);

  function chooseFilter(next: string) {
    if (next === filter) return;
    track("skill_filter", { family: next });
    playSound("filter");
    if (grid.current && !matchMedia(reduced).matches) {
      for (const tile of tiles(grid.current)) previous.current.set(tile.dataset.num!, tile.getBoundingClientRect());
    }
    setFilter(next);
    setPinned(false);
    setActive(skillsFor(next)[0]);
  }

  function select(skill: SkillElement, keyboard: boolean) {
    track("skill_select", { skill: skill.name, family: skill.family });
    playSound("select");
    setActive(skill);
    if (small) {
      setPinned(false);
      sheet.current?.showModal();
    } else if (keyboard) {
      setPinned(true);
      requestAnimationFrame(() => inspector.current?.querySelector("a")?.focus());
    } else {
      setPinned(!pinned || active !== skill);
    }
  }

  return (
    <section id="skills" className="sec" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sk-top">
          <header>
            <p className="tag"><b>04</b> — Skills</p>
            <h2 className="h2" id="skills-title">
              The periodic table<br />of my <span className="it">stack.</span>
            </h2>
          </header>
          <a className="btn-quiet hidden md:inline-flex min-h-11" href="#achievements">
            View achievements
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M8 2v12m-5-5 5 5 5-5" />
            </svg>
          </a>
        </div>

        <div className="sk-chips" role="group" aria-label="Filter skills by family">
          {filters.map((family) => (
            <button key={family} type="button" className="sk-chip" data-family={family}
              aria-pressed={filter === family}
              onClick={() => chooseFilter(family)}
            >
              {family !== CORE && family !== "All" && <i className={family === RECENT ? "sk-new" : "sk-swatch"} aria-hidden="true" />}
              {family} <small>{skillsFor(family).length}</small>
            </button>
          ))}
        </div>

        <div className="sk-mobile">
          <label>
            <select aria-label="Filter skills by family" value={filter}
              onChange={(event) => chooseFilter(event.target.value)}>
              {filters.map(family => (
                <option value={family} key={family}>
                  {family === "All" ? "All skills" : family} ({skillsFor(family).length})
                </option>
              ))}
            </select>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="m3 6 5 5 5-5" />
            </svg>
          </label>
          <button type="button" className="btn-quiet" onClick={() => chooseFilter(filter === "All" ? CORE : "All")}>
            {filter === "All" ? "Show core" : `View all ${SKILLS_LIST.length}`}
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d={filter === "All" ? "M2 8h12" : "M2 8h12M8 2v12"} />
            </svg>
          </button>
        </div>

        <div className={filter === "All" ? "sk-body" : "sk-body sk-filtered"} data-recent-only={filter === RECENT || undefined}>
          <ul className="sk-grid" ref={grid} aria-label="Skills"
            onKeyDown={(event) => {
              if (event.key === "Escape") setPinned(false);
              if (!event.key.startsWith("Arrow") || event.altKey || event.metaKey || event.ctrlKey) return;
              const list = event.currentTarget;
              const columns = getComputedStyle(list).gridTemplateColumns.split(" ").length;
              const deltas: Record<string, number> = { ArrowDown: columns, ArrowUp: -columns, ArrowLeft: -1, ArrowRight: 1 };
              const index = tiles(list).findIndex(tile => tile.contains(event.target as Node));
              const next = list.children[index + deltas[event.key]]?.querySelector("button");
              if (next) {
                event.preventDefault();
                next.focus();
              }
            }}>
            {skills.map((skill) => (
              <li key={skill.num} data-num={skill.num} data-family={skill.family}>
                <button type="button" className="sk-tile"
                  onClick={(event) => select(skill, event.detail === 0)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse" && !pinned && !matchMedia(compact).matches) setActive(skill);
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible")) {
                      setPinned(false);
                      setActive(skill);
                    }
                  }}
                  aria-describedby={`skill-family-${skill.num}`}
                  aria-pressed={small ? undefined : active === skill}
                  aria-haspopup={small ? "dialog" : undefined}
                >
                  <span className="sk-num">{skill.num}{skill.isRecent && <i className="sk-new" />}</span>
                  <span className="sk-mark" aria-hidden="true">{showIcons && <SkillLogo name={skill.name} />}</span>
                  <span className="sk-name">{skill.name}</span>
                </button>
                <span id={`skill-family-${skill.num}`} hidden>
                  {skill.family}{skill.isRecent ? ", recently used" : ""}
                </span>
              </li>
            ))}
          </ul>

          <aside ref={inspector} className="sk-insp" aria-label="Skill details" aria-live="polite"
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setPinned(false);
                grid.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')?.focus();
              }
            }}
          >
            <div className="sk-insp-top">
              <span>No. {active.num} / {active.sym}</span>
              {pinned ? (
                <button type="button" onClick={() => { playSound("filter"); setPinned(false); }}>Unpin ×</button>
              ) : <span>Click a tile to pin</span>}
            </div>
            <div key={active.num} className="sk-content">
              <SkillDetails skill={active} />
            </div>
          </aside>
          <SkillSheet sheet={sheet} skill={active} />
        </div>
      </div>
    </section>
  );
}
