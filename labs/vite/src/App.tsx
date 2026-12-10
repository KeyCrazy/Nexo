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
import { EstadoCatalogo } from "./EstadoCatalogo";
import { calcularPotencia } from "./potenciaWasm";
import { useMotorPotencia } from "./useMotorPotencia";

const URL_CATALOGO =
  (import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") +
  "/catalogo";

function Central() {
  const { carga, recargar } = useCatalogo(URL_CATALOGO);
  const [misionId, setMisionId] = useState<number | null>(null);
  const { ids, dispatch } = useEquipo();
  const motor = useMotorPotencia();
  const [busqueda, setBusqueda] = useState(
    () => new URLSearchParams(window.location.search).get("nombre") ?? "",
  );
  const [rol, setRol] = useState(
    () => new URLSearchParams(window.location.search).get("rol") ?? "",
  );
  useEffect(() => {
    window.history.replaceState(null, "", "?" + serializarFiltros(busqueda, rol));
  }, [busqueda, rol]);
  function alReclutar(h: Heroe) {
    dispatch({ tipo: "añadir", id: h.id });
  }

  const heroes = carga.estado === "listo" ? carga.datos.heroes : [];
  const equipo = ids
    .map((id) => heroes.find((h) => h.id === id))
    .filter((h): h is Heroe => h !== undefined);
  const roles = [...new Set(heroes.map((h) => h.rol))];
  const filtrados = filtrarHeroes(heroes, busqueda).filter((h) => rol === "" || h.rol === rol);
  const misiones = carga.estado === "listo" ? carga.datos.misiones : [];
  const mision = etiquetaMision(misiones.find((m) => m.id === misionId));
  const creditos = sumarCreditos(...equipo.map((h) => h.coste));
  const resumen = resumirEquipo(equipo);
  // La potencia se calcula con la media de WebAssembly (o con el fallback en JS).
  const potencia = calcularPotencia(equipo, motor.media);
  return (
    <main>
      <header>
        <p className="kicker">RETO 04 / MI LABORATORIO</p>
        <h1>Mi central</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>
      {carga.estado !== "listo" ? (
        <EstadoCatalogo
          estado={carga.estado}
          heroes={[]}
          error={carga.estado === "error" ? carga.mensaje : undefined}
          onReintentar={recargar}
          onSeleccionar={(id) => dispatch({ tipo: "añadir", id })}
        />
      ) : (
        <>
          <input
            type="search"
            placeholder="Buscar héroe..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <select value={rol} onChange={(e) => setRol(e.target.value)}>
            <option value="">Todos los roles</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <p>
            <small>Consulta: ?{serializarFiltros(busqueda, rol)}</small>
          </p>
          <section className="superficie equipo">
            <h2>Mi equipo ({equipo.length})</h2>
            <ul>
              {equipo.map((h) => (
                <li key={h.id}>
                  {h.nombre}{" "}
                  <button onClick={() => dispatch({ tipo: "retirar", id: h.id })}>Retirar</button>
                </li>
              ))}
            </ul>
            {equipo.length === 0 && <p>Aún no has reclutado a nadie</p>}
            <label>
              Misión:{" "}
              <select
                value={misionId ?? ""}
                onChange={(e) => setMisionId(e.target.value === "" ? null : Number(e.target.value))}
              >
                <option value="">Sin misión</option>
                {misiones.map((m) => (
                  <option key={m.id} value={m.id}>
                    {etiquetaMision(m).nombre}
                  </option>
                ))}
              </select>
            </label>
            <p>
              Misión: {mision.nombre} · Créditos: {creditos} / {mision.presupuesto} · Potencia:{" "}
              {potencia} · Roles: {resumen.roles.join(", ")}
            </p>
            <p>
              <small>
                Motor de potencia:{" "}
                {motor.origen === "wasm"
                  ? "WebAssembly (potencia.wasm)"
                  : motor.origen === "js"
                    ? "JavaScript (fallback: " + motor.motivo + ")"
                    : "cargando WebAssembly… (calculando con JavaScript)"}
              </small>
            </p>
            {creditos > mision.presupuesto && <p role="alert">Presupuesto superado</p>}
            {equipo.length >= 4 && <p role="status">Equipo completo (4/4)</p>}
            <button
              className="boton-primario"
              onClick={() => dispatch({ tipo: "vaciar" })}
              disabled={equipo.length === 0}
            >
              Vaciar equipo
            </button>
            <hr />
          </section>
          {filtrados.length === 0 ? (
            <EstadoCatalogo
              estado="listo"
              heroes={[]}
              onReintentar={recargar}
              onSeleccionar={(id) => dispatch({ tipo: "añadir", id })}
            />
          ) : (
            <div className="catalogo">
              {filtrados.map((heroe) => (
                <TarjetaHeroe key={heroe.id} heroe={heroe} onReclutar={alReclutar} />
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}

type ModoDemo = "cargando" | "error" | "vacio" | "lista";

function DemoEstadoCatalogo() {
  const [modo, setModo] = useState<ModoDemo>("lista");
  const [ultimo, setUltimo] = useState("");
  const heroesDemo = [
    { id: 37, nombre: "Raíz" },
    { id: 1, nombre: "Voltaria" },
  ];
  return (
    <details>
      <summary>Probar EstadoCatalogo</summary>
      <select value={modo} onChange={(e) => setModo(e.target.value as ModoDemo)}>
        <option value="cargando">Cargando</option>
        <option value="error">Error</option>
        <option value="vacio">Lista vacía</option>
        <option value="lista">Lista con héroes</option>
      </select>
      <EstadoCatalogo
        estado={modo === "cargando" || modo === "error" ? modo : "listo"}
        heroes={modo === "lista" ? heroesDemo : []}
        error="Error de prueba"
        onReintentar={() => setUltimo("Reintentar pulsado")}
        onSeleccionar={(id) => setUltimo("onSeleccionar recibió " + id)}
      />
      <p>{ultimo}</p>
    </details>
  );
}

export function App() {
  const [visible, setVisible] = useState(true);
  return (
    <EquipoProvider>
      {import.meta.env.DEV && (
        <button onClick={() => setVisible((v) => !v)}>
          {visible ? "Desmontar catálogo" : "Montar catálogo"}
        </button>
      )}
      {import.meta.env.DEV && <DemoEstadoCatalogo />}
      {visible && <Central />}
    </EquipoProvider>
  );
}
