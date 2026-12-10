import { afterEach, describe, expect, it, vi } from "vitest";
import { crearEquipo } from "../apps/web/lib/equipos";
import { describirError, ErrorFormato, ErrorHttp, ErrorRed } from "../apps/web/lib/http";
import { esEquipo, interpretarEquipo } from "../apps/web/lib/respuestaEquipo";

const e = {
  id: 83,
  usuarioId: 8,
  nombre: "Guardia",
  integrantes: [2, 4],
  coste: 70,
  potencia: 150,
  roles: ["Control"],
};

describe("esEquipo e interpretarEquipo", () => {
  it("un equipo válido se conserva en el resultado", () => {
    expect(esEquipo(e)).toBe(true);
    expect(interpretarEquipo(e)).toEqual({ ok: true, equipo: e });
  });

  it.each([
    ["null", null],
    ["objeto vacío", {}],
    ["id 0", { ...e, id: 0 }],
    ["id como texto", { ...e, id: "83" }],
    ["usuarioId como texto", { ...e, usuarioId: "8" }],
    ["usuarioId decimal", { ...e, usuarioId: 8.5 }],
    ["nombre numérico", { ...e, nombre: 8 }],
    ["integrantes como texto", { ...e, integrantes: ["2"] }],
    ["integrante negativo", { ...e, integrantes: [-2] }],
    ["coste NaN", { ...e, coste: NaN }],
    ["coste Infinity", { ...e, coste: Infinity }],
    ["potencia negativa", { ...e, potencia: -1 }],
    ["roles numéricos", { ...e, roles: [7] }],
    ["sin roles", { ...e, roles: undefined }],
  ])("rechaza %s", (_, valor) => {
    expect(esEquipo(valor)).toBe(false);
    expect(interpretarEquipo(valor)).toEqual({ ok: false, error: "Respuesta inválida" });
  });

  it("coste y potencia 0 son válidos (no negativos)", () => {
    expect(esEquipo({ ...e, coste: 0, potencia: 0 })).toBe(true);
  });
});

describe("crearEquipo valida el JSON antes de devolverlo", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const responder = (cuerpo: unknown, status = 201) =>
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response(JSON.stringify(cuerpo), { status }))),
    );
  const datos = { nombre: "Guardia", integrantes: [2, 4] };

  it("con id como texto rechaza con ErrorFormato, sin status", async () => {
    responder({ ...e, id: "83" });
    const error = await crearEquipo("t", datos).catch((x: unknown) => x);
    expect(error).toBeInstanceOf(ErrorFormato);
    expect(error).toMatchObject({ message: "Respuesta inválida" });
    expect(error).not.toHaveProperty("status");
  });

  it("un rechazo HTTP es ErrorHttp con status, no ErrorFormato", async () => {
    responder({ error: { codigo: "HTTP_401", mensaje: "Inicia sesión" } }, 401);
    const error = await crearEquipo("t", datos).catch((x: unknown) => x);
    expect(error).toBeInstanceOf(ErrorHttp);
    expect(error).not.toBeInstanceOf(ErrorFormato);
    expect(error).toMatchObject({ status: 401 });
  });

  it("un fallo de red es ErrorRed", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))),
    );
    await expect(crearEquipo("t", datos)).rejects.toBeInstanceOf(ErrorRed);
  });

  it("describirError explica cada tipo de fallo de forma distinta", () => {
    expect(describirError(new ErrorHttp("Inicia sesión", 401))).toBe("401 · Inicia sesión");
    expect(describirError(new ErrorFormato())).toContain("formato inesperado");
    expect(describirError(new ErrorRed())).toContain("Revisa tu conexión");
  });
});
