export type Evidencia = { paso: number; ruta: string; simbolo: string; prueba: string };

const PRIMER_PASO = 1;
const ULTIMO_PASO = 29;

// Revisa la estructura del índice de evidencias: cada paso del 1 al 29 necesita exactamente
// una evidencia con ruta, símbolo y prueba no vacíos (tras recortar espacios). Un paso
// duplicado queda pendiente: no se sabe cuál de las dos vale. Los números fuera de 1–29 se
// ignoran. No comprueba que el archivo exista ni que la prueba pase: eso lo hace
// scripts/entrega.ts y la docente.
export function revisarEntrega(evidencias: Evidencia[]): { lista: boolean; faltantes: number[] } {
  const porPaso = new Map<number, Evidencia[]>();
  for (const evidencia of evidencias) {
    const lista = porPaso.get(evidencia.paso) ?? [];
    porPaso.set(evidencia.paso, [...lista, evidencia]);
  }

  const completo = (e: Evidencia) =>
    [e.ruta, e.simbolo, e.prueba].every(
      (campo) => typeof campo === "string" && campo.trim() !== "",
    );

  const faltantes: number[] = [];
  for (let paso = PRIMER_PASO; paso <= ULTIMO_PASO; paso++) {
    const delPaso = porPaso.get(paso) ?? [];
    if (delPaso.length !== 1 || !completo(delPaso[0])) faltantes.push(paso);
  }
  return { lista: faltantes.length === 0, faltantes };
}
