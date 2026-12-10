"use client";

import Link from "next/link";
import { useState } from "react";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import type { Mision } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { BriefingDialogo } from "./BriefingDialogo";

// Fondo de cada tarjeta: seis encuadres de la ilustración de la ciudad.
const escenario = (id: number) => `escenario-${((id - 1) % 6) + 1}`;

// Tarjetas de misión de la campaña. Cada una abre su briefing en un diálogo; desde ahí
// se pasa a la sala de mando de esa misión.
export function TableroMisiones({ misiones }: { misiones: Mision[] }) {
  const { ids, misionId } = useEquipo();
  const [abierta, setAbierta] = useState<Mision | null>(null);

  return (
    <>
      <div className="misiones">
        {misiones.map((mision) => {
          const { nombre, presupuesto } = etiquetaMision(mision);
          // Como en la referencia, sin misión elegida se planifica la primera.
          const activa = mision.id === (misionId ?? 1);
          return (
            <button
              type="button"
              key={mision.id}
              className={`mision dossier-tarjeta ${activa ? "activa" : ""}`}
              onClick={() => setAbierta(mision)}
              aria-label={`Ver misión ${nombre} y sus requisitos`}
            >
              <div className={`mini-escenario ${escenario(mision.id)}`}>
                <span className="riesgo-mision">
                  Riesgo {(mision.riesgo ?? "sin evaluar").toLowerCase()}
                </span>
                {activa && <span className="mision-elegida">En planificación</span>}
              </div>
              <div className="resumen-mision">
                <small>OPERACIÓN {String(mision.id).padStart(2, "0")}</small>
                <h3>{nombre}</h3>
                <p>{mision.descripcion ?? "Operación definida por la coordinación."}</p>
                <div className="cifras-mision">
                  <span>
                    <b>2–4</b>héroes
                  </span>
                  <span>
                    <b>{presupuesto}</b>créditos máx.
                  </span>
                  <span>
                    <b>{mision.objetivo}</b>potencia mín.
                  </span>
                </div>
                <div className="roles-tarjeta">
                  <span>Necesitas</span>
                  {mision.rolesRequeridos.map((rol) => (
                    <strong key={rol}>{rol}</strong>
                  ))}
                </div>
                <span className="abrir-mision">
                  Ver briefing y requisitos <span>↗</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {abierta && (
        <BriefingDialogo
          mision={abierta}
          conEquipo={ids.length > 0}
          alCerrar={() => setAbierta(null)}
          accion={
            <Link className="primario" href={`/formacion/${abierta.id}`}>
              Formar equipo para esta misión <span>↗</span>
            </Link>
          }
        />
      )}
    </>
  );
}
