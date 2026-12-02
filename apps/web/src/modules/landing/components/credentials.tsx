import type { Dictionary } from "../content/types";
import { Reveal } from "./reveal";

interface CredentialsProps {
  copy: Dictionary["credentials"];
}

export function Credentials({ copy }: CredentialsProps) {
  return (
    <section
      className="section section--tight"
      aria-label={copy.education.title}
    >
      <div className="container credentials__grid">
        <Reveal className="panel">
          <h3>{copy.education.title}</h3>
          <p className="panel__strong">{copy.education.school}</p>
          <p>{copy.education.degree}</p>
          <p className="panel__muted">{copy.education.period}</p>
        </Reveal>

        <Reveal delay={100} className="panel">
          <h3>{copy.languages.title}</h3>
          <ul className="list-plain">
            {copy.languages.items.map((language) => (
              <li key={language.name}>
                <span className="panel__strong">{language.name}</span>
                <span className="panel__muted"> · {language.level}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200} className="panel">
          <h3>{copy.certifications.title}</h3>
          <p>{copy.certifications.publication}</p>
          <ul className="list-plain">
            {copy.certifications.items.map((item) => (
              <li key={item} className="panel__muted">
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
