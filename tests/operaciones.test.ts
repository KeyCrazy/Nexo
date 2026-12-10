import { afterEach, describe, expect, it, vi } from "vitest";
import * as op from "../apps/web/lib/operaciones";

const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
const T = "token-prueba";

const equipo = {
  id: 83,
  usuarioId: 3,
  nombre: "Equipo sur",
  integrantes: [2, 4],
  coste: 40,
  potencia: 120,
  roles: ["Control", "Soporte"],
};
const asignacion = { id: 7, usuarioId: 3, equipoId: 83, misionId: 2 };

function respuesta(cuerpo: unknown, status = 200) {
  if (status === 204) return new Response(null, { status });
  return new Response(JSON.stringify(cuerpo), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function simularFetch(r: Response | Error) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const falso = vi.fn((url: string, init?: RequestInit) =>
    r instanceof Error ? Promise.reject(r) : Promise.resolve(r),
  );
  vi.stubGlobal("fetch", falso);
  return falso;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

// [nombre, llamada, verbo, ruta, cuerpo enviado, respuesta, status]
const casos: [string, () => Promise<unknown>, string, string, unknown, unknown, number][] = [
  ["listarEquipos", () => op.listarEquipos(T), "GET", "/equipos", undefined, [equipo], 200],
  ["obtenerEquipo", () => op.obtenerEquipo(T, 83), "GET", "/equipos/83", undefined, equipo, 200],
  [
    "crearEquipo",
    () => op.crearEquipo(T, { nombre: "Equipo sur", integrantes: [2, 4] }),
    "POST",
    "/equipos",
    { nombre: "Equipo sur", integrantes: [2, 4] },
    equipo,
    201,
  ],
  [
    "reemplazarEquipo",
    () => op.reemplazarEquipo(T, 83, { nombre: "Equipo sur", integrantes: [2, 4] }),
    "PUT",
    "/equipos/83",
    { nombre: "Equipo sur", integrantes: [2, 4] },
    equipo,
    200,
  ],
  [
    "actualizarEquipo",
    () => op.actualizarEquipo(T, 83, { nombre: "Nuevo nombre" }),
    "PATCH",
    "/equipos/83",
    { nombre: "Nuevo nombre" },
    { ...equipo, nombre: "Nuevo nombre" },
    200,
  ],
  [
    "eliminarEquipo",
    () => op.eliminarEquipo(T, 83),
    "DELETE",
    "/equipos/83",
    undefined,
    undefined,
    204,
  ],
  [
    "listarAsignaciones",
    () => op.listarAsignaciones(T),
    "GET",
    "/asignaciones",
    undefined,
    [asignacion],
    200,
  ],
  [
    "obtenerAsignacion",
    () => op.obtenerAsignacion(T, 7),
    "GET",
    "/asignaciones/7",
    undefined,
    asignacion,
    200,
  ],
  [
    "crearAsignacion",
    () => op.crearAsignacion(T, { equipoId: 83, misionId: 2 }),
    "POST",
    "/asignaciones",
    { equipoId: 83, misionId: 2 },
    asignacion,
    201,
  ],
  [
    "reemplazarAsignacion",
    () => op.reemplazarAsignacion(T, 7, { equipoId: 83, misionId: 2 }),
    "PUT",
    "/asignaciones/7",
    { equipoId: 83, misionId: 2 },
    asignacion,
    200,
  ],
  [
    "actualizarAsignacion",
    () => op.actualizarAsignacion(T, 7, { misionId: 3 }),
    "PATCH",
    "/asignaciones/7",
    { misionId: 3 },
    { ...asignacion, misionId: 3 },
    200,
  ],
  [
    "eliminarAsignacion",
    () => op.eliminarAsignacion(T, 7),
    "DELETE",
    "/asignaciones/7",
    undefined,
    undefined,
    204,
  ],
];

describe("los doce métodos REST", () => {
  it.each(casos)("%s usa la URL, el verbo, el token y el cuerpo", async (...caso) => {
    const [, llamar, verbo, ruta, enviado, recibido, status] = caso;
    const falso = simularFetch(respuesta(recibido, status));
    await expect(llamar()).resolves.toEqual(recibido);

    const [url, init] = falso.mock.calls[0];
    expect(url).toBe(API + ruta);
    expect(init?.method).toBe(verbo);
    expect(init?.headers).toMatchObject({ Authorization: "Bearer " + T });
    if (enviado === undefined) {
      expect(init?.body).toBeUndefined();
    } else {
      expect(init?.headers).toMatchObject({ "Content-Type": "application/json" });
      expect(JSON.parse(String(init?.body))).toEqual(enviado);
    }
  });
});

describe("errores", () => {
  it.each([
    [400, "Cuerpo inválido"],
    [401, "Inicia sesión"],
    [403, "Sin permiso"],
    [404, "Recurso inexistente"],
    [409, "El equipo tiene asignaciones"],
  ])("un %i rechaza con el mensaje de la API y su status", async (status, mensaje) => {
    simularFetch(respuesta({ error: { codigo: "HTTP_" + status, mensaje } }, status));
    await expect(op.eliminarEquipo(T, 83)).rejects.toMatchObject({ message: mensaje, status });
  });

  it("un fallo de red rechaza con un Error sin status", async () => {
    simularFetch(new TypeError("Failed to fetch"));
    const error = await op.listarEquipos(T).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(Error);
    expect(error).not.toHaveProperty("status");
  });

  it("una lista que no es array rechaza con «Respuesta inválida»", async () => {
    simularFetch(respuesta({ count: 1, results: [equipo] }));
    await expect(op.listarEquipos(T)).rejects.toMatchObject({ message: "Respuesta inválida" });
  });

  it("el 204 no se lee como JSON", async () => {
    const r = respuesta(undefined, 204);
    const leer = vi.spyOn(r, "json");
    simularFetch(r);
    await expect(op.eliminarAsignacion(T, 7)).resolves.toBeUndefined();
    expect(leer).not.toHaveBeenCalled();
  });
});
