import type { Evidencia } from "../packages/dominio/revisarEntrega.ts";

export const TITULO_INDICE = "## Índice de entrega";

// Lee la tabla «| Paso | Tema | Ruta | Símbolo | Prueba |» que sigue al título del índice
// en docs/evidencias.md. Quita las comillas invertidas de las celdas.
export function leerIndice(markdown: string): Evidencia[] {
  const lineas = markdown.split(/\r?\n/);
  const inicio = lineas.findIndex((linea) => linea.trim() === TITULO_INDICE);
  if (inicio === -1) return [];

  const evidencias: Evidencia[] = [];
  let enTabla = false;
  for (const linea of lineas.slice(inicio + 1)) {
    const texto = linea.trim();
    if (!texto.startsWith("|")) {
      if (enTabla) break;
      continue;
    }
    enTabla = true;
    const celdas = texto
      .slice(1, texto.endsWith("|") ? -1 : undefined)
      .split("|")
      .map((celda) => celda.trim());
    const paso = Number(celdas[0]);
    if (!Number.isInteger(paso)) continue; // cabecera y separador
    const limpia = (celda = "") => celda.replace(/`/g, "").trim();
    evidencias.push({
      paso,
      ruta: limpia(celdas[2]),
      simbolo: limpia(celdas[3]),
      prueba: celdas[4] ?? "",
    });
  }
  return evidencias;
}

// Rutas de archivo citadas entre comillas invertidas en la columna Prueba
// (por ejemplo `tests/x.test.ts` o `docs/capturas/paso1.jpg`).
export function rutasCitadas(prueba: string): string[] {
  return [...prueba.matchAll(/`([^`\s]+\/[^`\s]+\.[a-z]+)`/gi)].map((m) => m[1]);
}
