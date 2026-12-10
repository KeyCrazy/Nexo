import { afterEach, describe, expect, it, vi } from "vitest";
import { asignarEquipo, consultarMision, ErrorGraphql } from "../apps/web/lib/consultas";
import { describirError, ErrorFormato, ErrorHttp, ErrorRed } from "../apps/web/lib/http";

const URL_GRAPHQL = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2/graphql";
const mision = {
  nombre: "Misión de prueba",
  lugar: { nombre: "Puerto" },
  heroes: [{ id: 37, nombre: "Raíz", rol: "Control" }],
};
const asignacion = { id: 83, equipoId: 71, misionId: 2 };

function responder(cuerpo: unknown, status = 200) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const falso = vi.fn((url: string, init?: RequestInit) =>
    Promise.resolve(new Response(JSON.stringify(cuerpo), { status })),
  );
  vi.stubGlobal("fetch", falso);
  return falso;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("consultarMision", () => {
  it("envía POST /graphql con la consulta y la variable id, y devuelve data.mision", async () => {
    const falso = responder({ data: { mision } });
    await expect(consultarMision(2)).resolves.toEqual(mision);
    const [url, init] = falso.mock.calls[0];
    expect(url).toBe(URL_GRAPHQL);
    expect(init?.method).toBe("POST");
    expect(init?.headers).toMatchObject({ "Content-Type": "application/json" });
    const cuerpo = JSON.parse(String(init?.body));
    expect(cuerpo.variables).toEqual({ id: 2 });
    expect(cuerpo.query).toContain("$id: Int!");
    expect(cuerpo.query.replace(/\s+/g, " ")).toContain(
      "lugar { nombre } heroes { id nombre rol }",
    );
  });

  it("la consulta pública no envía Authorization", async () => {
    const falso = responder({ data: { mision } });
    await consultarMision(2);
    expect(falso.mock.calls[0][1]?.headers).not.toHaveProperty("Authorization");
  });
});

describe("asignarEquipo", () => {
  it("envía la mutación con input y Bearer token, y devuelve data.asignarEquipo", async () => {
    const falso = responder({ data: { asignarEquipo: asignacion } });
    await expect(asignarEquipo("token-prueba", { equipoId: 71, misionId: 2 })).resolves.toEqual(
      asignacion,
    );
    const [, init] = falso.mock.calls[0];
    expect(init?.headers).toMatchObject({ Authorization: "Bearer token-prueba" });
    const cuerpo = JSON.parse(String(init?.body));
    expect(cuerpo.variables).toEqual({ input: { equipoId: 71, misionId: 2 } });
    expect(cuerpo.query).toContain("$input: AsignarInput!");
  });
});

describe("errores", () => {
  const operaciones = [
    ["consultarMision", () => consultarMision(2)],
    ["asignarEquipo", () => asignarEquipo("token-prueba", { equipoId: 71, misionId: 2 })],
  ] as const;

  it.each(operaciones)("%s: HTTP 200 con errors rechaza con su mensaje", async (_, operacion) => {
    responder({ errors: [{ message: "Sin permiso" }] });
    const error = await operacion().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ErrorGraphql);
    expect((error as Error).message).toContain("Sin permiso");
  });

  it.each(operaciones)("%s: HTTP 503 rechaza con status", async (_, operacion) => {
    responder({}, 503);
    await expect(operacion()).rejects.toBeInstanceOf(ErrorHttp);
  });

  it.each(operaciones)("%s: un fallo de red rechaza", async (_, operacion) => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new TypeError("red"))),
    );
    await expect(operacion()).rejects.toBeInstanceOf(ErrorRed);
  });

  it("conserva el status de extensions (misión inexistente → 404)", async () => {
    responder({
      errors: [{ message: "Misión inexistente", extensions: { status: 404 } }],
      data: { mision: null },
    });
    const error = await consultarMision(999).catch((e: unknown) => e);
    expect(error).toMatchObject({ message: "Misión inexistente", status: 404 });
    expect(describirError(error)).toBe("404 · GraphQL: Misión inexistente");
  });

  it("data con otra forma rechaza con ErrorFormato", async () => {
    responder({ data: { mision: { nombre: "Sin lugar" } } });
    await expect(consultarMision(2)).rejects.toBeInstanceOf(ErrorFormato);
  });
});
