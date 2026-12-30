import type { Project } from "../data/portfolioData";
import TechIcon from "./TechIcon";

export function ProjectFlow({ flow, active, showIcons = true }: {
  flow: Project["flow"];
  active?: string[];
  showIcons?: boolean;
}) {
  return (
    <figure className="wk-flow" data-tracing={active ? "" : undefined}>
      <figcaption>System flow</figcaption>
      <ol>
        {flow.map((row, index) => {
          const previous = flow[index - 1];
          return (
            <li key={index}>
              {previous && (
                <svg className="wk-lines" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
                  {previous.length === row.length ? (
                    <path d="M50 0V24" />
                  ) : (
                    <path
                      transform={row.length === 1 ? "rotate(180 50 12)" : undefined}
                      d="M50 0V12H29Q24 12 24 17V24 M50 12H71Q76 12 76 17V24"
                    />
                  )}
                </svg>
              )}
              {row.map((node) => (
                <span key={node.label} className="wk-node" data-active={active?.includes(node.label) || undefined}>
                  <span aria-hidden="true">{showIcons && <TechIcon name={node.icon} size={20} />}</span>
                  {node.label}
                </span>
              ))}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
