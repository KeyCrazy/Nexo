import type { Heroe } from "./tipos";
import { reclutar } from "./reclutar";

export type AccionEquipo =
  | { tipo: "añadir"; heroe: Heroe }
  | { tipo: "quitar"; id: number }
  | { tipo: "vaciar" };

export function equipoReducer(equipo: Heroe[], accion: AccionEquipo): Heroe[] {
  switch (accion.tipo) {
    case "añadir": return reclutar(equipo, accion.heroe);
    case "quitar": return equipo.filter(h => h.id !== accion.id);
    case "vaciar": return [];
  }
}