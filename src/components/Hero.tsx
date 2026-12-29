import type { CSSProperties } from "react";
import Image from "next/image";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Hero() {
  return (
    <section id="hero" className="hr" aria-labelledby="hero-title">
      {/* Giant Background Outlined Ghost Name */}
      <p className="hr-ghost" aria-hidden="true">
        SATYAM
      </p>

      <div className="wrap hr-stage">
        <h1 id="hero-title" className="hr-title hr-fade" style={{ "--i": 0 } as CSSProperties}>
          I build real-time <span className="hr-line">backends &amp; <span className="it">AI agents.</span></span>
        </h1>

        {/* Center: Pixel portrait on a printed plinth */}
        <div className="hr-media">
          <div className="hr-sprite-wrap">
            <Image
              src="/hero/satyam-pixel.webp"
              alt="Pixel-art portrait of Satyam Kumar standing with his hands in his pockets"
              width={932}
              height={2918}
              sizes="(max-width: 1023px) 160px, 300px"
              preload
              className="hr-sprite"
            />
            <span className="hr-scan" aria-hidden="true" />
          </div>

          <p className="hr-plinth">
            <span className="hr-plinth-rule" aria-hidden="true" />
            <span className="hr-plinth-label">{PERSONAL_INFO.name} · {PERSONAL_INFO.location}</span>
          </p>
        </div>

        <div className="hr-right">
          <p className="hr-intro hr-fade" style={{ "--i": 1 } as CSSProperties}>
            I’m a software engineer at <strong>{PERSONAL_INFO.currentCompany}</strong>, working on
            event-driven systems with Node.js and TypeScript.
          </p>

          <div className="hr-cta hr-fade" style={{ "--i": 2 } as CSSProperties}>
            <a href="#work" className="btn btn-primary">
              <span>Explore work</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </a>

            <a
              href="/Satyam_Kumar_Resume.pdf"
              download="Satyam_Kumar_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              title="Download Satyam Kumar's Résumé (PDF)"
            >
              <span>Résumé</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
