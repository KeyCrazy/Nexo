import { describe, expect, it } from "vitest";
import { crearPresupuesto } from "../labs/signals/src/presupuesto";

describe("crearPresupuesto", () => {
  it("deriva el saldo disponible tras añadir y retirar", () => {
    const p = crearPresupuesto(100);
    expect(p.disponible.value).toBe(100);
    p.añadir(25);
    p.añadir(30);
    expect(p.disponible.value).toBe(45);
    p.retirar(0);
    expect(p.costes.value).toEqual([30]);
    expect(p.disponible.value).toBe(70);
  });

  it("notifica los cambios a los suscriptores", () => {
    const p = crearPresupuesto(100);
    const vistos: number[] = [];
    const parar = p.disponible.subscribe((v) => vistos.push(v));
    p.añadir(25);
    p.añadir(30);
    parar();
    p.añadir(10);
    expect(vistos).toEqual([100, 75, 45]);
  });

  it("no muta los arrays: cada cambio crea uno nuevo", () => {
    const p = crearPresupuesto(100);
    const original = p.costes.value;
    p.añadir(25);
    const conUno = p.costes.value;
    p.retirar(0);
    expect(original).toEqual([]);
    expect(conUno).toEqual([25]);
    expect(p.costes.value).not.toBe(conUno);
  });

  it("cada llamada crea un presupuesto independiente", () => {
    const a = crearPresupuesto(100);
    const b = crearPresupuesto(80);
    a.añadir(50);
    expect(a.disponible.value).toBe(50);
    expect(b.disponible.value).toBe(80);
    expect(b.costes.value).toEqual([]);
  });

  it("retirar un índice inexistente no cambia nada", () => {
    const p = crearPresupuesto(100);
    p.añadir(20);
    p.retirar(5);
    expect(p.costes.value).toEqual([20]);
  });
});
