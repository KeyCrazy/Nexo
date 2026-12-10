// Validación en tiempo de ejecución de un Equipo recibido de la API. TypeScript solo
// comprueba tipos al compilar: un JSON externo puede traer cualquier cosa, así que
// se estrecha (narrowing) con este type guard en lugar de convertirlo con `as`.

export type Equipo = {
  id: number;
  usuarioId: number;
  nombre: string;
  integrantes: number[];
  coste: number;
  potencia: number;
  roles: string[];
};

export type ResultadoEquipo = { ok: true; equipo: Equipo } | { ok: false; error: string };

const esObjeto = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const esEnteroPositivo = (v: unknown): v is number => Number.isInteger(v) && (v as number) > 0;
const esNoNegativo = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;

export function esEquipo(valor: unknown): valor is Equipo {
  return (
    esObjeto(valor) &&
    esEnteroPositivo(valor.id) &&
    esEnteroPositivo(valor.usuarioId) &&
    typeof valor.nombre === "string" &&
    Array.isArray(valor.integrantes) &&
    valor.integrantes.every(esEnteroPositivo) &&
    esNoNegativo(valor.coste) &&
    esNoNegativo(valor.potencia) &&
    Array.isArray(valor.roles) &&
    valor.roles.every((rol) => typeof rol === "string")
  );
}

// Resultado discriminado: con ok:true, TypeScript sabe que `equipo` es un Equipo.
export function interpretarEquipo(valor: unknown): ResultadoEquipo {
  return esEquipo(valor) ? { ok: true, equipo: valor } : { ok: false, error: "Respuesta inválida" };
}
