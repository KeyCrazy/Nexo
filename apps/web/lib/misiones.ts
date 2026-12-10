import { conToken, esNumero, esObjeto, esTexto, pedir } from "./http";

export type Rol = "Vanguardia" | "Control" | "Soporte";
export type EntradaMision = {
  nombre: string;
  lugarId: number;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: Rol[];
};
export type MisionCreada = EntradaMision & { id: number };

const esMisionCreada = (v: unknown): v is MisionCreada =>
  esObjeto(v) && esNumero(v.id) && esTexto(v.nombre);

// POST /misiones: solo el rol coordinador. Un operador recibe 403 aunque entre por la URL.
export function crearMision(token: string, datos: EntradaMision): Promise<MisionCreada> {
  return pedir("/misiones", esMisionCreada, conToken(token, "POST", datos));
}
