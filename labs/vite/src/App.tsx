import { useEffect, useState } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { type EstadoCarga } from "../../../packages/dominio/estado";
import { esquemaCatalogo } from "../../../packages/dominio/esquemas";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";

export function App() {
  const [carga, setCarga] = useState<EstadoCarga<Heroe[]>>({ estado: "cargando" });
  const [intento, setIntento] = useState(0);
  const [seleccionado, setSelecionado] = useState("");
  const [busqueda, setBusqueda] = useState("");
  function cambiarSelec(h: Heroe){
    setSelecionado(h.nombre);
  }
  useEffect(() => {
    const controller = new AbortController();
    setCarga({ estado: "cargando"});
    fetch((import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") + "/catalogo", { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error("No pudimos cargar los héroes"); return r.json(); })
      .then(datos => {
        const resultado = esquemaCatalogo.safeParse(datos);
        if (!resultado.success){
          const problema = resultado.error.issues[0];
          throw new Error("Catalogo invalido: "+problema.path.join(".")+"-->"+problema.message);
        }
        //if (!Array.isArray(datos.heroes)) throw new Error("Catálogo inválido"); 
        setCarga({estado: "listo", datos: resultado.data.heroes});
      })//                                                            mensaje era un objeto de tipo Error, no un mensaje
      .catch(e => { if (!controller.signal.aborted) setCarga({estado: "error", mensaje: e instanceof Error ? e.message : String(e)}); })
    return () => controller.abort();
  }, [intento]);
  const filtrados = carga.estado === "listo" ? filtrarHeroes(carga.datos, busqueda) : [];
  return <main>
    <header><p>RETO 04 / MI LABORATORIO</p><h1>Mi central</h1><p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p></header>
    {carga.estado === "cargando" ? <p role="status">Buscando héroes…</p> : carga.estado === "error" ? <div role="alert"><p>{carga.mensaje}</p><button onClick={() => setIntento(n => n + 1)}>Reintentar</button></div> : <>
      <input type="search" placeholder="Buscar héroe..." value={busqueda} onChange={e => setBusqueda(e.target.value)}/>
      <h2>{filtrados.length} héroes disponibles</h2>
      <p>heroe seleccionado: {seleccionado}</p>
      {filtrados.length === 0
      ? <p role="status">Ningún heroe coincide con "{busqueda}"</p>
      : <div className="catalogo">{filtrados.map(heroe => 
        <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={cambiarSelec}/>
      )}</div>}
    </>}
  </main>;
}
