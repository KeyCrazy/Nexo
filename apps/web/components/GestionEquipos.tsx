"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSesion } from "../context/sesion";
import {
  actualizarAsignacion,
  actualizarEquipo,
  crearAsignacion,
  crearEquipo,
  eliminarAsignacion,
  eliminarEquipo,
  listarAsignaciones,
  listarEquipos,
  obtenerAsignacion,
  obtenerEquipo,
  reemplazarAsignacion,
  reemplazarEquipo,
} from "../lib/operaciones";
import type { Asignacion, Equipo } from "../lib/http";
import { nombreEquipo, type DatosEquipo } from "../lib/formulario";
import { FormularioEquipo, type HeroeCorto } from "./FormularioEquipo";

export type MisionCorta = { id: number; nombre: string };

type Datos =
  | { estado: "cargando" }
  | { estado: "error"; mensaje: string }
  | { estado: "listo"; equipos: Equipo[]; asignaciones: Asignacion[] };

type Aviso = { tipo: "ok" | "error"; texto: string } | null;

// "status · mensaje" para mostrar cualquier error de la API o de red.
function describir(error: unknown) {
  const status = (error as { status?: number }).status;
  const mensaje = error instanceof Error ? error.message : String(error);
  const pista = status === 409 ? " (si el equipo tiene asignaciones, elimínalas primero)" : "";
  return (status ? status + " · " : "") + mensaje + pista;
}

// Equipos y asignaciones de la cuenta: listar, crear, ver, editar (PATCH/PUT) y eliminar.
// Después de cada escritura vuelve a consultar las dos listas a la API.
export function GestionEquipos({
  misiones,
  heroes,
}: {
  misiones: MisionCorta[];
  heroes: HeroeCorto[];
}) {
  const { sesion, limpiarSesion } = useSesion();

  if (!sesion) {
    return (
      <section aria-label="Sin sesión">
        <p>
          Necesitas una sesión para ver tus equipos. <Link href="/ingresar">Ingresar</Link>
        </p>
      </section>
    );
  }

  // key={token}: al cambiar de cuenta el panel se monta de nuevo y no muestra
  // por un instante los datos privados de la sesión anterior.
  return (
    <PanelPrivado
      key={sesion.token}
      token={sesion.token}
      misiones={misiones}
      heroes={heroes}
      alExpirar={limpiarSesion}
    />
  );
}

