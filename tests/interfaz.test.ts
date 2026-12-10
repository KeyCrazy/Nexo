import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const web = fileURLToPath(new URL("../apps/web/", import.meta.url));
const leer = (ruta: string) => readFileSync(join(web, ruta), "utf8");

function archivosTsx(carpeta: string): string[] {
  return readdirSync(join(web, carpeta)).flatMap((nombre) => {
    const ruta = join(carpeta, nombre);
    if (statSync(join(web, ruta)).isDirectory()) return archivosTsx(ruta);
    return ruta.endsWith(".tsx") ? [ruta] : [];
  });
}

describe("interfaz final de apps/web (referencia /ejemplos/nexo/)", () => {
  it("no quedan marcadores <Pendiente> ni el esqueleto temporal", () => {
    expect(existsSync(join(web, "components/Pendiente.tsx"))).toBe(false);
    expect(existsSync(join(web, "app/esqueleto.css"))).toBe(false);
    for (const ruta of [...archivosTsx("app"), ...archivosTsx("components")]) {
      expect(leer(ruta), ruta).not.toMatch(/<Pendiente|esqueleto\.css/);
    }
  });

  it("las cuatro imágenes de la referencia están en public/imagenes/nexo", () => {
    for (const nombre of ["guardianes", "ciudad-misiones", "agentes", "cuerpos-completos"]) {
      const ruta = join(web, "public/imagenes/nexo", nombre + ".png");
      expect(existsSync(ruta), nombre).toBe(true);
      // Firma PNG: los archivos no son páginas de error guardadas con otro nombre.
      expect(readFileSync(ruta).subarray(1, 4).toString()).toBe("PNG");
    }
  });

  it("nexo.css se carga tras globals.css y usa las fuentes de next/font", () => {
    const layout = leer("app/layout.tsx");
    expect(layout.indexOf('import "./globals.css"')).toBeLessThan(
      layout.indexOf('import "./nexo.css"'),
    );
    const css = leer("app/nexo.css");
    expect(css).not.toMatch(/@import|fonts\.googleapis/);
    expect(css).not.toMatch(/DM Sans|Space Grotesk/);
    expect(css).toContain("var(--nexo-lima-300)");
  });

  it("la portada usa next/image con preload y el briefing es un <dialog> modal", () => {
    const portada = leer("components/ImagenPortada.tsx");
    expect(portada).toMatch(/from "next\/image"/);
    expect(portada).toMatch(/\bpreload\b/);
    expect(portada).toMatch(/sizes=/);
    const briefing = leer("components/BriefingDialogo.tsx");
    expect(briefing).toMatch(/<dialog/);
    expect(briefing).toMatch(/showModal\(\)/);
    expect(briefing).toMatch(/onCancel/);
    expect(briefing).toMatch(/origen\?\.focus\(\)/);
  });
});
