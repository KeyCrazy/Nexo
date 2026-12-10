import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contraste, cumpleAA, luminancia } from "../packages/estilos/contraste";

// Lee los valores reales de primitivos.css: si alguien cambia un token y rompe el
// contraste, estas pruebas fallan.
const css = readFileSync(new URL("../packages/estilos/primitivos.css", import.meta.url), "utf8");
const primitivo = (nombre: string): string => {
  const valor = new RegExp(`${nombre}:\\s*(#[0-9a-f]{6})`, "i").exec(css)?.[1];
  if (!valor) throw new Error(`Falta ${nombre} en primitivos.css`);
  return valor;
};

// Tokens semánticos → primitivos (semanticos.css).
const color = {
  fondo: primitivo("--nexo-tinta-900"),
  superficie: primitivo("--nexo-pino-800"),
  borde: primitivo("--nexo-pino-500"),
  bordeFuerte: primitivo("--nexo-salvia-400"),
  texto: primitivo("--nexo-niebla-50"),
  textoSuave: primitivo("--nexo-niebla-200"),
  textoTenue: primitivo("--nexo-niebla-300"),
  acento: primitivo("--nexo-lima-300"),
  sobreAcento: primitivo("--nexo-musgo-950"),
  oro: primitivo("--nexo-oro-300"),
  textoPeligro: primitivo("--nexo-coral-200"),
};

describe("contraste WCAG", () => {
  it("negro sobre blanco da 21 en cualquier orden", () => {
    expect(contraste("#000000", "#ffffff")).toBe(21);
    expect(contraste("#ffffff", "#000000")).toBe(21);
    expect(luminancia("#000000")).toBe(0);
    expect(luminancia("#ffffff")).toBeCloseTo(1, 9);
  });

  it("calcula pares conocidos y acepta mayúsculas", () => {
    expect(contraste("#777777", "#ffffff")).toBe(4.48);
    expect(contraste("#c9ee85", "#0c181a")).toBe(13.82);
    expect(contraste("#142320", "#C9EE85")).toBe(12.43);
  });

  it("distingue texto normal (4.5) y grande (3)", () => {
    expect(cumpleAA("#777777", "#ffffff")).toBe(false);
    expect(cumpleAA("#777777", "#ffffff", true)).toBe(true);
  });

  it.each(["c9ee85", "#c9ee8", "#ggeeff", "#fff", ""])("rechaza «%s»", (malo) => {
    expect(() => contraste(malo, "#000000")).toThrow(Error);
  });
});

describe("paleta NEXO cumple AA", () => {
  it.each([
    ["texto sobre superficie", color.texto, color.superficie],
    ["texto suave sobre superficie", color.textoSuave, color.superficie],
    ["texto tenue sobre superficie", color.textoTenue, color.superficie],
    ["texto sobre fondo", color.texto, color.fondo],
    ["acento (lima) sobre fondo", color.acento, color.fondo],
    ["acento de formación (oro) sobre fondo", color.oro, color.fondo],
    ["texto sobre acento lima", color.sobreAcento, color.acento],
    ["texto sobre acento oro", color.sobreAcento, color.oro],
    ["texto de error sobre superficie", color.textoPeligro, color.superficie],
  ])("%s", (_, texto, fondo) => {
    expect(cumpleAA(texto, fondo)).toBe(true);
  });

  it("el borde suave no sirve para delimitar campos; el borde fuerte sí (3:1)", () => {
    expect(contraste(color.borde, color.fondo)).toBe(1.71);
    expect(contraste(color.borde, color.fondo)).toBeLessThan(3);
    expect(contraste(color.bordeFuerte, color.fondo)).toBeGreaterThanOrEqual(3);
    expect(contraste(color.bordeFuerte, color.superficie)).toBeGreaterThanOrEqual(3);
  });
});
