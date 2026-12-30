import type { CSSProperties } from "react";
import HeroPortrait from "./HeroPortrait";
import ExperienceDuration from "./ExperienceDuration";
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
          I build real-time <span className="hr-line">systems &amp; <span className="it">AI agents.</span></span>
        </h1>

        {/* Center: Pixel portrait on a printed plinth */}
        <div className="hr-media">
          <HeroPortrait />

          <p className="hr-plinth">
            <span className="hr-plinth-rule" aria-hidden="true" />
            <span className="hr-plinth-label">{PERSONAL_INFO.name} · {PERSONAL_INFO.location}</span>
          </p>
        </div>

        <div className="hr-right">
          <p className="hr-intro hr-fade" style={{ "--i": 1 } as CSSProperties}>
            I’m a software engineer<ExperienceDuration inline />.
            At <strong>{PERSONAL_INFO.currentCompany}</strong>, I helped pages load{" "}
            <strong>{PERSONAL_INFO.pageSpeed.num}{PERSONAL_INFO.pageSpeed.suffix} faster</strong>.
          </p>

          <div className="hr-cta hr-fade" style={{ "--i": 2 } as CSSProperties}>
            <a href="#work" className="btn btn-primary">
              <span>View projects</span>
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
              title="Download Satyam Kumar's Resume (PDF)"
            >
              <span>Resume</span>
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
