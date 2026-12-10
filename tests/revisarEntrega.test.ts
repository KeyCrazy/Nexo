import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { revisarEntrega, type Evidencia } from "../packages/dominio/revisarEntrega";
import { leerIndice, rutasCitadas } from "../scripts/indiceEvidencias";

const base: Evidencia[] = Array.from({ length: 29 }, (_, i) => ({
  paso: i + 1,
  ruta: `src/paso${i + 1}.ts`,
  simbolo: "funcion",
  prueba: "npm test",
}));

describe("revisarEntrega", () => {
  it("29 evidencias completas producen lista true", () => {
    expect(revisarEntrega(base)).toEqual({ lista: true, faltantes: [] });
  });

  it("detecta pasos ausentes, ordenados", () => {
    const sinAlgunos = base.filter((e) => ![19, 12].includes(e.paso)).reverse();
    expect(revisarEntrega(sinAlgunos)).toEqual({ lista: false, faltantes: [12, 19] });
  });

  it("un paso duplicado queda pendiente", () => {
    expect(revisarEntrega([...base, base[11]])).toEqual({ lista: false, faltantes: [12] });
  });

  it("campos vacíos o con solo espacios dejan el paso pendiente", () => {
    const vacios = base.map((e) => {
      if (e.paso === 3) return { ...e, ruta: "" };
      if (e.paso === 7) return { ...e, simbolo: "\t " };
      if (e.paso === 29) return { ...e, prueba: "  " };
      return e;
    });
    expect(revisarEntrega(vacios)).toEqual({ lista: false, faltantes: [3, 7, 29] });
  });

  it("ignora pasos fuera de 1–29", () => {
    const extra = [...base, { ...base[0], paso: 0 }, { ...base[0], paso: 30 }];
    expect(revisarEntrega(extra)).toEqual({ lista: true, faltantes: [] });
  });

  it("sin evidencias faltan los 29 pasos", () => {
    expect(revisarEntrega([])).toEqual({
      lista: false,
      faltantes: Array.from({ length: 29 }, (_, i) => i + 1),
    });
  });

  it("no modifica la entrada", () => {
    const copia = structuredClone(base);
    revisarEntrega(base);
    expect(base).toEqual(copia);
  });
});

describe("índice real de docs/evidencias.md", () => {
  const raiz = new URL("../", import.meta.url);
  const evidencias = leerIndice(readFileSync(new URL("docs/evidencias.md", raiz), "utf8"));

  it("tiene los 29 pasos completos y sin duplicados", () => {
    expect(evidencias).toHaveLength(29);
    expect(revisarEntrega(evidencias)).toEqual({ lista: true, faltantes: [] });
  });

  it("cada ruta y cada archivo citado en la prueba existen", () => {
    const inexistentes = evidencias.flatMap((e) =>
      [e.ruta, ...rutasCitadas(e.prueba)].filter((ruta) => !existsSync(new URL(ruta, raiz))),
    );
    expect(inexistentes).toEqual([]);
  });
});

describe("leerIndice", () => {
  it("lee la tabla y quita las comillas invertidas", () => {
    const md = [
      "# X",
      "## Índice de entrega",
      "",
      "| Paso | Tema | Ruta | Símbolo | Prueba |",
      "| --- | --- | --- | --- | --- |",
      "| 1 | Tema | `a/b.ts` | `f` | `tests/a.test.ts` |",
      "",
      "| 2 | fuera | x | y | z |",
    ].join("\n");
    expect(leerIndice(md)).toEqual([
      { paso: 1, ruta: "a/b.ts", simbolo: "f", prueba: "`tests/a.test.ts`" },
    ]);
  });

  it("sin el título devuelve []", () => {
    expect(leerIndice("| 1 | a | b | c | d |")).toEqual([]);
  });
});
