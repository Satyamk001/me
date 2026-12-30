"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { playSound } from "../lib/interfaceSounds";

export default function HeroPortrait() {
  const [greeting, setGreeting] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function sayHello() {
    if (greeting) return;
    setGreeting(true);
    playSound("hello");
    timer.current = window.setTimeout(() => setGreeting(false), 1650);
  }

  return (
    <div className="hr-sprite-wrap">
      <button type="button" className="hr-portrait" aria-label="Say hello to Satyam"
        onClick={sayHello} data-greeting={greeting || undefined}>
        <Image
          src="/hero/satyam-pixel.webp"
          alt="Pixel-art portrait of Satyam Kumar"
          width={932}
          height={2918}
          sizes="(max-width: 767px) 120px, 240px"
          preload
          draggable={false}
          className="hr-sprite"
        />
        {/* Match the image's original pixel grid and bottom alignment at every size. */}
        <svg className="hr-eyes" viewBox="0 0 932 2918" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <g className="hr-lid">
            <path fill="#dc8968" d="M281 332h16v-7h54v8h4v26h-74z" />
            <path fill="#ae5344" d="M290 332h7v-7h53v7z" />
            <path fill="#32151c" d="M285 342h10v6h41v-5h14v9h-9v5h-47v-6h-9z" />
          </g>
          <g className="hr-lid hr-wink">
            <path fill="#e08b68" d="M411 333h13v-10h55v6h13v8h6v16h-12v5h-68v-6h-7z" />
            <path fill="#b45747" d="M417 333h9v-10h53v6h8v4z" />
            <path fill="#32151c" d="M416 341h12v5h46v-5h18v8h-12v6h-53v-5h-11z" />
          </g>
        </svg>
        <svg className="hr-glint" viewBox="0 0 25 22" fill="currentColor" aria-hidden="true">
          <path d="M8 0h3v5h3v3h5v3h-5v3h-3v5H8v-5H5v-3H0V8h5V5h3zM20 14h2v3h3v2h-3v3h-2v-3h-3v-2h3z" />
        </svg>
        <span className="hr-hello" aria-hidden="true">
          Hi!
          <svg viewBox="0 0 11 9" width="17" height="14" fill="currentColor">
            <path d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H4V8H3V7H2V6H1V5H0V1h1z" />
          </svg>
        </span>
      </button>
      <span className="sr-only" role="status">{greeting && "Satyam says hi!"}</span>
      <span className="hr-scan" aria-hidden="true" />
    </div>
  );
}
