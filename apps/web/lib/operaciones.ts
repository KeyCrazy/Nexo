// Los doce métodos REST del paso 18 juntos, como los comprueba el taller.
export {
  actualizarEquipo,
  crearEquipo,
  eliminarEquipo,
  listarEquipos,
  obtenerEquipo,
  reemplazarEquipo,
} from "./equipos";
export {
  actualizarAsignacion,
  crearAsignacion,
  eliminarAsignacion,
  listarAsignaciones,
  obtenerAsignacion,
  reemplazarAsignacion,
} from "./asignaciones";
export type { Asignacion, EntradaAsignacion, EntradaEquipo, Equipo } from "./http";
