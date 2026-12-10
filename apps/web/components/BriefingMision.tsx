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

  if (carga.estado === "cargando") return <p role="status">Consultando la misión…</p>;
  if (carga.estado === "error") {
    return (
      <div role="alert">
        <p>No se pudo consultar la misión: {carga.mensaje}</p>
        <button type="button" onClick={reintentar}>
          Reintentar
        </button>
      </div>
    );
  }

  const { mision } = carga;
  return (
    <section aria-labelledby="titulo-briefing" className="briefing">
      <h2 id="titulo-briefing">{mision.nombre}</h2>
      <p>Lugar: {mision.lugar.nombre}</p>
      <p>Héroes adecuados ({mision.heroes.length}):</p>
      <ul>
        {mision.heroes.map((heroe) => (
          <li key={heroe.id}>
            {heroe.nombre} · {heroe.rol}
          </li>
        ))}
      </ul>
    </section>
  );
}
