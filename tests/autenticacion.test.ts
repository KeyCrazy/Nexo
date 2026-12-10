import { afterEach, describe, expect, it, vi } from "vitest";
import {
  cerrarSesion,
  iniciarSesion,
  obtenerUsuarioActual,
  registrarUsuario,
} from "../apps/web/lib/autenticacion";

const API = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";
const credenciales = { usuario: "estudiante_prueba", clave: "clave-solo-fixture" };
const usuario = { id: 8, usuario: "estudiante_prueba", rol: "operador" };
const sesion = { token: "nuevo", expiraEn: "2030-01-01T00:00:00Z", usuario };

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

const error = (status: number, mensaje: string) =>
  respuesta({ error: { codigo: "HTTP_" + status, mensaje } }, status);

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("registrarUsuario e iniciarSesion", () => {
  it.each([
    ["registrarUsuario", registrarUsuario, "/auth/registro", 201],
    ["iniciarSesion", iniciarSesion, "/auth/login", 200],
  ] as const)("%s envía las credenciales como JSON y devuelve la sesión", async (...caso) => {
    const [, metodo, ruta, status] = caso;
    const falso = simularFetch(respuesta(sesion, status));
    await expect(metodo(credenciales)).resolves.toEqual(sesion);
    const [url, init] = falso.mock.calls[0];
    expect(url).toBe(API + ruta);
    expect(init?.method).toBe("POST");
    expect(init?.headers).toMatchObject({ "Content-Type": "application/json" });
    expect(JSON.parse(String(init?.body))).toEqual(credenciales);
  });

  it("un alias repetido rechaza con 409", async () => {
    simularFetch(error(409, "El alias ya existe"));
    await expect(registrarUsuario(credenciales)).rejects.toMatchObject({ status: 409 });
  });

  it("credenciales incorrectas rechazan con 401 y el mensaje de la API", async () => {
    simularFetch(error(401, "Credenciales incorrectas"));
    await expect(iniciarSesion(credenciales)).rejects.toMatchObject({
      message: "Credenciales incorrectas",
      status: 401,
    });
  });

  it("un fallo de red rechaza con un Error sin status", async () => {
    simularFetch(new TypeError("Failed to fetch"));
    const e = await iniciarSesion(credenciales).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(Error);
    expect(e).not.toHaveProperty("status");
  });

  it("una sesión sin token rechaza con «Respuesta inválida»", async () => {
    simularFetch(respuesta({ usuario }));
    await expect(iniciarSesion(credenciales)).rejects.toMatchObject({
      message: "Respuesta inválida",
    });
  });
});

describe("obtenerUsuarioActual", () => {
  it("envía GET /auth/me con Bearer y devuelve el usuario", async () => {
    const falso = simularFetch(respuesta(usuario));
    await expect(obtenerUsuarioActual("token-prueba")).resolves.toEqual(usuario);
    const [url, init] = falso.mock.calls[0];
    expect(url).toBe(API + "/auth/me");
    expect(init?.headers).toMatchObject({ Authorization: "Bearer token-prueba" });
  });

  it("un token inválido rechaza con 401", async () => {
    simularFetch(error(401, "Inicia sesión"));
    await expect(obtenerUsuarioActual("viejo")).rejects.toMatchObject({ status: 401 });
  });
});

describe("cerrarSesion", () => {
  it("envía POST /auth/logout con Bearer y termina sin leer JSON del 204", async () => {
    const r = respuesta(undefined, 204);
    const leer = vi.spyOn(r, "json");
    const falso = simularFetch(r);
    await expect(cerrarSesion("token-prueba")).resolves.toBeUndefined();
    const [url, init] = falso.mock.calls[0];
    expect(url).toBe(API + "/auth/logout");
    expect(init?.method).toBe("POST");
    expect(init?.headers).toMatchObject({ Authorization: "Bearer token-prueba" });
    expect(leer).not.toHaveBeenCalled();
  });

  it("un fallo de red no se interpreta como cierre exitoso", async () => {
    simularFetch(new TypeError("Failed to fetch"));
    await expect(cerrarSesion("token-prueba")).rejects.toBeInstanceOf(Error);
  });
});
