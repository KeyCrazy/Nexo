import { esEquipo, pedir, type EntradaEquipo, type Equipo } from "./http";

// POST /equipos con JSON y Authorization. El id, el coste y la potencia los calcula la API.
export function crearEquipo(token: string, datos: EntradaEquipo): Promise<Equipo> {
  return pedir("/equipos", esEquipo, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify(datos),
  });
}
