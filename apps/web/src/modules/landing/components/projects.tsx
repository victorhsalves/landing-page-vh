import type { Dictionary } from "../content/types";
import { ProjectCard } from "./project-card";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

interface ProjectsProps {
  copy: Dictionary["projects"];
}

export function Projects({ copy }: ProjectsProps) {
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
        <div className="projects__grid">
          {copy.items.map((project, index) => (
            <Reveal key={`${project.name}-${index}`} delay={index * 100}>
              <ProjectCard project={project} copy={copy} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
