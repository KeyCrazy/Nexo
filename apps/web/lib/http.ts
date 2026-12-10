import { API_NEXO } from "./config";

export type Heroe = {
  id: number;
  nombre: string;
  rol: string;
  coste: number;
  fuerza: number;
  inteligencia: number;
  velocidad: number;
};
export type Pagina<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
export type EntradaEquipo = { nombre: string; integrantes: number[] };
export type Equipo = {
  id: number;
  usuarioId: number;
  nombre: string;
  integrantes: number[];
  coste: number;
  potencia: number;
  roles: string[];
};
export type EntradaAsignacion = { equipoId: number; misionId: number };
export type Asignacion = { id: number; usuarioId: number; equipoId: number; misionId: number };

// ---------- Validación de respuestas (sin dependencias) ----------

export type Objeto = Record<string, unknown>;
export const esObjeto = (v: unknown): v is Objeto => typeof v === "object" && v !== null;
export const esNumero = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
export const esTexto = (v: unknown): v is string => typeof v === "string";
export const esTextoONull = (v: unknown) => v === null || esTexto(v);
export const sonNumeros = (v: unknown) => Array.isArray(v) && v.every(esNumero);
export const sonTextos = (v: unknown) => Array.isArray(v) && v.every(esTexto);

export function esHeroe(v: unknown): v is Heroe {
  return (
    esObjeto(v) &&
    esNumero(v.id) &&
    esTexto(v.nombre) &&
    esTexto(v.rol) &&
    esNumero(v.coste) &&
    esNumero(v.fuerza) &&
    esNumero(v.inteligencia) &&
    esNumero(v.velocidad)
  );
}

export function esPaginaDeHeroes(v: unknown): v is Pagina<Heroe> {
  return (
    esObjeto(v) &&
    esNumero(v.count) &&
    esTextoONull(v.next) &&
    esTextoONull(v.previous) &&
    Array.isArray(v.results) &&
    v.results.every(esHeroe)
  );
}

export function esEquipo(v: unknown): v is Equipo {
  return (
    esObjeto(v) &&
    esNumero(v.id) &&
    esNumero(v.usuarioId) &&
    esTexto(v.nombre) &&
    sonNumeros(v.integrantes) &&
    esNumero(v.coste) &&
    esNumero(v.potencia) &&
    sonTextos(v.roles)
  );
}

export function esAsignacion(v: unknown): v is Asignacion {
  return (
    esObjeto(v) &&
    esNumero(v.id) &&
    esNumero(v.usuarioId) &&
    esNumero(v.equipoId) &&
    esNumero(v.misionId)
  );
}

// Las listas privadas son arrays (no páginas): valida cada elemento.
export const listaDe =
  <T>(valida: (v: unknown) => v is T) =>
  (v: unknown): v is T[] =>
    Array.isArray(v) && v.every(valida);

// Un 204 no tiene cuerpo: pedir devuelve undefined y esto lo acepta.
export const esVacio = (v: unknown): v is void => v === undefined;

// Opciones de una petición privada: siempre Authorization y, si hay cuerpo, JSON.
export function conToken(token: string, metodo = "GET", cuerpo?: unknown): RequestInit {
  const headers: Record<string, string> = { Authorization: "Bearer " + token };
  if (cuerpo === undefined) return { method: metodo, headers };
  headers["Content-Type"] = "application/json";
  return { method: metodo, headers, body: JSON.stringify(cuerpo) };
}

// ---------- Petición común a todos los servicios ----------

// HTTP fallido → Error con el mensaje de la API y status numérico.
// Fallo de red → Error sin status. Respuesta con otra forma → Error("Respuesta inválida").
// 204 → no se lee JSON y se devuelve undefined.
export async function pedir<T>(
  ruta: string,
  valida: (v: unknown) => v is T,
  opciones?: RequestInit,
): Promise<T> {
  let respuesta: Response;
  try {
    respuesta = await fetch(API_NEXO.replace(/\/+$/, "") + ruta, opciones);
  } catch {
    throw new Error("No se pudo conectar con la API");
  }

  if (respuesta.status === 204) {
    if (!valida(undefined)) throw new Error("Respuesta inválida");
    return undefined as T;
  }

  let cuerpo: unknown = null;
  try {
    cuerpo = await respuesta.json();
  } catch {
    cuerpo = null;
  }

  if (!respuesta.ok) {
    const mensaje =
      esObjeto(cuerpo) && esObjeto(cuerpo.error) && esTexto(cuerpo.error.mensaje)
        ? cuerpo.error.mensaje
        : "Error " + respuesta.status;
    throw Object.assign(new Error(mensaje), { status: respuesta.status });
  }
  if (!valida(cuerpo)) throw new Error("Respuesta inválida");
  return cuerpo;
}
