import { PERSONAL_INFO } from "../data/portfolioData";
import IdCard from "./IdCard";
import TechIcon from "./TechIcon";

export default function About() {

  return (
    <section id="about" className="sec" aria-labelledby="about-title">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_320px_1.1fr] gap-8 lg:gap-14 items-stretch">
          {/* Left Column: Narrative Bio */}
          <div className="flex flex-col justify-between">
            <div className="rv">
              <p className="tag">
                <b>01</b> — About
              </p>
              <h2 className="h2" id="about-title">
                Hi, I’m <span className="it">Satyam.</span>
              </h2>

              <p className="lede mt-6 text-[#3a3a3a] leading-relaxed">
                {PERSONAL_INFO.fullBio}
              </p>

              <div className="mt-5 pl-4 border-l-2 border-[#0d0d0d] text-[14.5px] leading-relaxed text-[#6f6b64]">
                Specialized in production GenAI engineering: supervisor-worker multi-agent graphs,
                hybrid dense/sparse vector retrieval, contextual document compression, and
                high-throughput event architectures with Kafka and RabbitMQ.
              </div>

              {/* Core Technologies Spotlight */}
              <div className="flex flex-wrap gap-1.5 mt-5">
                {[
                  "LangGraph",
                  "LangChain",
                  "Node.js",
                  "TypeScript",
                  "Python",
                  "Apache Kafka",
                  "Redis",
                  "Docker",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="chip text-[11px] px-2.5 py-1 bg-white shadow-[0_0_0_1px_rgba(13,13,13,0.08)] inline-flex items-center gap-1.5"
                  >
                    <TechIcon name={tech} size={13} className="w-3.5 h-3.5" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Social & Action Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-8 mt-6">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost btn-sm"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="/Satyam_Kumar_Resume.pdf"
                download="Satyam_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
                title="Download Satyam Kumar's Résumé (PDF)"
              >
                <svg
                  width="14"
                  height="14"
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
                <span>Résumé</span>
              </a>

              <a href="#contact" className="btn btn-primary btn-sm">
                Get in touch
              </a>
            </div>
          </div>

          <IdCard />

          {/* Right Column: Quick Facts & Pull Quote */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#6f6b64] mb-4">
                Quick facts
              </h3>

              <dl className="grid text-[13.5px]">
                <div className="grid grid-cols-[110px_1fr] gap-4 py-3 border-y border-[rgba(13,13,13,0.08)]">
                  <dt className="font-mono text-xs uppercase tracking-wide text-[#6f6b64]">
                    Based in
                  </dt>
                  <dd className="font-medium text-[#0d0d0d]">{PERSONAL_INFO.location}</dd>
                </div>

                <div className="grid grid-cols-[110px_1fr] gap-4 py-3 border-b border-[rgba(13,13,13,0.08)]">
                  <dt className="font-mono text-xs uppercase tracking-wide text-[#6f6b64]">
                    Role
                  </dt>
                  <dd className="font-medium text-[#0d0d0d]">
                    Associate Software Developer · {PERSONAL_INFO.currentCompany}
                  </dd>
                </div>

                <div className="grid grid-cols-[110px_1fr] gap-4 py-3 border-b border-[rgba(13,13,13,0.08)]">
                  <dt className="font-mono text-xs uppercase tracking-wide text-[#6f6b64]">
                    Education
                  </dt>
                  <dd className="font-medium text-[#0d0d0d]">B.Tech ECE · MSIT Delhi</dd>
                </div>

                <div className="grid grid-cols-[110px_1fr] gap-4 py-3 border-b border-[rgba(13,13,13,0.08)]">
                  <dt className="font-mono text-xs uppercase tracking-wide text-[#6f6b64]">
                    DSA
                  </dt>
                  <dd className="font-medium text-[#0d0d0d]">600+ Problems Solved</dd>
                </div>

                <div className="grid grid-cols-[110px_1fr] gap-4 py-3 border-b border-[rgba(13,13,13,0.08)]">
                  <dt className="font-mono text-xs uppercase tracking-wide text-[#6f6b64]">
                    Email
                  </dt>
                  <dd className="font-medium text-[#0d0d0d] truncate">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="hover:underline underline-offset-2"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Editorial Pull Quote */}
            <blockquote className="mt-8 pt-6 border-t border-[rgba(13,13,13,0.08)]">
              <p className="font-serif italic text-[clamp(20px,2vw,26px)] leading-snug text-[#0d0d0d] tracking-tight">
                &ldquo;Architecting resilient distributed backends and autonomous multi-agent intelligence.&rdquo;
              </p>
              <footer className="mt-3 font-mono text-xs text-[#6f6b64]">
                — {PERSONAL_INFO.name}, {PERSONAL_INFO.title}
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
