import { describe, expect, it } from "vitest";
import { en } from "./en";
import { pt } from "./pt";

function shape(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.length === 0 ? [] : [shape(value[0])];
  }
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .map(([key, child]) => [key, shape(child)] as const)
        .sort(([a], [b]) => a.localeCompare(b)),
    );
  }
  return typeof value;
}

describe("dicionarios de conteudo", () => {
  it("pt e en tem a mesma estrutura de chaves", () => {
    expect(shape(en)).toEqual(shape(pt));
  });

  it("pt e en tem a mesma quantidade de itens em cada lista", () => {
    expect(en.experience.items).toHaveLength(pt.experience.items.length);
    expect(en.projects.items).toHaveLength(pt.projects.items.length);
    expect(en.metrics.items).toHaveLength(pt.metrics.items.length);
    expect(en.nav.items.map((item) => item.id)).toEqual(
      pt.nav.items.map((item) => item.id),
    );
  });
});
