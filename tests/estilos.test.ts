import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Lector mínimo de CSS para los tokens: reglas «selector { declaraciones }» sin anidar.
type Regla = { selector: string; declaraciones: Record<string, string> };

function leerCss(ruta: string): Regla[] {
  const css = readFileSync(new URL(`../${ruta}`, import.meta.url), "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, cuerpo]) => ({
    selector: selector.trim(),
    declaraciones: Object.fromEntries(
      cuerpo
        .split(";")
        .map((d) => d.trim())
        .filter(Boolean)
        .map((d) => {
          const i = d.indexOf(":");
          return [d.slice(0, i).trim(), d.slice(i + 1).trim()];
        }),
    ),
  }));
}

describe("packages/estilos/primitivos.css", () => {
  const reglas = leerCss("packages/estilos/primitivos.css");
  const raiz = reglas[0]?.declaraciones ?? {};

  it("solo contiene la regla :root con 20 variables", () => {
    expect(reglas.map((r) => r.selector)).toEqual([":root"]);
    expect(Object.keys(raiz)).toHaveLength(20);
  });

  it("los colores son los de la referencia NEXO", () => {
    expect(raiz).toMatchObject({
      "--nexo-tinta-950": "#091416",
      "--nexo-tinta-900": "#0c181a",
      "--nexo-pino-800": "#142426",
      "--nexo-pino-700": "#1a2d2c",
      "--nexo-pino-600": "#203833",
      "--nexo-pino-500": "#304243",
      "--nexo-salvia-400": "#6d897a",
      "--nexo-niebla-300": "#a4b5b3",
      "--nexo-niebla-200": "#c0d0c6",
      "--nexo-niebla-50": "#eef1e8",
      "--nexo-lima-300": "#c9ee85",
      "--nexo-lima-200": "#def4b7",
      "--nexo-lima-100": "#d3efaa",
      "--nexo-musgo-950": "#142320",
      "--nexo-oro-300": "#dfc48a",
      "--nexo-oro-200": "#f3db9f",
      "--nexo-coral-400": "#f19383",
      "--nexo-coral-200": "#ffb5a9",
    });
  });

  it("las tipografías tienen respaldo", () => {
    expect(raiz["--nexo-fuente-texto"]).toBe('"DM Sans", system-ui, sans-serif');
    expect(raiz["--nexo-fuente-titulo"]).toBe('"Space Grotesk", system-ui, sans-serif');
  });
});
