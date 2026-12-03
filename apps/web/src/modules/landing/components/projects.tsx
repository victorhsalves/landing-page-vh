import { useState } from "react";
import type { Dictionary, ProjectItem } from "../content/types";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const PAGE_SIZE = 6;

interface ProjectsProps {
  copy: Dictionary["projects"];
}

function PageChevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d={direction === "left" ? "M14.5 6 8.5 12l6 6" : "M9.5 6l6 6-6 6"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Projects({ copy }: ProjectsProps) {
  const [page, setPage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(copy.items.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const visible = copy.items.slice(
    currentPage * PAGE_SIZE,
    currentPage * PAGE_SIZE + PAGE_SIZE,
  );
  const slots: Array<ProjectItem | null> = Array.from(
    { length: PAGE_SIZE },
    (_, index) => visible[index] ?? null,
  );
  const status = copy.pageStatus
    .replace("{page}", String(currentPage + 1))
    .replace("{pages}", String(pageCount));

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          id="projects-title"
        />
        <Reveal>
          <p className="section__subtitle">{copy.subtitle}</p>
        </Reveal>
        <div className="projects__pager">
          <button
            type="button"
            className="projects__page-button"
            onClick={() => setPage((current) => Math.max(0, current - 1))}
            disabled={currentPage === 0}
            aria-label={copy.previousPage}
          >
            <PageChevron direction="left" />
          </button>
          <div className="projects__grid">
            {slots.map((project, index) =>
              project ? (
                <ProjectCard key={project.name} project={project} copy={copy} />
              ) : (
                <div
                  key={`empty-${currentPage}-${index}`}
                  className="projects__slot"
                  aria-hidden="true"
                />
              ),
            )}
          </div>
          <button
            type="button"
            className="projects__page-button"
            onClick={() =>
              setPage((current) => Math.min(pageCount - 1, current + 1))
            }
            disabled={currentPage === pageCount - 1}
            aria-label={copy.nextPage}
          >
            <PageChevron direction="right" />
          </button>
        </div>
        <p className="projects__page-status" aria-live="polite">
          {status}
        </p>
      </div>
    </section>
  );
}
