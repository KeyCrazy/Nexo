import { signal, computed } from "@preact/signals-core";

// Presupuesto reactivo con signals. `costes` es el estado; `disponible` se deriva de él
// con computed y se recalcula solo cuando cambia `costes`. Los arrays nunca se mutan:
// se asigna uno nuevo a costes.value para que la signal notifique el cambio.
export function crearPresupuesto(limite: number) {
  const costes = signal<number[]>([]);
  const disponible = computed(() => limite - costes.value.reduce((suma, c) => suma + c, 0));

  function añadir(coste: number) {
    costes.value = [...costes.value, coste];
  }

  function retirar(indice: number) {
    costes.value = costes.value.filter((_, i) => i !== indice);
  }

  return { costes, disponible, añadir, retirar };
}

export type Presupuesto = ReturnType<typeof crearPresupuesto>;
