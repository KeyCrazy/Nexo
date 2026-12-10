"use client";

import { useState } from "react";
import { listarAsignaciones } from "../lib/asignaciones";
import { asignarEquipo } from "../lib/consultas";
import { describirError, type Asignacion } from "../lib/http";

type Props = {
  token: string;
  equipoId: number;
  misionId: number;
  alExpirar: () => void;
};

type Estado =
  | { estado: "inicial" }
  | { estado: "asignando" }
  | { estado: "error"; mensaje: string }
  | { estado: "listo"; asignacionId: number; asignaciones: Asignacion[] };

// Botón Asignar: mutación asignarEquipo por GraphQL y, al terminar, vuelve a consultar
// la lista de asignaciones de la cuenta para mostrar la que se acaba de crear.
export function AsignarMision({ token, equipoId, misionId, alExpirar }: Props) {
  const [estado, setEstado] = useState<Estado>({ estado: "inicial" });

  async function asignar() {
    setEstado({ estado: "asignando" });
    try {
      const asignacion = await asignarEquipo(token, { equipoId, misionId });
      const asignaciones = await listarAsignaciones(token);
      setEstado({ estado: "listo", asignacionId: asignacion.id, asignaciones });
    } catch (error) {
      if ((error as { status?: number }).status === 401) alExpirar();
      setEstado({ estado: "error", mensaje: describirError(error) });
    }
  }

  return (
    <div className="asignar-mision">
      <button
        type="button"
        className="boton-primario"
        onClick={asignar}
        disabled={estado.estado === "asignando" || estado.estado === "listo"}
      >
        {estado.estado === "asignando"
          ? "Asignando…"
          : estado.estado === "error"
            ? "Reintentar asignación"
            : "Asignar a esta misión"}
      </button>
      {estado.estado === "error" && <p role="alert">{estado.mensaje}</p>}
      {estado.estado === "listo" && (
        <>
          <p role="status">
            Equipo {equipoId} asignado a la misión {misionId} (asignación #{estado.asignacionId}).
          </p>
          <p>Asignaciones de tu cuenta ({estado.asignaciones.length}):</p>
          <ul>
            {estado.asignaciones.map((a) => (
              <li key={a.id}>
                #{a.id} · equipo {a.equipoId} → misión {a.misionId}
                {a.id === estado.asignacionId && " (nueva)"}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
