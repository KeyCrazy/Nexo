"use client";

import { useEffect, useState } from "react";
import { crearCacheCatalogo } from "../lib/cacheCatalogo";
import { obtenerHeroes } from "../lib/catalogo";
import { useEquipo } from "../context/equipo";
import type { Heroe, Pagina } from "../lib/http";
import { ListaTarjetas, TarjetaHeroe } from "./TarjetaHeroe";

type Estado =
  | { estado: "cargando" }
  | { estado: "error"; mensaje: string }
  | { estado: "listo"; pagina: Pagina<Heroe> };

// Una caché por página (datos públicos): volver a una página ya vista no repite la
// petición, y dos lecturas a la vez de la misma página comparten una sola.
type CachePagina = ReturnType<typeof crearCacheCatalogo<Pagina<Heroe>>>;
const paginas = new Map<number, CachePagina>();
function cachePagina(numero: number): CachePagina {
  let cache = paginas.get(numero);
  if (!cache) {
    cache = crearCacheCatalogo(() => obtenerHeroes(numero));
    paginas.set(numero, cache);
  }
  return cache;
}

// Lista de héroes página a página (seis por página) con GET /heroes?pagina=N.
export function HeroesPaginados() {
  const { ids } = useEquipo();
  const [numero, setNumero] = useState(1);
  const [intento, setIntento] = useState(0);
  const [carga, setCarga] = useState<Estado>({ estado: "cargando" });

  useEffect(() => {
    let vigente = true;
    cachePagina(numero)
      .obtener()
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
  // «Actualizar»: invalida la página actual y la vuelve a pedir a la API.
  function actualizar() {
    cachePagina(numero).invalidar();
    reintentar();
  }

  const titulo = (conteo: string) => (
    <div className="titulo">
      <div>
        <p className="kicker">02 / EL ESCUADRÓN</p>
        <h2 id="titulo-arsenal">Arsenal de héroes</h2>
      </div>
      <span className="conteo">{conteo}</span>
    </div>
  );

  if (carga.estado === "cargando") {
    return (
      <>
        {titulo("…")}
        <p role="status" className="conteo">
          Cargando héroes…
        </p>
      </>
    );
  }
  if (carga.estado === "error") {
    return (
      <>
        {titulo("Sin conexión")}
        <div role="alert" className="error-catalogo">
          <h2>No pudimos cargar los héroes</h2>
          <p>{carga.mensaje}. Comprueba tu conexión y vuelve a intentarlo.</p>
          <button type="button" className="primario" onClick={reintentar}>
            Reintentar <span>↗</span>
          </button>
        </div>
      </>
    );
  }

  const { count, next, previous, results } = carga.pagina;
  const total = Math.max(1, Math.ceil(count / Math.max(1, results.length)));
  return (
    <>
      {titulo(`${results.length} / ${count} agentes`)}
      <nav className="barra-catalogo" aria-label="Páginas de héroes">
        <div className="roles">
          <button type="button" onClick={() => irA(numero - 1)} disabled={previous === null}>
            ← Página anterior
          </button>
          <button type="button" aria-pressed="true" tabIndex={-1}>
            Página {numero} de {total}
          </button>
          <button type="button" onClick={() => irA(numero + 1)} disabled={next === null}>
            Página siguiente →
          </button>
        </div>
        <button type="button" className="ver-briefing" onClick={actualizar}>
          Actualizar
        </button>
      </nav>
      {ids.length === 4 && (
        <p className="aviso-cupo" role="status">
          Equipo completo. Retira un agente para cambiar la formación.
        </p>
      )}
      <ListaTarjetas>
        {results.map((heroe) => (
          <li key={heroe.id}>
            <TarjetaHeroe heroe={heroe} />
          </li>
        ))}
      </ListaTarjetas>
    </>
  );
}
