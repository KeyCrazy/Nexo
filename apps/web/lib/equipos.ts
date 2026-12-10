import {
  conToken,
  ErrorFormato,
  esVacio,
  listaDe,
  pedir,
  sinValidar,
  type EntradaEquipo,
} from "./http";
import { esEquipo, interpretarEquipo, type Equipo } from "./respuestaEquipo";

// El JSON recibido pasa por interpretarEquipo antes de llegar a la interfaz: si no es un
// Equipo válido se rechaza con ErrorFormato (distinto de un error HTTP o de red).
async function comoEquipo(json: Promise<unknown>): Promise<Equipo> {
  const resultado = interpretarEquipo(await json);
  if (!resultado.ok) throw new ErrorFormato(resultado.error);
  return resultado.equipo;
}

// GET /equipos: los equipos de la cuenta del token (array, no página).
export function listarEquipos(token: string): Promise<Equipo[]> {
  return pedir("/equipos", listaDe(esEquipo), conToken(token));
}

// GET /equipos/{id}: un equipo propio; uno ajeno responde 404.
export function obtenerEquipo(token: string, id: number): Promise<Equipo> {
  return comoEquipo(pedir("/equipos/" + id, sinValidar, conToken(token)));
}

// POST /equipos con JSON y Authorization. El id, el coste y la potencia los calcula la API.
export function crearEquipo(token: string, datos: EntradaEquipo): Promise<Equipo> {
  return comoEquipo(pedir("/equipos", sinValidar, conToken(token, "POST", datos)));
}

// PUT /equipos/{id}: reemplaza nombre e integrantes.
export function reemplazarEquipo(token: string, id: number, datos: EntradaEquipo): Promise<Equipo> {
  return comoEquipo(pedir("/equipos/" + id, sinValidar, conToken(token, "PUT", datos)));
}

// PATCH /equipos/{id}: cambia solo los campos enviados.
export function actualizarEquipo(
  token: string,
  id: number,
  cambios: Partial<EntradaEquipo>,
): Promise<Equipo> {
  return comoEquipo(pedir("/equipos/" + id, sinValidar, conToken(token, "PATCH", cambios)));
}

// DELETE /equipos/{id}: 204 sin cuerpo. Con asignaciones responde 409.
export function eliminarEquipo(token: string, id: number): Promise<void> {
  return pedir("/equipos/" + id, esVacio, conToken(token, "DELETE"));
}
