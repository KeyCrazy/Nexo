"use client";

import Link from "next/link";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { CuerpoCompleto } from "./ArteHeroe";
import { rutaHeroe } from "./EnlaceHeroe";

type Props = {
  equipo: Heroe[];
  mision: Mision;
};

// Escenario del cuartel: cuatro plazas sobre la ciudad. Cada héroe reclutado aparece de
// cuerpo completo y enlaza a su expediente; una plaza vacía lleva al arsenal.
export function CuartelEquipo({ equipo, mision }: Props) {
  return (
    <section className="escenario-equipo" aria-label="Formación del escuadrón">
      <div className="fondo-cuartel" aria-hidden="true" />
      <div className="niebla-cuartel" aria-hidden="true" />
      <div className="escenario-leyenda">
        <span>CUARTEL DE OPERACIONES</span>
        <span>
          {equipo.length}/4 unidades · {mision.riesgo ?? "Riesgo sin evaluar"}
        </span>
      </div>
      <div className="unidades">
        {[0, 1, 2, 3].map((plaza) => {
          const heroe = equipo[plaza];
          return (
            <div className="puesto-unidad" key={plaza}>
              <div className="plataforma-unidad" aria-hidden="true" />
              {heroe ? (
                <Link className="unidad" href={rutaHeroe(heroe.id)}>
                  <CuerpoCompleto heroe={heroe} />
                  <span className="nombre-unidad">
                    {heroe.nombre}
                    <small>{heroe.rol}</small>
                  </span>
                </Link>
              ) : (
                <a className="unidad-vacia" href="#heroes">
                  <span>+</span>
                  <strong>Reclutar unidad</strong>
                  <small>Plaza {plaza + 1}</small>
                </a>
              )}
            </div>
          );
        })}
      </div>
      <p className="instruccion-cuartel">
        {equipo.length
          ? "Selecciona un héroe para consultar su expediente."
          : "Tu escuadrón comienza aquí. Recluta héroes en el arsenal inferior."}
      </p>
    </section>
  );
}
