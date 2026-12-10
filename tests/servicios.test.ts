import { afterEach, describe, expect, it, vi } from "vitest";
import { crearEquipo, obtenerHeroe, obtenerHeroes } from "../apps/web/lib/servicios";

const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

const voltaria = {
  id: 1,
  nombre: "Voltaria",
  rol: "Vanguardia",
  coste: 18,
  fuerza: 45,
  inteligencia: 50,
  velocidad: 40,
};

function json(cuerpo: unknown, status = 200) {
  return new Response(JSON.stringify(cuerpo), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function simularFetch(respuesta: Response | Error) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const falso = vi.fn((url: string, init?: RequestInit) =>
    respuesta instanceof Error ? Promise.reject(respuesta) : Promise.resolve(respuesta),
  );
  vi.stubGlobal("fetch", falso);
  return falso;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("obtenerHeroes", () => {
  it("pide GET /heroes?pagina=N y devuelve la página recibida", async () => {
    const pagina = {
      count: 18,
      next: API + "/heroes?pagina=2",
      previous: null,
      results: [voltaria],
    };
    const falso = simularFetch(json(pagina));
    await expect(obtenerHeroes(1)).resolves.toEqual(pagina);
    expect(falso.mock.calls[0][0]).toBe(API + "/heroes?pagina=1");
  });
});

describe("obtenerHeroe", () => {
  it("pide GET /heroes/{id} y devuelve el héroe", async () => {
    const falso = simularFetch(json(voltaria));
    await expect(obtenerHeroe(1)).resolves.toMatchObject({ nombre: "Voltaria" });
    expect(falso.mock.calls[0][0]).toBe(API + "/heroes/1");
  });

  it("un id inexistente rechaza con el mensaje de la API y status 404", async () => {
    simularFetch(json({ error: { codigo: "HTTP_404", mensaje: "Recurso inexistente" } }, 404));
    await expect(obtenerHeroe(73)).rejects.toMatchObject({
      message: "Recurso inexistente",
      status: 404,
    });
  });

  it("un fallo de red rechaza con un Error sin status", async () => {
    simularFetch(new TypeError("Failed to fetch"));
    const error = await obtenerHeroe(1).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(Error);
    expect(error).not.toHaveProperty("status");
  });

  it("una respuesta con otra forma rechaza con «Respuesta inválida» sin status", async () => {
    simularFetch(json({ id: 1, nombre: 42 }));
    const error = await obtenerHeroe(1).catch((e: unknown) => e);
    expect(error).toMatchObject({ message: "Respuesta inválida" });
    expect(error).not.toHaveProperty("status");
  });
});

describe("crearEquipo", () => {
  const equipo = {
    id: 10,
    usuarioId: 3,
    nombre: "Mi equipo",
    integrantes: [1, 2, 3],
    coste: 75,
    potencia: 184,
    roles: ["Vanguardia", "Control", "Soporte"],
  };

  it("envía POST /equipos con JSON, Content-Type y Authorization", async () => {
    const falso = simularFetch(json(equipo, 201));
    const datos = { nombre: "Mi equipo", integrantes: [1, 2, 3] };
    await expect(crearEquipo("token-prueba", datos)).resolves.toEqual(equipo);
    const [url, init] = falso.mock.calls[0];
    expect(url).toBe(API + "/equipos");
    expect(init?.method).toBe("POST");
    expect(init?.headers).toMatchObject({
      "Content-Type": "application/json",
      Authorization: "Bearer token-prueba",
    });
    expect(JSON.parse(String(init?.body))).toEqual(datos);
  });

  it("sin token válido rechaza con status 401", async () => {
    simularFetch(json({ error: { codigo: "HTTP_401", mensaje: "Inicia sesión" } }, 401));
    await expect(crearEquipo("", { nombre: "Mi equipo", integrantes: [1] })).rejects.toMatchObject({
      message: "Inicia sesión",
      status: 401,
    });
  });
});
