import { useEffect, useState } from "react";
import { useInView } from "../../../shared/hooks/use-in-view";
import { useReducedMotion } from "../../../shared/hooks/use-reduced-motion";
import type { Dictionary, Metric } from "../content/types";
import { Reveal } from "./reveal";

const COUNT_DURATION_MS = 1600;

interface MetricsProps {
  copy: Dictionary["metrics"];
}

function CountUp({ metric }: { metric: Metric }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.6 });
  const { from, to, suffix } = metric;
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(to);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_DURATION_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(from + (to - from) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, from, to, reduced]);

  return (
    <span ref={ref} className="metric__value">
      {reduced ? to : value}
      {suffix}
    </span>
  );
}

export function Metrics({ copy }: MetricsProps) {
  return (
    <section
      id="metrics"
      className="section metrics"
      aria-labelledby="metrics-title"
    >
      <div className="container">
        <Reveal>
          <h2 id="metrics-title" className="metrics__title">
            {copy.title}
          </h2>
        </Reveal>
        <ul className="metrics__grid">
          {copy.items.map((metric, index) => (
            <li key={metric.label}>
              <Reveal delay={index * 90} className="metric">
                <CountUp metric={metric} />
                <span className="metric__label">{metric.label}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
