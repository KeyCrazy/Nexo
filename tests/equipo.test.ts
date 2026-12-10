import { describe, expect, it } from "vitest";
import { equipoReducer, type Accion } from "../packages/dominio/equipoReducer";
import { probarReducer } from "./equipo.contrato";

type AccionLibre = { tipo: string; id?: number };

// probarReducer recibe acciones genéricas; el reducer real tiene acciones tipadas.
const reducerReal = (estado: number[], accion: AccionLibre) =>
  equipoReducer(estado, accion as Accion);

describe("probarReducer con el equipoReducer del paso 10", () => {
  it("acepta la implementación correcta", () => {
    expect(probarReducer(reducerReal)).toBe(true);
  });
});

describe("probarReducer detecta versiones con errores", () => {
  it("rechaza un reducer que añade IDs repetidos", () => {
    const conDuplicados = (estado: number[], accion: AccionLibre) =>
      accion.tipo === "añadir" && estado.length < 4
        ? [...estado, accion.id!]
        : reducerReal(estado, accion);
    expect(probarReducer(conDuplicados)).toBe(false);
  });

  it("rechaza un reducer sin límite de cuatro", () => {
    const sinLimite = (estado: number[], accion: AccionLibre) =>
      accion.tipo === "añadir" && !estado.includes(accion.id!)
        ? [...estado, accion.id!]
        : reducerReal(estado, accion);
    expect(probarReducer(sinLimite)).toBe(false);
  });

  it("rechaza un reducer que muta el array original", () => {
    const mutante = (estado: number[], accion: AccionLibre) => {
      if (accion.tipo === "añadir" && !estado.includes(accion.id!) && estado.length < 4) {
        estado.push(accion.id!);
        return estado;
      }
      return reducerReal(estado, accion);
    };
    expect(probarReducer(mutante)).toBe(false);
  });

  it("rechaza una retirada defectuosa", () => {
    const retiraMal = (estado: number[], accion: AccionLibre) =>
      accion.tipo === "retirar" ? estado.slice(0, -1) : reducerReal(estado, accion);
    expect(probarReducer(retiraMal)).toBe(false);
  });

  it("rechaza un vaciado defectuoso", () => {
    const noVacia = (estado: number[], accion: AccionLibre) =>
      accion.tipo === "vaciar" ? estado : reducerReal(estado, accion);
    expect(probarReducer(noVacia)).toBe(false);
  });

  it("devuelve false si el reducer lanza", () => {
    const lanza = () => {
      throw new Error("roto");
    };
    expect(probarReducer(lanza)).toBe(false);
  });
});
