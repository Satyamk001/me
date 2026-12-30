import { BYLINE_URL, PERSONAL_INFO } from "../data/portfolioData";
import Link from "next/link";
import IdCard from "./IdCard";
import ExperienceDuration from "./ExperienceDuration";

const facts = [
  ["Based in", PERSONAL_INFO.location],
  ["Current role", `Associate Software Developer at ${PERSONAL_INFO.currentCompany}`],
  ["Experience", <ExperienceDuration key="experience" />],
  ["Education", `B.Tech in ECE (${PERSONAL_INFO.specialization}) · MSIT Delhi, 2025`],
  ["Algorithms", `${PERSONAL_INFO.dsaCount} solved on LeetCode and GeeksforGeeks`],
] as const;

export default function About() {
  return (
    <section id="about" className="sec" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div>
          <p className="tag"><b>02</b> — About</p>
          <h2 className="h2" id="about-title">
            Hi, I’m <span className="it">Satyam.</span>
          </h2>
          <p className="lede mt-5">
            I build backend services at {PERSONAL_INFO.currentCompany}.
            I work with Node.js, TypeScript and Redis.
          </p>
          <p className="lede mt-4">
            My latest project is{" "}
            <Link className="font-semibold underline decoration-accent underline-offset-4 hover:text-accent"
              href={BYLINE_URL} prefetch={false}>Byline</Link>.
            It searches newsletters and cites the passages behind each answer.
          </p>

          <h3 className="sr-only md:not-sr-only md:mt-9 md:mb-3 text-lg font-semibold tracking-tight">Quick facts</h3>
          <dl className="mt-5 md:mt-0 divide-y divide-line border-y border-line text-sm">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[5.25rem_1fr] gap-3 py-2 md:py-3 sm:grid-cols-[8rem_1fr]">
                <dt className="text-mute">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 md:mt-7 flex flex-wrap items-center gap-2">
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
          </div>
        </div>
        <IdCard />
      </div>
    </section>
  );
}
