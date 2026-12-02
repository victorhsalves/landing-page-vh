import { lazy, Suspense, useRef, type PointerEvent } from "react";
import type { Dictionary } from "../content/types";
import { heroPointer } from "./hero-pointer";
import { Reveal } from "./reveal";

const HeroScene = lazy(() =>
  import("./hero-scene").then((module) => ({ default: module.HeroScene })),
);

interface HeroProps {
  copy: Dictionary["hero"];
  cvFile: string;
}

export function Hero({ copy, cvFile }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const trackPointer = (event: PointerEvent<HTMLElement>) => {
    const bounds = sectionRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width === 0 || bounds.height === 0) return;
    heroPointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    heroPointer.y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
  };

  const releasePointer = () => {
    heroPointer.x = 0;
    heroPointer.y = 0;
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={trackPointer}
      onPointerLeave={releasePointer}
    >
      <div className="hero__scene" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="container hero__content">
        <Reveal>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1 id="hero-title" className="hero__title">
            {copy.titleStart} <em>{copy.titleAccent}</em> {copy.titleEnd}
          </h1>
          <p className="hero__subtitle">{copy.subtitle}</p>
          <div className="actions">
            <a className="button button--primary" href="#projects">
              {copy.primaryCta}
            </a>
            <a className="button button--ghost" href="#contact">
              {copy.contactCta}
            </a>
            <a className="button button--ghost" href={cvFile} download>
              {copy.secondaryCta}
            </a>
          </div>
          <p className="hero__meta">{copy.availability}</p>
        </Reveal>
      </div>

      <a className="hero__scroll" href="#metrics">
        {copy.scroll}
      </a>
    </section>
  );
}
