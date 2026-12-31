"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { PERSONAL_INFO as person } from "../data/portfolioData";
import { attachLanyard, cordPath, mobilePivotY, restingPivotY, strapLength } from "./lanyard";
import { playSound } from "../lib/interfaceSounds";
import { track } from "../lib/analytics";
import ExperienceDuration from "./ExperienceDuration";
import "./IdCard.css";

const highlights = [
  `B.Tech in ECE, specializing in ${person.specialization} at MSIT Delhi (CGPA ${person.cgpa})`,
  "Built Byline for newsletter research",
  "DevAgent writes, tests and revises code",
  `Solved ${person.dsaCount} problems on LeetCode and GeeksforGeeks`,
];

function Lanyard() {
  return (
    <svg className="id-strap" viewBox={`-140 0 280 ${restingPivotY}`} aria-hidden="true"
      style={{ "--mobile-pivot": mobilePivotY } as CSSProperties}>
      <defs>
        <linearGradient id="clasp-steel">
          <stop stopColor="#434343" />
          <stop offset=".18" stopColor="#d9d9d9" />
          <stop offset=".32" stopColor="white" />
          <stop offset=".53" stopColor="#777" />
          <stop offset=".75" stopColor="#ebebeb" />
          <stop offset="1" stopColor="#555" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="var(--ink-2)" strokeWidth="16" strokeLinecap="round">
        <path data-cord="left" d={cordPath(-1)} />
        <path data-cord="right" d={cordPath(1)} />
      </g>
      <g data-clasp="" transform={`translate(0 ${strapLength})`} fill="url(#clasp-steel)" stroke="#666">
        <rect x="-13" y="2" width="26" height="23" rx="5" fill="none" strokeWidth="5" />
        <rect x="-13" y="2" width="26" height="23" rx="5" fill="none" stroke="url(#clasp-steel)" strokeWidth="3" />
        <rect x="-9" y="-9" width="18" height="27" rx="3" fill="#202020" stroke="#181818" />
        <rect x="-4" y="25" width="8" height="12" rx="2" />
        {/* The return side sits behind the sleeve. The front hook turns into the slot at the pivot. */}
        <g fill="none" strokeLinecap="round">
          <path d="M5 47 C13 67 9 75 0 75" strokeWidth="5" opacity=".2" />
          <path d="M-4 47 C-12 62 -12 75 0 75 Q5 75 7 71" stroke="#514d47" strokeWidth="7" />
          <path d="M-4 47 C-12 62 -12 75 0 75 Q5 75 7 71" stroke="url(#clasp-steel)" strokeWidth="5" />
          <path d="M-5 47 C-13 63 -12 73 -2 74" stroke="#fff" opacity=".75" />
        </g>
        <path d="M-6 34 H6 L8 51 L0 48 L-8 51 Z" />
        <path d="M6 40 L15 35 L16 39 L7 49Z" />
        <circle cy="40" r="2.5" fill="white" />
      </g>
    </svg>
  );
}

export default function IdCard() {
  const stage = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [first, last] = person.name.split(" ");

  useEffect(() => {
    if (stage.current) return attachLanyard(stage.current);
  }, []);

  return (
    <div className="id-stage" ref={stage}>
      <Lanyard />
      <div className="id-badge" data-badge="">
        <div className="id-sleeve" data-flipped={flipped}>
          <div className="id-header" aria-hidden="true">
            <span />
          </div>
          <div className="id-front" aria-hidden={flipped}>
            <p className="id-name">
              {first} <span>{last}</span>
            </p>
            <p className="id-hint" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 11a9 9 0 0 1 15-6l3 3m0-5v5h-5M21 13a9 9 0 0 1-15 6l-3-3m0 5v-5h5" />
              </svg>
              Flip card<span> · Drag to swing</span>
            </p>
            <div className="id-details">
              <p>Currently</p>
              <p>{person.headline}</p>
              <p>Focused on</p>
              <div className="id-tags">
                <span>Agentic AI</span>
                <span>Backend</span>
                <span>GenAI</span>
              </div>
            </div>
          </div>
          <div className="id-back" aria-hidden={!flipped}>
            <div className="id-profile">
              <Image src={person.avatar} width={48} height={54} alt="" draggable={false} />
              <p>{person.name}<small>{person.location}</small></p>
            </div>
            <ol>
              <li>Experience · <ExperienceDuration /></li>
              {highlights.map((item) => <li key={item}>{item}</li>)}
            </ol>
            <p>{person.email}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label={`Flip ${person.name}’s ID card`}
          aria-pressed={flipped}
          onClick={() => {
            playSound("flip");
            track("id_card_flip", { side: flipped ? "front" : "back" });
            setFlipped((value) => !value);
          }}
        />
      </div>
    </div>
  );
}
