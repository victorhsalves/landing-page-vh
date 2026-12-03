import type { PointerEvent } from "react";
import { useRef } from "react";
import { useReducedMotion } from "../../../shared/hooks/use-reduced-motion";
import type { Dictionary, ProjectItem } from "../content/types";
import { ExternalIcon } from "./external-icon";

interface ProjectCardProps {
  project: ProjectItem;
  copy: Dictionary["projects"];
}

export function ProjectCard({ project, copy }: ProjectCardProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    const element = ref.current;
    if (!element || reduced) return;
    const rect = element.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.setProperty("--rx", `${(-py * 10).toFixed(2)}deg`);
    element.style.setProperty("--ry", `${(px * 12).toFixed(2)}deg`);
  };

  const reset = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={ref}
      className="project-card"
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      <div className="project-card__top">
        {project.url || project.repoUrl ? null : (
          <span className="badge badge--muted">{copy.comingSoon}</span>
        )}
      </div>
      <h3 className="project-card__name">{project.name}</h3>
      <p className="project-card__description">{project.description}</p>
      <ul className="chips chips--small">
        {project.stack.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>
      {project.url || project.repoUrl ? (
        <div className="project-card__links">
          {project.url ? (
            <a
              className="project-card__link"
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
            >
              {copy.visit}
              <ExternalIcon className="project-card__link-icon" />
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              className="project-card__link"
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer noopener"
            >
              {copy.repository}
              <ExternalIcon className="project-card__link-icon" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