function PanelPrivado({
  token,
  misiones,
  heroes,
  alExpirar,
}: {
  token: string;
  misiones: MisionCorta[];
  heroes: HeroeCorto[];
  alExpirar: () => void;
}) {
  const [datos, setDatos] = useState<Datos>({ estado: "cargando" });
  const [version, setVersion] = useState(0);
  const [aviso, setAviso] = useState<Aviso>(null);
  const [ocupado, setOcupado] = useState(false);
  const [detalle, setDetalle] = useState<string | null>(null);
  const [idBuscado, setIdBuscado] = useState("");

  useEffect(() => {
    let vigente = true;
    Promise.all([listarEquipos(token), listarAsignaciones(token)])
      .then(([equipos, asignaciones]) => {
        if (vigente) setDatos({ estado: "listo", equipos, asignaciones });
      })
      .catch((error) => {
        if (!vigente) return;
        // Token revocado o vencido: se limpia la sesión y se vuelve a pedir el login.
        if ((error as { status?: number }).status === 401) alExpirar();
        else setDatos({ estado: "error", mensaje: describir(error) });
      });
    return () => {
      vigente = false;
    };
  }, [token, version, alExpirar]);

  function recargar() {
    setDatos({ estado: "cargando" });
    setVersion((v) => v + 1);
  }

  // Ejecuta una escritura, muestra el resultado y vuelve a consultar las listas.
  async function ejecutar(accion: () => Promise<unknown>, exito: string) {
    setOcupado(true);
    try {
      await accion();
      setAviso({ tipo: "ok", texto: exito });
      recargar();
    } catch (error) {
      fallo(error);
    } finally {
      setOcupado(false);
    }
  }

  // Igual que ejecutar, pero para formularios: si la API rechaza, el error vuelve al
  // formulario para mostrarlo junto a sus campos (un 401 sigue llevando al login).
  async function escribir(accion: () => Promise<unknown>, exito: string) {
    try {
      await accion();
    } catch (error) {
      if ((error as { status?: number }).status === 401) alExpirar();
      throw error;
    }
    setAviso({ tipo: "ok", texto: exito });
    recargar();
  }

  async function ver(accion: () => Promise<Equipo | Asignacion>) {
    try {
      setDetalle(JSON.stringify(await accion()));
    } catch (error) {
      fallo(error);
    }
  }

  function fallo(error: unknown) {
    if ((error as { status?: number }).status === 401) alExpirar();
    else setAviso({ tipo: "error", texto: describir(error) });
  }

  const nombreMision = (id: number) => misiones.find((m) => m.id === id)?.nombre ?? "Misión " + id;

  return (
    <div className="gestion-equipos">
      <h2>Crear equipo</h2>
      <FormularioEquipo
        heroes={heroes}
        textoBoton="Crear equipo"
        alEnviar={(datos) => escribir(() => crearEquipo(token, datos), "Equipo creado")}
      />

      {/* GET /equipos/{id} con cualquier ID: el de otra cuenta responde 404. */}
      <form
        aria-label="Buscar equipo por ID"
        onSubmit={(e) => {
          e.preventDefault();
          setDetalle(null);
          setAviso(null);
          ver(() => obtenerEquipo(token, Number(idBuscado)));
        }}
      >
        <label>
          Buscar equipo por ID{" "}
          <input
            type="number"
            min={1}
            value={idBuscado}
            onChange={(e) => setIdBuscado(e.target.value)}
            required
          />
        </label>{" "}
        <button type="submit">Buscar</button>
      </form>

      {aviso && (
        <p role={aviso.tipo === "error" ? "alert" : "status"}>
          {aviso.texto}
          {aviso.tipo === "error" && ". Corrige el problema y vuelve a intentarlo."}
        </p>
      )}
      {detalle && (
        <p role="status">
          Detalle recibido: <code>{detalle}</code>
        </p>
      )}

      {datos.estado === "cargando" && <p role="status">Consultando equipos y asignaciones…</p>}
      {datos.estado === "error" && (
        <div role="alert">
          <p>No se pudo consultar: {datos.mensaje}</p>
          <button type="button" onClick={recargar}>
            Reintentar
          </button>
        </div>
      )}
      {datos.estado === "listo" && (
        <>
          <section aria-labelledby="titulo-equipos">
            <h2 id="titulo-equipos">Equipos ({datos.equipos.length})</h2>
            {datos.equipos.length === 0 && <p>Todavía no tienes equipos.</p>}
            <ul>
              {datos.equipos.map((equipo) => (
                <FilaEquipo
                  key={equipo.id + ":" + equipo.nombre + ":" + equipo.integrantes.join()}
                  equipo={equipo}
                  misiones={misiones}
                  heroes={heroes}
                  ocupado={ocupado}
                  alVer={() => ver(() => obtenerEquipo(token, equipo.id))}
                  alRenombrar={(nombre) =>
                    ejecutar(
                      () => actualizarEquipo(token, equipo.id, { nombre }),
                      "Nombre actualizado (PATCH)",
                    )
                  }
                  alReemplazar={(datos) =>
                    escribir(
                      () => reemplazarEquipo(token, equipo.id, datos),
                      "Equipo reemplazado (PUT)",
                    )
                  }
                  alEliminar={() =>
                    ejecutar(() => eliminarEquipo(token, equipo.id), "Equipo eliminado")
                  }
                  alAsignar={(misionId) =>
                    ejecutar(
                      () => crearAsignacion(token, { equipoId: equipo.id, misionId }),
                      "Asignación creada",
                    )
                  }
                />
              ))}
            </ul>
          </section>

          <section aria-labelledby="titulo-asignaciones">
            <h2 id="titulo-asignaciones">Asignaciones ({datos.asignaciones.length})</h2>
            {datos.asignaciones.length === 0 && <p>Todavía no tienes asignaciones.</p>}
            <ul>
              {datos.asignaciones.map((asignacion) => (
                <FilaAsignacion
                  key={asignacion.id + ":" + asignacion.equipoId + ":" + asignacion.misionId}
                  asignacion={asignacion}
                  equipos={datos.equipos}
                  misiones={misiones}
                  nombreMision={nombreMision}
                  ocupado={ocupado}
                  alVer={() => ver(() => obtenerAsignacion(token, asignacion.id))}
                  alCambiarMision={(misionId) =>
                    ejecutar(
                      () => actualizarAsignacion(token, asignacion.id, { misionId }),
                      "Misión cambiada (PATCH)",
                    )
                  }
                  alReemplazar={(equipoId, misionId) =>
                    ejecutar(
                      () => reemplazarAsignacion(token, asignacion.id, { equipoId, misionId }),
                      "Asignación reemplazada (PUT)",
                    )
                  }
                  alEliminar={() =>
                    ejecutar(() => eliminarAsignacion(token, asignacion.id), "Asignación eliminada")
                  }
                />
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}

function SelectorMision({
  misiones,
  valor,
  alCambiar,
}: {
  misiones: MisionCorta[];
  valor: number;
  alCambiar: (id: number) => void;
}) {
  return (
    <select aria-label="Misión" value={valor} onChange={(e) => alCambiar(Number(e.target.value))}>
      {misiones.map((m) => (
        <option key={m.id} value={m.id}>
          {m.nombre}
        </option>
      ))}
    </select>
  );
}

function FilaEquipo(props: {
  equipo: Equipo;
  misiones: MisionCorta[];
  heroes: HeroeCorto[];
  ocupado: boolean;
  alVer: () => void;
  alRenombrar: (nombre: string) => void;
  alReemplazar: (datos: DatosEquipo) => Promise<unknown>;
  alEliminar: () => void;
  alAsignar: (misionId: number) => void;
}) {
  const { equipo, misiones, ocupado } = props;
  const [nombre, setNombre] = useState(equipo.nombre);
  const [errorNombre, setErrorNombre] = useState<string | null>(null);
  const [editando, setEditando] = useState(false);
  const [misionId, setMisionId] = useState(misiones[0]?.id ?? 1);

  // PATCH solo con un nombre válido (mismas reglas que el formulario de equipo).
  function renombrar() {
    const resultado = nombreEquipo.safeParse(nombre);
    if (!resultado.success) {
      setErrorNombre(resultado.error.issues[0]?.message ?? "Nombre inválido");
      return;
    }
    setErrorNombre(null);
    props.alRenombrar(resultado.data);
  }

  return (
    <li>
      <p>
        <strong>{equipo.nombre}</strong> · id {equipo.id} · integrantes{" "}
        {equipo.integrantes.join(", ")} · coste {equipo.coste} · potencia {equipo.potencia} · roles{" "}
        {equipo.roles.join(", ")}
      </p>
      <label>
        Nombre{" "}
        <input
          value={nombre}
          aria-invalid={errorNombre ? true : undefined}
          onChange={(e) => setNombre(e.target.value)}
        />
      </label>{" "}
      <button type="button" disabled={ocupado} onClick={renombrar}>
        Cambiar nombre
      </button>{" "}
      {errorNombre && <span role="alert">{errorNombre}</span>}{" "}
      <button type="button" onClick={props.alVer}>
        Ver
      </button>{" "}
      <button type="button" onClick={() => setEditando((v) => !v)} aria-expanded={editando}>
        {editando ? "Cancelar reemplazo" : "Reemplazar"}
      </button>{" "}
      <button type="button" disabled={ocupado} onClick={props.alEliminar}>
        Eliminar
      </button>{" "}
      <SelectorMision misiones={misiones} valor={misionId} alCambiar={setMisionId} />{" "}
      <button type="button" disabled={ocupado} onClick={() => props.alAsignar(misionId)}>
        Asignar a misión
      </button>
      {editando && (
        <FormularioEquipo
          heroes={props.heroes}
          textoBoton="Reemplazar equipo (PUT)"
          valoresIniciales={{ nombre: equipo.nombre, integrantes: equipo.integrantes }}
          alEnviar={props.alReemplazar}
        />
      )}
    </li>
  );
}

function FilaAsignacion(props: {
  asignacion: Asignacion;
  equipos: Equipo[];
  misiones: MisionCorta[];
  nombreMision: (id: number) => string;
  ocupado: boolean;
  alVer: () => void;
  alCambiarMision: (misionId: number) => void;
  alReemplazar: (equipoId: number, misionId: number) => void;
  alEliminar: () => void;
}) {
  const { asignacion, equipos, misiones, ocupado } = props;
  const [misionId, setMisionId] = useState(asignacion.misionId);
  const [equipoId, setEquipoId] = useState(asignacion.equipoId);
  const nombreEquipo =
    equipos.find((e) => e.id === asignacion.equipoId)?.nombre ?? "Equipo " + asignacion.equipoId;

  return (
    <li>
      <p>
        <strong>#{asignacion.id}</strong> · {nombreEquipo} →{" "}
        {props.nombreMision(asignacion.misionId)}
      </p>
      <select
        aria-label="Equipo"
        value={equipoId}
        onChange={(e) => setEquipoId(Number(e.target.value))}
      >
        {equipos.map((e) => (
          <option key={e.id} value={e.id}>
            {e.nombre}
          </option>
        ))}
      </select>{" "}
      <SelectorMision misiones={misiones} valor={misionId} alCambiar={setMisionId} />{" "}
      <button type="button" onClick={props.alVer}>
        Ver
      </button>{" "}
      <button type="button" disabled={ocupado} onClick={() => props.alCambiarMision(misionId)}>
        Cambiar misión
      </button>{" "}
      <button
        type="button"
        disabled={ocupado}
        onClick={() => props.alReemplazar(equipoId, misionId)}
      >
        Reemplazar
      </button>{" "}
      <button type="button" disabled={ocupado} onClick={props.alEliminar}>
        Eliminar
      </button>
    </li>
  );
}
