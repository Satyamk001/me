"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  PROJECTS_LIST,
  SKILLS_LIST,
  SKILL_FAMILIES,
  type SkillElement,
} from "../data/portfolioData";
import TechIcon, { getTechIconPath } from "./TechIcon";
import { playSound } from "../lib/interfaceSounds";

const RECENT = "Recently used";
const filters = [SKILL_FAMILIES[0], RECENT, ...SKILL_FAMILIES.slice(1)];
const compact = "(max-width: 900px)";
const reduced = "(prefers-reduced-motion: reduce)";

function skillsFor(filter: string) {
  if (filter === "All") return SKILLS_LIST;
  return SKILLS_LIST.filter((skill) => filter === RECENT ? skill.isRecent : skill.family === filter);
}

const destinations = new Map([
  ...PROJECTS_LIST.map(({ title, id }) => [title, `#project-${id}`] as const),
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
              <a href={destinations.get(name)} data-native-scroll="" onClick={close}>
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
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(SKILLS_LIST[0]);
  const [pinned, setPinned] = useState(false);
  const grid = useRef<HTMLUListElement>(null);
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
      const start = from
        ? { transform: `translate(${from.x - to.x}px,${from.y - to.y}px)` }
        : { opacity: 0, transform: "scale(.95)" };
      tile.animate([start, { transform: "none", opacity: 1 }], { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" });
    }
  }, [filter]);

  function chooseFilter(next: string) {
    if (next === filter) return;
    playSound("filter");
    if (grid.current && !matchMedia(reduced).matches) {
      for (const tile of tiles(grid.current)) previous.current.set(tile.dataset.num!, tile.getBoundingClientRect());
    }
    setFilter(next);
    setPinned(false);
    setActive(skillsFor(next)[0]);
  }

  function select(skill: SkillElement, keyboard: boolean) {
    playSound("select");
    setActive(skill);
    if (matchMedia(compact).matches) {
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
          <p className="lede">
            I use these tools to build AI agents, search documents and deliver messages in real time.
          </p>
        </div>

        <div className="sk-chips" role="group" aria-label="Filter skills by family">
          {filters.map((family) => (
            <button key={family} type="button" className="sk-chip"
              aria-pressed={filter === family}
              onClick={(event) => {
                chooseFilter(family);
                event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
              }}
            >
              {family === RECENT && <i className="sk-new" aria-hidden="true" />}
              {family} <small>{skillsFor(family).length}</small>
            </button>
          ))}
        </div>

        <div className={filter === "All" ? "sk-body" : "sk-body sk-filtered"}>
          <ul className="sk-grid" ref={grid} aria-label="Skills">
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
                  aria-label={`${skill.name}, ${skill.family}${skill.isRecent ? ", recently used" : ""}`}
                  aria-pressed={active === skill}
                >
                  <span className="sk-num" aria-hidden="true">{skill.num}{skill.isRecent && <i className="sk-new" />}</span>
                  <span className="sk-mark" aria-hidden="true"><SkillLogo name={skill.name} /></span>
                  <span className="sk-name">{skill.name}</span>
                </button>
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
