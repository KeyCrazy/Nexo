import { useState, useReducer } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import { sumarCreditos } from "../../../packages/dominio/reclutar";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { useCatalogo } from "./useCatalogo";
import { equipoReducer } from "../../../packages/dominio/equipo";

const URL_CATALOGO = (import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo";

function Central() {
  const { carga, recargar } = useCatalogo(URL_CATALOGO);
  const [misionId, setMisionId] = useState<number | null>(null);
  const [equipo, dispatch] = useReducer(equipoReducer, []);
  const [busqueda, setBusqueda] = useState("");
  function alReclutar(h: Heroe) {
  dispatch({ tipo: "añadir", heroe: h });
}


  const filtrados = carga.estado === "listo" ? filtrarHeroes(carga.datos.heroes, busqueda) : [];
  const misiones = carga.estado === "listo" ? carga.datos.misiones : [];
  const mision = etiquetaMision(misiones.find(m => m.id === misionId));
  const creditos = sumarCreditos(...equipo.map(h => h.coste));
  const resumen = resumirEquipo(equipo);
  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>Mi central</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
    {carga.estado === "cargando" ? <p role="status">Buscando héroes…</p> : carga.estado === "error" ? <div role="alert"><p>{carga.mensaje}</p><button onClick={recargar}>Reintentar</button></div> : <>
      <input type="search" placeholder="Buscar héroe..." value={busqueda} onChange={e => setBusqueda(e.target.value)}/>
      <section>
        <h2>Mi equipo ({equipo.length})</h2>
        <p>{equipo.map(h => h.nombre).join(", ") || "Aún no has reclutado a nadie"}</p>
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
  return <>
    {import.meta.env.DEV && <button onClick={() => setVisible(v => !v)}>{visible ? "Desmontar catálogo" : "Montar catálogo"}</button>}
    {visible && <Central />}
  </>;
}
