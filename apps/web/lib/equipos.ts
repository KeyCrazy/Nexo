import {
  conToken,
  esEquipo,
  esVacio,
  listaDe,
  pedir,
  type EntradaEquipo,
  type Equipo,
} from "./http";

// GET /equipos: los equipos de la cuenta del token (array, no página).
export function listarEquipos(token: string): Promise<Equipo[]> {
  return pedir("/equipos", listaDe(esEquipo), conToken(token));
}

// GET /equipos/{id}: un equipo propio; uno ajeno responde 404.
export function obtenerEquipo(token: string, id: number): Promise<Equipo> {
  return pedir("/equipos/" + id, esEquipo, conToken(token));
}

// POST /equipos con JSON y Authorization. El id, el coste y la potencia los calcula la API.
export function crearEquipo(token: string, datos: EntradaEquipo): Promise<Equipo> {
  return pedir("/equipos", esEquipo, conToken(token, "POST", datos));
}

// PUT /equipos/{id}: reemplaza nombre e integrantes.
export function reemplazarEquipo(token: string, id: number, datos: EntradaEquipo): Promise<Equipo> {
  return pedir("/equipos/" + id, esEquipo, conToken(token, "PUT", datos));
}

// PATCH /equipos/{id}: cambia solo los campos enviados.
export function actualizarEquipo(
  token: string,
  id: number,
  cambios: Partial<EntradaEquipo>,
): Promise<Equipo> {
  return pedir("/equipos/" + id, esEquipo, conToken(token, "PATCH", cambios));
}

// DELETE /equipos/{id}: 204 sin cuerpo. Con asignaciones responde 409.
export function eliminarEquipo(token: string, id: number): Promise<void> {
  return pedir("/equipos/" + id, esVacio, conToken(token, "DELETE"));
}
