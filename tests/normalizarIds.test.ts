import { describe, expect, it } from "vitest";
import { importarSeleccion, normalizarIds } from "../packages/dominio/normalizarIds";

// Propuesta original de la IA, para demostrar qué requisitos incumple.
const propuestaIa = (valor: unknown[]) => valor.map(Number).filter(Boolean);

describe("normalizarIds", () => {
  it("conserva solo enteros positivos, sin duplicados y en orden", () => {
    const v = Object.freeze([2, "2", 0, -3, 1.5, true, NaN, 2, 9]);
    expect(normalizarIds(v)).toEqual([2, 9]);
  });

  it("devuelve [] si no recibe un array", () => {
    expect(normalizarIds(null)).toEqual([]);
    expect(normalizarIds(undefined)).toEqual([]);
    expect(normalizarIds({})).toEqual([]);
    expect(normalizarIds("1,2")).toEqual([]);
  });

  it("elimina duplicados conservando la primera aparición", () => {
    expect(normalizarIds([7, 3, 7, 4])).toEqual([7, 3, 4, 99]);
  });

  it("no convierte strings ni booleanos", () => {
    expect(normalizarIds(["5", true, false, "abc"])).toEqual([]);
  });

  it("descarta Infinity, objetos y números en caja", () => {
    expect(normalizarIds([Infinity, { id: 1 }, [1], 4])).toEqual([4]);
  });

  it("no modifica la entrada", () => {
    const entrada = [3, 3, "x", 1];
    normalizarIds(entrada);
    expect(entrada).toEqual([3, 3, "x", 1]);
  });

  it("la propuesta de IA incumple el contrato", () => {
    expect(propuestaIa([2, "2", 0, -3, 1.5, true, NaN, 2, 9])).toEqual([2, 2, -3, 1.5, 1, 2, 9]);
    expect(() => propuestaIa(null as unknown as unknown[])).toThrow();
  });
});

describe("importarSeleccion", () => {
  it("devuelve los IDs válidos y cuántos descartó", () => {
    expect(importarSeleccion('[1, "2", 1, 3]')).toEqual({ ids: [1, 3], descartados: 2 });
  });

  it("informa del JSON roto en vez de ocultarlo", () => {
    expect(importarSeleccion("[1, 2")).toEqual({ error: "El texto no es JSON válido" });
  });

  it("informa si no es un array", () => {
    expect(importarSeleccion('{"ids":[1]}')).toEqual({
      error: "La selección debe ser un array de IDs",
    });
  });
});
