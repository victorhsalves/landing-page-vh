import type { Dictionary } from "../content/types";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

interface AboutProps {
  copy: Dictionary["about"];
}

export function About({ copy }: AboutProps) {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          id="about-title"
        />
        <div className="about__grid">
          <Reveal className="about__text">
            {copy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
          <Reveal delay={120} className="skills">
            {copy.skills.map((group) => (
              <div key={group.title} className="skills__group">
                <h3>{group.title}</h3>
                <ul className="chips">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
