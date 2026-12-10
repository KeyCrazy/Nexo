// Normaliza una lista de IDs que viene de fuera (por ejemplo, una selección importada).
// Contrato: si no es array devuelve []; conserva solo enteros positivos (sin convertir
// strings ni booleanos), elimina duplicados conservando el primer orden y no muta la entrada.
//
// Propuesta de IA descartada: valor.map(Number).filter(Boolean)
// - Falla si valor no es array (map no existe en null/{}): lanza en vez de devolver [].
// - Number("2") → 2 y Number(true) → 1: inventa IDs a partir de texto o booleanos.
// - Deja pasar negativos (-3) y decimales (1.5): Boolean solo descarta 0 y NaN.
// - No elimina duplicados.
export function normalizarIds(valor: unknown): number[] {
  if (!Array.isArray(valor)) return [];
  const vistos = new Set<number>();
  for (const elemento of valor) {
    if (typeof elemento === "number" && Number.isInteger(elemento) && elemento > 0) {
      vistos.add(elemento);
    }
  }
  return [...vistos];
}

export type SeleccionImportada = { ids: number[]; descartados: number } | { error: string };

// Lee el texto pegado por el usuario. Un JSON roto o algo que no sea array es un error
// visible, no una selección vacía silenciosa; los elementos inválidos se cuentan.
export function importarSeleccion(texto: string): SeleccionImportada {
  let datos: unknown;
  try {
    datos = JSON.parse(texto);
  } catch {
    return { error: "El texto no es JSON válido" };
  }
  if (!Array.isArray(datos)) return { error: "La selección debe ser un array de IDs" };
  const ids = normalizarIds(datos);
  return { ids, descartados: datos.length - ids.length };
}
