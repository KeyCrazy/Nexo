"use client";

import { useEffect, useState } from "react";
import { consultarMision, type MisionGraphql } from "../lib/consultas";
import { describirError } from "../lib/http";

type Estado =
  | { estado: "cargando" }
  | { estado: "error"; mensaje: string }
  | { estado: "listo"; mision: MisionGraphql };

// Detalle de la misión consultado por GraphQL: nombre, lugar y héroes adecuados.
// Los errores de GraphQL (aunque lleguen con HTTP 200) se muestran con Reintentar.
export function BriefingMision({ misionId }: { misionId: number }) {
  const [carga, setCarga] = useState<Estado>({ estado: "cargando" });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let vigente = true;
    consultarMision(misionId)
      .then((mision) => {
        if (vigente) setCarga({ estado: "listo", mision });
      })
      .catch((error) => {
        if (vigente) setCarga({ estado: "error", mensaje: describirError(error) });
      });
    return () => {
      vigente = false;
    };
  }, [misionId, intento]);

  function reintentar() {
    setCarga({ estado: "cargando" });
    setIntento((n) => n + 1);
  }

  if (carga.estado === "cargando") {
    return (
      <p role="status" className="inteligencia-campo">
        Consultando la inteligencia de campo…
      </p>
    );
  }
  if (carga.estado === "error") {
    return (
      <div role="alert" className="inteligencia-campo">
        <p>No se pudo consultar la misión: {carga.mensaje}</p>
        <button type="button" className="ver-briefing" onClick={reintentar}>
          Reintentar
        </button>
      </div>
    );
  }

  const { mision } = carga;
  return (
    <section aria-labelledby="titulo-inteligencia" className="inteligencia-campo">
      <h3 id="titulo-inteligencia">Inteligencia de campo · {mision.lugar.nombre}</h3>
      <p>Héroes adecuados según la central ({mision.heroes.length}):</p>
      <ul>
        {mision.heroes.map((heroe) => (
          <li key={heroe.id}>
            {heroe.nombre} <small>{heroe.rol}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
