"use client";

import { useEffect, useState } from "react";
import { useEquipo } from "../context/equipo";
import { obtenerHeroes } from "../lib/catalogo";
import type { Heroe, Pagina } from "../lib/http";
import { EnlaceHeroe } from "./EnlaceHeroe";

type Estado =
  | { estado: "cargando" }
  | { estado: "error"; mensaje: string }
  | { estado: "listo"; pagina: Pagina<Heroe> };

// Lista de héroes página a página (seis por página) con GET /heroes?pagina=N.
export function HeroesPaginados() {
  const [numero, setNumero] = useState(1);
  const [intento, setIntento] = useState(0);
  const [carga, setCarga] = useState<Estado>({ estado: "cargando" });
  const { ids, despachar } = useEquipo();

  useEffect(() => {
    let vigente = true;
    obtenerHeroes(numero)
      .then((pagina) => vigente && setCarga({ estado: "listo", pagina }))
      .catch((error: unknown) => {
        if (!vigente) return;
        const status = (error as { status?: number }).status;
        const mensaje = error instanceof Error ? error.message : String(error);
        setCarga({ estado: "error", mensaje: status ? status + " · " + mensaje : mensaje });
      });
    // Si cambia la página antes de responder, se ignora la respuesta anterior.
    return () => {
      vigente = false;
    };
  }, [numero, intento]);

  // El estado «cargando» se pone al pedir otra página o reintentar, no dentro del efecto.
  function irA(pagina: number) {
    setCarga({ estado: "cargando" });
    setNumero(pagina);
  }
  function reintentar() {
    setCarga({ estado: "cargando" });
    setIntento((n) => n + 1);
  }

  if (carga.estado === "cargando") return <p role="status">Cargando héroes…</p>;
  if (carga.estado === "error") {
    return (
      <div role="alert">
        <p>No pudimos cargar los héroes: {carga.mensaje}</p>
        <button type="button" onClick={reintentar}>
          Reintentar
        </button>
      </div>
    );
  }

  const { count, next, previous, results } = carga.pagina;
  const total = Math.max(1, Math.ceil(count / Math.max(1, results.length)));
  return (
    <section aria-label="Héroes para reclutar">
      <ul>
        {results.map((heroe) => (
          <li key={heroe.id}>
            <EnlaceHeroe heroe={heroe} /> · {heroe.rol} · {heroe.coste} créditos{" "}
            <button
              type="button"
              onClick={() => despachar({ tipo: "añadir", id: heroe.id })}
              disabled={ids.includes(heroe.id)}
            >
              {ids.includes(heroe.id) ? "Reclutado" : "Reclutar"}
            </button>
          </li>
        ))}
      </ul>
      <nav aria-label="Páginas de héroes">
        <button type="button" onClick={() => irA(numero - 1)} disabled={previous === null}>
          ← Página anterior
        </button>{" "}
        <span>
          Página {numero} de {total} · {count} héroes
        </span>{" "}
        <button type="button" onClick={() => irA(numero + 1)} disabled={next === null}>
          Página siguiente →
        </button>
      </nav>
    </section>
  );
}
