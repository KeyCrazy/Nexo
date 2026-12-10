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

describe("packages/estilos/semanticos.css", () => {
  const reglas = leerCss("packages/estilos/semanticos.css");
  const raiz = reglas.find((r) => r.selector === ":root")?.declaraciones ?? {};
  const formacion = reglas.find((r) => r.selector === ".tema-formacion")?.declaraciones ?? {};
  const primitivos = leerCss("packages/estilos/primitivos.css")[0].declaraciones;

  it("cada token semántico apunta con var() a un primitivo que existe", () => {
    expect(Object.keys(raiz)).toHaveLength(18);
    for (const [nombre, valor] of Object.entries(raiz)) {
      const destino = /^var\((--nexo-[\w-]+)\)$/.exec(valor)?.[1];
      expect(destino, nombre).toBeDefined();
      expect(primitivos[destino!], `${nombre} → ${destino}`).toBeDefined();
    }
    expect(raiz["--color-fondo"]).toBe("var(--nexo-tinta-900)");
    expect(raiz["--color-texto"]).toBe("var(--nexo-niebla-50)");
    expect(raiz["--color-borde-fuerte"]).toBe("var(--nexo-salvia-400)");
    expect(raiz["--color-acento"]).toBe("var(--nexo-lima-300)");
  });

  it("el tema de formación solo cambia acento, hover y foco a dorado", () => {
    expect(formacion).toEqual({
      "--color-acento": "var(--nexo-oro-300)",
      "--color-acento-hover": "var(--nexo-oro-200)",
      "--color-foco": "var(--nexo-oro-200)",
    });
  });

  it("no escribe colores a mano", () => {
    const valores = reglas.flatMap((r) => Object.values(r.declaraciones));
    for (const valor of valores) {
      expect(valor).not.toMatch(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/i);
    }
  });
});
