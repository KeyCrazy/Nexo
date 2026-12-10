import {
  conToken,
  esAsignacion,
  esVacio,
  listaDe,
  pedir,
  type Asignacion,
  type EntradaAsignacion,
} from "./http";

// GET /asignaciones: las asignaciones de la cuenta del token (array).
export function listarAsignaciones(token: string): Promise<Asignacion[]> {
  return pedir("/asignaciones", listaDe(esAsignacion), conToken(token));
}

// GET /asignaciones/{id}
export function obtenerAsignacion(token: string, id: number): Promise<Asignacion> {
  return pedir("/asignaciones/" + id, esAsignacion, conToken(token));
}

// POST /asignaciones: 201 con la asignación creada; repetida → 409.
export function crearAsignacion(token: string, datos: EntradaAsignacion): Promise<Asignacion> {
  return pedir("/asignaciones", esAsignacion, conToken(token, "POST", datos));
}

// PUT /asignaciones/{id}: envía equipoId y misionId.
export function reemplazarAsignacion(
  token: string,
  id: number,
  datos: EntradaAsignacion,
): Promise<Asignacion> {
  return pedir("/asignaciones/" + id, esAsignacion, conToken(token, "PUT", datos));
}

// PATCH /asignaciones/{id}: cambia solo los campos enviados.
export function actualizarAsignacion(
  token: string,
  id: number,
  cambios: Partial<EntradaAsignacion>,
): Promise<Asignacion> {
  return pedir("/asignaciones/" + id, esAsignacion, conToken(token, "PATCH", cambios));
}

// DELETE /asignaciones/{id}: 204 sin cuerpo.
export function eliminarAsignacion(token: string, id: number): Promise<void> {
  return pedir("/asignaciones/" + id, esVacio, conToken(token, "DELETE"));
}
