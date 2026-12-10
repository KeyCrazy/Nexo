import { API_NEXO } from "./config";
import {
  ErrorFormato,
  ErrorGraphql,
  ErrorHttp,
  ErrorRed,
  esNumero,
  esObjeto,
  esTexto,
} from "./http";

export { ErrorGraphql } from "./http";

export type MisionGraphql = {
  nombre: string;
  lugar: { nombre: string };
  heroes: { id: number; nombre: string; rol: string }[];
};
export type AsignacionGraphql = { id: number; equipoId: number; misionId: number };
export type AsignarInput = { equipoId: number; misionId: number };

// Solo se piden los campos que se muestran: GraphQL devuelve exactamente esto.
const CONSULTA_MISION = `query Mision($id: Int!) {
  mision(id: $id) {
    nombre
    lugar { nombre }
    heroes { id nombre rol }
  }
}`;

const MUTACION_ASIGNAR = `mutation Asignar($input: AsignarInput!) {
  asignarEquipo(input: $input) { id equipoId misionId }
}`;

type ErrorDeGraphql = { message?: unknown; extensions?: { status?: unknown } };

// POST /graphql con { query, variables }. Rechaza si hay `errors` (aunque sea HTTP 200),
// si la respuesta HTTP falla o si no hay red. Devuelve `data`.
async function graphql(query: string, variables: object, token?: string): Promise<unknown> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;

  let respuesta: Response;
  try {
    respuesta = await fetch(API_NEXO.replace(/\/+$/, "") + "/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({ query, variables }),
    });
  } catch {
    throw new ErrorRed();
  }

  let cuerpo: unknown = null;
  try {
    cuerpo = await respuesta.json();
  } catch {
    cuerpo = null;
  }

  const errores = esObjeto(cuerpo) && Array.isArray(cuerpo.errors) ? cuerpo.errors : [];
  if (errores.length > 0) {
    const primero = errores[0] as ErrorDeGraphql;
    const mensaje = errores
      .map((e: ErrorDeGraphql) => (esTexto(e?.message) ? e.message : "Error de GraphQL"))
      .join(" · ");
    const status = esNumero(primero?.extensions?.status) ? primero.extensions.status : undefined;
    throw new ErrorGraphql(mensaje, status);
  }
  if (!respuesta.ok) throw new ErrorHttp("Error " + respuesta.status, respuesta.status);
  if (!esObjeto(cuerpo) || !esObjeto(cuerpo.data)) throw new ErrorFormato();
  return cuerpo.data;
}

const esMision = (v: unknown): v is MisionGraphql =>
  esObjeto(v) &&
  esTexto(v.nombre) &&
  esObjeto(v.lugar) &&
  esTexto(v.lugar.nombre) &&
  Array.isArray(v.heroes) &&
  v.heroes.every((h) => esObjeto(h) && esNumero(h.id) && esTexto(h.nombre) && esTexto(h.rol));

const esAsignacion = (v: unknown): v is AsignacionGraphql =>
  esObjeto(v) && esNumero(v.id) && esNumero(v.equipoId) && esNumero(v.misionId);

// Consulta pública: nombre, lugar y héroes adecuados para la misión.
export async function consultarMision(id: number): Promise<MisionGraphql> {
  const data = (await graphql(CONSULTA_MISION, { id })) as { mision?: unknown };
  if (!esMision(data.mision)) throw new ErrorFormato();
  return data.mision;
}

// Mutación privada: asigna un equipo propio a una misión. Requiere Bearer token.
export async function asignarEquipo(
  token: string,
  input: AsignarInput,
): Promise<AsignacionGraphql> {
  const data = (await graphql(MUTACION_ASIGNAR, { input }, token)) as { asignarEquipo?: unknown };
  if (!esAsignacion(data.asignarEquipo)) throw new ErrorFormato();
  return data.asignarEquipo;
}
