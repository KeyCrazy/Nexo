"use client";

import { useEquipo } from "../context/equipo";

// Botón del expediente: recluta o retira al héroe del equipo en formación.
export function BotonReclutar({ id }: { id: number }) {
  const { ids, despachar } = useEquipo();
  const enEquipo = ids.includes(id);
  return (
    <button
      type="button"
      className="primario"
      aria-pressed={enEquipo}
      disabled={!enEquipo && ids.length >= 4}
      onClick={() => despachar({ tipo: enEquipo ? "retirar" : "añadir", id })}
    >
      {enEquipo ? "Retirar" : ids.length >= 4 ? "Sin plazas" : "Reclutar"}
    </button>
  );
}
