"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { BriefingDialogo } from "./BriefingDialogo";
import { BriefingMision } from "./BriefingMision";
import { CuartelEquipo } from "./CuartelEquipo";
import { HeroesPaginados } from "./HeroesPaginados";
import { PanelEquipo } from "./PanelEquipo";

type Props = {
  mision: Mision;
  heroes: Heroe[];
};

// Sala de mando de una misión: cabecera, cuartel con las cuatro plazas, arsenal de
// héroes paginado y planificador. El briefing se abre en un diálogo (paso 12) e incluye
// el detalle consultado por GraphQL.
export function SalaDeMando({ mision, heroes }: Props) {
  const { ids, elegirMision } = useEquipo();
  const [briefing, setBriefing] = useState(false);
  const { nombre } = etiquetaMision(mision);
  const equipo = ids
    .map((id) => heroes.find((heroe) => heroe.id === id))
    .filter((heroe): heroe is Heroe => heroe !== undefined);

  useEffect(() => elegirMision(mision.id), [mision.id, elegirMision]);

  return (
    <>
      <div className="cabecera-formacion">
        <Link href="/">← Volver a la campaña</Link>
        <div>
          <div>
            <p>PREPARACIÓN DEL ESCUADRÓN</p>
            <h1>{nombre}</h1>
          </div>
          <button type="button" className="ver-briefing" onClick={() => setBriefing(true)}>
            Objetivo y condiciones ↗
          </button>
        </div>
        <p>Recluta tus unidades. Equilibra los roles. Prepara la operación.</p>
      </div>

      <CuartelEquipo equipo={equipo} mision={mision} />

      <div className="operaciones">
        <section id="heroes" tabIndex={-1} aria-labelledby="titulo-arsenal">
          <HeroesPaginados />
        </section>
        <PanelEquipo mision={mision} equipo={equipo} alVerBriefing={() => setBriefing(true)} />
      </div>

      {briefing && (
        <BriefingDialogo
          mision={mision}
          conEquipo={ids.length > 0}
          alCerrar={() => setBriefing(false)}
          accion={
            <button type="button" className="primario" onClick={() => setBriefing(false)}>
              Volver a la formación <span>↗</span>
            </button>
          }
        >
          <BriefingMision misionId={mision.id} />
        </BriefingDialogo>
      )}
    </>
  );
}
