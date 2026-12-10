import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { sumarCreditos } from "../../../packages/dominio/reclutar";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { useCatalogo } from "./useCatalogo";
import { EquipoProvider, useEquipo } from "./EquipoContext";
import { serializarFiltros } from "../../../packages/dominio/filtros";

const URL_CATALOGO = (import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo";

function Central() {
  const { carga, recargar } = useCatalogo(URL_CATALOGO);
  const [misionId, setMisionId] = useState<number | null>(null);
  const { ids, dispatch } = useEquipo();
  const [busqueda, setBusqueda] = useState(() => new URLSearchParams(window.location.search).get("nombre") ?? "");
  const [rol, setRol] = useState(() => new URLSearchParams(window.location.search).get("rol") ?? "");
  useEffect(() => {
    window.history.replaceState(null, "", "?" + serializarFiltros(busqueda, rol));
  }, [busqueda, rol]);
  function alReclutar(h: Heroe) {
    dispatch({ tipo: "añadir", id: h.id });
  }

  const heroes = carga.estado === "listo" ? carga.datos.heroes : [];
  const equipo = ids
    .map(id => heroes.find(h => h.id === id))
    .filter((h): h is Heroe => h !== undefined);
  const roles = [...new Set(heroes.map(h => h.rol))];
  const filtrados = filtrarHeroes(heroes, busqueda).filter(h => rol === "" || h.rol === rol);
  const misiones = carga.estado === "listo" ? carga.datos.misiones : [];
  const mision = etiquetaMision(misiones.find(m => m.id === misionId));
  const creditos = sumarCreditos(...equipo.map(h => h.coste));
  const resumen = resumirEquipo(equipo);
  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>Mi central</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
    {carga.estado === "cargando" ? <p role="status">Buscando héroes…</p> : carga.estado === "error" ? <div role="alert"><p>{carga.mensaje}</p><button onClick={recargar}>Reintentar</button></div> : <>
      <input type="search" placeholder="Buscar héroe..." value={busqueda} onChange={e => setBusqueda(e.target.value)}/>
      <select value={rol} onChange={e => setRol(e.target.value)}>
        <option value="">Todos los roles</option>
        {roles.map(r => <option key={r} value={r}>{r}</option>)}
      </select>
      <p><small>Consulta: ?{serializarFiltros(busqueda, rol)}</small></p>
      <section>
        <h2>Mi equipo ({equipo.length})</h2>
        <ul>
          {equipo.map(h => <li key={h.id}>{h.nombre} <button onClick={() => dispatch({ tipo: "retirar", id: h.id })}>Retirar</button></li>)}
        </ul>
        {equipo.length === 0 && <p>Aún no has reclutado a nadie</p>}
        <label>
        Misión:{" "}
        <select value={misionId ?? ""} onChange={e => setMisionId(e.target.value === "" ? null : Number(e.target.value))}>
          <option value="">Sin misión</option>
          {misiones.map(m => <option key={m.id} value={m.id}>{etiquetaMision(m).nombre}</option>)}
        </select>
        </label>
        <p>Misión: {mision.nombre} · Créditos: {creditos} / {mision.presupuesto} · Potencia: {resumen.potencia} · Roles: {resumen.roles.join(", ")}</p>
        {creditos > mision.presupuesto && <p role="alert">Presupuesto superado</p>}
        {equipo.length >= 4 && <p role="status">Equipo completo (4/4)</p>}
        <button onClick={() => dispatch({ tipo: "vaciar" })} disabled={equipo.length === 0}>Vaciar equipo</button>
        <hr />
      </section>
      {filtrados.length === 0
      ? <p role="status">Ningún heroe coincide con "{busqueda}"</p>
      : <div className="catalogo">{filtrados.map(heroe => 
        <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={alReclutar}/>
      )}</div>}
    </>}
  </main>;
}

export function App() {
  const [visible, setVisible] = useState(true);
  return <EquipoProvider>
    {import.meta.env.DEV && <button onClick={() => setVisible(v => !v)}>{visible ? "Desmontar catálogo" : "Montar catálogo"}</button>}
    {visible && <Central />}
  </EquipoProvider>;
}
