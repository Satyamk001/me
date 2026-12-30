import Image from "next/image";
import { EXPERIENCE_LIST } from "../data/portfolioData";
import TechIcon from "./TechIcon";

export default function Timeline() {
  return (
    <section id="experience" className="sec" aria-labelledby="xp-title">
      <div className="wrap">
        <div className="xp-head">
          <div>
            <p className="tag"><b>03</b> — Experience &amp; education</p>
            <h2 className="h2" id="xp-title">
              My path <span className="it">so far.</span>
            </h2>
          </div>
          <a href="#contact" className="btn-quiet">
            Get in touch
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 3l10 10M4 13h9V4" />
            </svg>
          </a>
        </div>

        <ol className="xp-path">
          {EXPERIENCE_LIST.map((item) => (
            <li key={item.id} id={item.id} className="xp-stop" tabIndex={-1}>
              <div className="xp-period">
                <span>{item.kind}</span>
                {item.period}
              </div>
              <div className="xp-identity">
                <Image src={item.logo} width={64} height={64} alt="" />
                <div>
                  <h3>{item.company}</h3>
                  <p>{item.role}</p>
                </div>
              </div>
              <p className="xp-result">
                <strong>{item.result.num}{item.result.suffix}</strong> {item.result.label}
              </p>
              <div className="xp-info">
                {item.decision && <p className="xp-decision">{item.decision}</p>}
                <details className="xp-details">
                  <summary>
                    {item.kind === "Education" ? "Study details" : "Role details"}
                    <span className="sr-only"> at {item.company}</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M2 8h12M8 2v12" />
                    </svg>
                  </summary>
                  <div>
                    <ul>
                      {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                    <div className="xp-tech">
                      {item.techStack.map((tech) => (
                        <span key={tech} className="chip">
                          <span aria-hidden="true"><TechIcon name={tech} size={14} /></span>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </details>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
