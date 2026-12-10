import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Lector mínimo de CSS para los tokens: reglas «selector { declaraciones }» sin anidar.
type Regla = { selector: string; declaraciones: Record<string, string> };

function leerCss(ruta: string): Regla[] {
  const css = readFileSync(new URL(`../${ruta}`, import.meta.url), "utf8").replace(
    /\/\*[\s\S]*?\*\//g,
    "",
  );
  return leerCssTexto(css);
}

function leerCssTexto(css: string): Regla[] {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, cuerpo]) => ({
    selector: selector.split(";").pop()!.trim(), // sin los @import previos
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

describe("packages/estilos/escalas.css", () => {
  const reglas = leerCss("packages/estilos/escalas.css");
  const raiz = reglas[0]?.declaraciones ?? {};
  const rem = (valor: string) => Number(/^([\d.]+)rem$/.exec(valor)?.[1]) * 16;

  it("solo declara variables en :root", () => {
    expect(reglas.map((r) => r.selector)).toEqual([":root"]);
    expect(Object.keys(raiz)).toHaveLength(31);
  });

  it("texto y espacios van en rem, con la conversión px / 16 correcta", () => {
    const escalas = Object.entries(raiz).filter(([k]) => /^--(texto|espacio)-/.test(k));
    for (const [nombre, valor] of escalas) expect(valor, nombre).not.toMatch(/px/);
    expect(rem(raiz["--texto-xs"])).toBe(11);
    expect(rem(raiz["--texto-sm"])).toBe(13);
    expect(rem(raiz["--texto-lg"])).toBe(24);
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => rem(raiz[`--espacio-${n}`]))).toEqual([
      4, 8, 12, 16, 24, 32, 48, 64, 80,
    ]);
  });

  it("los títulos son fluidos con clamp(mínimo, preferido, máximo)", () => {
    expect(raiz["--texto-titulo"]).toBe("clamp(1.875rem, 3vw, 2.625rem)");
    expect(raiz["--texto-display"]).toBe("clamp(3.25rem, 6vw, 5.25rem)");
  });

  it("radios, sombras, ancho y movimiento", () => {
    expect(raiz).toMatchObject({
      "--radio-md": "8px",
      "--radio-pildora": "999px",
      "--sombra-elevada": "0 12px 28px #0004",
      "--ancho-maximo": "1440px",
      "--duracion-rapida": "180ms",
      "--curva-nexo": "cubic-bezier(0.22, 1, 0.36, 1)",
    });
  });
});

describe("packages/estilos/base.css", () => {
  const css = readFileSync(
    new URL("../packages/estilos/base.css", import.meta.url),
    "utf8",
  ).replace(/\/\*[\s\S]*?\*\//g, "");
  const media = "@media (prefers-reduced-motion: reduce)";
  const inicioMedia = css.indexOf(media);
  // Reglas fuera del @media (leerCss no anida, así que se separa a mano).
  const fuera = leerCssTexto(css.slice(0, inicioMedia));
  const dentro = leerCssTexto(css.slice(inicioMedia + media.length).replace(/^\s*\{/, ""));
  const regla = (selector: string) =>
    fuera.find((r) => r.selector.split(/\s*,\s*/).includes(selector))?.declaraciones ?? {};

  it("body, títulos y foco usan tokens", () => {
    expect(regla("body")).toEqual({
      margin: "0",
      background: "var(--color-fondo)",
      color: "var(--color-texto)",
      "font-family": "var(--fuente-texto)",
      "font-size": "var(--texto-base)",
      "line-height": "var(--altura-linea)",
    });
    expect(regla("h2")).toMatchObject({
      "font-family": "var(--fuente-titulo)",
      "font-weight": "500",
    });
    expect(regla(":focus-visible")).toEqual({
      outline: "2px solid var(--color-foco)",
      "outline-offset": "var(--espacio-1)",
    });
  });

  it("botón primario con acento, hover y transición con tokens", () => {
    expect(regla(".boton-primario")).toMatchObject({
      background: "var(--color-acento)",
      color: "var(--color-sobre-acento)",
      "border-radius": "var(--radio-md)",
    });
    expect(regla(".boton-primario").transition).toContain("var(--duracion-rapida)");
    expect(regla(".boton-primario:hover").background).toBe("var(--color-acento-hover)");
  });

  it("ningún color ni tamaño de letra escrito a mano", () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/i);
    for (const { declaraciones } of fuera) {
      if (declaraciones["font-size"]) expect(declaraciones["font-size"]).toMatch(/^var\(--texto-/);
    }
  });

  it("con movimiento reducido no hay animaciones ni transiciones", () => {
    expect(dentro[0]?.selector.replace(/\s+/g, " ")).toBe("*, *::before, *::after");
    expect(dentro[0]?.declaraciones).toEqual({
      animation: "none !important",
      transition: "none !important",
    });
  });
});

describe("apps/web/app/globals.css", () => {
  const css = readFileSync(new URL("../apps/web/app/globals.css", import.meta.url), "utf8");
  const raiz = leerCss("apps/web/app/globals.css").find((r) => r.selector === ":root");

  it("importa los cuatro archivos compartidos en orden, antes de cualquier regla", () => {
    const imports = [...css.matchAll(/@import "([^"]+)";/g)].map((m) => m[1]);
    expect(imports).toEqual(
      ["primitivos", "escalas", "semanticos", "base"].map(
        (n) => `../../../packages/estilos/${n}.css`,
      ),
    );
    expect(css.lastIndexOf("@import")).toBeLessThan(css.indexOf("{"));
  });

  it("las fuentes usan las variables de next/font con respaldo y no redefine colores", () => {
    expect(raiz?.declaraciones["--nexo-fuente-texto"]).toBe(
      "var(--fuente-dm-sans), system-ui, sans-serif",
    );
    expect(raiz?.declaraciones["--nexo-fuente-titulo"]).toBe(
      "var(--fuente-space-grotesk), system-ui, sans-serif",
    );
    expect(Object.keys(raiz?.declaraciones ?? {}).some((k) => k.startsWith("--color-"))).toBe(
      false,
    );
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/i);
  });
});

describe("apps/web/components/TarjetaHeroe.module.css", () => {
  const ruta = "apps/web/components/TarjetaHeroe.module.css";
  const css = readFileSync(new URL(`../${ruta}`, import.meta.url), "utf8");
  const reglas = leerCss(ruta);
  const regla = (s: string) => reglas.find((r) => r.selector === s)?.declaraciones ?? {};

  it("tarjeta, hover y selección con tokens", () => {
    expect(regla(".tarjeta")).toMatchObject({
      background: "var(--color-superficie)",
      border: "1px solid var(--color-borde)",
      "border-radius": "var(--radio-lg)",
      overflow: "hidden",
    });
    expect(regla(".tarjeta").transition).toContain("var(--duracion-media) var(--curva-nexo)");
    expect(regla(".seleccionada")).toEqual({
      "border-color": "var(--color-acento)",
      background: "var(--color-superficie-activa)",
    });
  });

  it("sin colores, tamaños de letra ni espacios escritos a mano", () => {
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/i);
    for (const { declaraciones } of reglas) {
      for (const [propiedad, valor] of Object.entries(declaraciones)) {
        if (propiedad === "font-size") expect(valor).toMatch(/^var\(--texto-/);
        if (/^(padding|margin|gap)/.test(propiedad)) expect(valor).not.toMatch(/\d(px|rem|em)\b/);
      }
    }
  });

  it("con movimiento reducido la tarjeta no se desplaza", () => {
    expect(css).toMatch(
      /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.tarjeta:hover\s*\{\s*transform: none;/,
    );
  });
});
