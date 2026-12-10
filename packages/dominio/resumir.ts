import type { Heroe } from "./tipos";

export function resumirEquipo(equipo: Heroe[]) {
  const coste = equipo.reduce((sum, h) => sum + h.coste, 0);
  const potencia = Math.round(
    equipo.reduce((sum, h) => sum + (h.fuerza + h.inteligencia + h.velocidad) / 3, 0),
  );
  const roles = [...new Set(equipo.map((h) => h.rol))];
  return { coste, potencia, roles };
}
