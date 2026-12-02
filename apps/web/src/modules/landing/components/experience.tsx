import type { Dictionary } from "../content/types";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

interface ExperienceProps {
  copy: Dictionary["experience"];
}

export function Experience({ copy }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          id="experience-title"
        />
        <ol className="timeline">
          {copy.items.map((item, index) => (
            <li
              key={`${item.company}-${item.period}`}
              className="timeline__item"
            >
              <Reveal delay={Math.min(index, 3) * 60}>
                <article className="job">
                  <header className="job__header">
                    <div className="job__identity">
                      <span className={item.logoDark ? "job__logo job__logo--dark" : "job__logo"}>
                        <img src={item.logo} alt="" width="120" height="48" loading="lazy" decoding="async" />
                      </span>
                      <div>
                        <h3 className="job__role">{item.company}</h3>
                        <p className="job__company">{item.role}</p>
                      </div>
                    </div>
                    <div className="job__meta">
                      <span>{item.period}</span>
                      {item.remote ? (
                        <span className="badge">{copy.remote}</span>
                      ) : null}
                    </div>
                  </header>
                  <ul className="job__highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <ul className="chips chips--small">
                    {item.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
