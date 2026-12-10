import { describe, expect, it } from "vitest";
import { filtrarHeroes } from "../packages/dominio/filtrar";
import { reclutar, sumarCreditos } from "../packages/dominio/reclutar";
import { equipoReducer } from "../packages/dominio/equipoReducer";
import { serializarFiltros } from "../packages/dominio/filtros";
import type { Heroe } from "../packages/dominio/tipos";

const heroe = (id: number, nombre: string): Heroe => ({
  id,
  nombre,
  rol: "Vanguardia",
  coste: 20,
  fuerza: 50,
  inteligencia: 50,
  velocidad: 50,
});

const bruma = heroe(1, "Bruma");
const voltaria = heroe(2, "Voltaria");

describe("filtrarHeroes", () => {
  it("encuentra sin distinguir mayúsculas", () => {
    expect(filtrarHeroes([bruma, voltaria], "BRUMA")).toEqual([bruma]);
  });
  it("una búsqueda vacía conserva todos", () => {
    expect(filtrarHeroes([bruma, voltaria], "")).toHaveLength(2);
  });
});

describe("reclutar", () => {
  it("no muta el equipo original", () => {
    const equipo = Object.freeze([bruma]) as Heroe[];
    expect(reclutar(equipo, voltaria)).toEqual([bruma, voltaria]);
    expect(equipo).toEqual([bruma]);
  });
  it("no admite duplicados", () => {
    expect(reclutar([bruma], bruma)).toEqual([bruma]);
  });
  it("sumarCreditos usa rest", () => {
    expect(sumarCreditos(20, 30, 40)).toBe(90);
  });
});

describe("equipoReducer", () => {
  it("rechaza un quinto id", () => {
    expect(equipoReducer([1, 2, 3, 4], { tipo: "añadir", id: 5 })).toEqual([1, 2, 3, 4]);
  });
});

describe("serializarFiltros", () => {
  it("conserva ñ, espacios y &", () => {
    const params = new URLSearchParams(serializarFiltros("Ñandú & Co", "Soporte"));
    expect(params.get("nombre")).toBe("Ñandú & Co");
    expect(params.get("rol")).toBe("Soporte");
  });
});
