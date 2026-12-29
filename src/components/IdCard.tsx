"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PERSONAL_INFO as person } from "../data/portfolioData";
import { attachLanyard } from "./lanyard";
import "./IdCard.css";

const highlights = [
  `Building distributed real-time pipelines at ${person.currentCompany}`,
  `B.Tech in ECE, MSIT Delhi (2021–2025, CGPA ${person.cgpa})`,
  "Created DevAgent, a multi-agent assistant built with LangGraph",
  "Shipped an enterprise RAG chatbot with Groq, Llama 3.3 and hybrid search",
  `Solved ${person.dsaCount} problems on LeetCode and GeeksforGeeks`,
];

function Lanyard() {
  return (
    <svg className="id-strap" viewBox="-140 0 280 285" aria-hidden="true">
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
      <g fill="none" stroke="#222" strokeWidth="16">
        <path data-cord="left" d="M-107 0 Q-66 117 0 210" />
        <path data-cord="right" d="M107 0 Q66 117 0 210" />
      </g>
      <g data-clasp="" transform="translate(0 210)" fill="url(#clasp-steel)" stroke="#666">
        <rect x="-13" y="2" width="26" height="23" rx="5" fill="none" strokeWidth="5" />
        <rect x="-13" y="2" width="26" height="23" rx="5" fill="none" stroke="url(#clasp-steel)" strokeWidth="3" />
        <rect x="-9" y="-9" width="18" height="27" rx="3" fill="#202020" stroke="#181818" />
        <rect x="-4" y="25" width="8" height="12" rx="2" />
        <path d="M-6 34 H6 L8 59 L0 55 L-8 61 Z" />
        <path d="M0 48 C-5 58 -14 65 -13 74 C-12 90 13 89 13 74 Q13 64 0 48Z" fill="none" strokeWidth="5" />
        <path d="M0 48 C-5 58 -14 65 -13 74 C-12 90 13 89 13 74 Q13 64 0 48Z" fill="none" stroke="url(#clasp-steel)" strokeWidth="3" />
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
              {highlights.map((item) => <li key={item}>{item}</li>)}
            </ol>
            <p>{person.email}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label={`Flip ${person.name}’s ID card`}
          aria-pressed={flipped}
          onClick={() => setFlipped((value) => !value)}
        />
      </div>
    </div>
  );
}
