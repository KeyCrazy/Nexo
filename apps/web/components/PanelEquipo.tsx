"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { resumirEquipo } from "../../../packages/dominio/resumir";
import type { Heroe, Mision } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { crearEquipo } from "../lib/equipos";
import { equipoSchema } from "../lib/formulario";
import { describirError, type Equipo } from "../lib/http";
import { RetratoMini } from "./ArteHeroe";
import { AsignarMision } from "./AsignarMision";
import { ImportarSeleccion } from "./ImportarSeleccion";

type Props = {
  mision: Mision;
  // Héroes del equipo, ya buscados en el catálogo a partir de los IDs del contexto.
  equipo: Heroe[];
  alVerBriefing: () => void;
};

type EstadoGuardado =
  | { estado: "inicial" }
  | { estado: "guardando" }
  | { estado: "error"; mensaje: string }
  | { estado: "creado"; equipo: Equipo };

// Planificador de la misión (panel lateral): plazas del equipo, presupuesto, potencia y
// roles calculados con resumirEquipo (paso 5) frente a la misión, y el formulario que
// guarda el equipo en la API y lo asigna a la misión.
export function PanelEquipo({ mision, equipo, alVerBriefing }: Props) {
  const { ids, despachar } = useEquipo();
  const { sesion, limpiarSesion } = useSesion();
  const [nombreEquipo, setNombreEquipo] = useState("");
  const [guardado, setGuardado] = useState<EstadoGuardado>({ estado: "inicial" });
  const [errores, setErrores] = useState<{ nombre?: string; integrantes?: string }>({});

  const { nombre, presupuesto } = etiquetaMision(mision);
  const { coste, potencia, roles } = resumirEquipo(equipo);
  const excedido = coste > presupuesto;
  const comprobaciones = [
    { texto: `${equipo.length} de 4 plazas · mínimo 2`, ok: equipo.length >= 2 },
    {
      texto: excedido
        ? `Excedes el presupuesto en ${coste - presupuesto} créditos`
        : `${presupuesto - coste} créditos disponibles`,
      ok: !excedido,
    },
    {
      texto:
        potencia >= mision.objetivo
          ? "Potencia requerida alcanzada"
          : `Faltan ${mision.objetivo - potencia} puntos de potencia`,
      ok: potencia >= mision.objetivo,
    },
    ...mision.rolesRequeridos.map((rol) => ({ texto: rol, ok: roles.includes(rol) })),
  ];
  const apto = comprobaciones.every((c) => c.ok);

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    // Mismo esquema que el formulario de equipo: solo se envía si success es true.
    const resultado = equipoSchema.safeParse({ nombre: nombreEquipo, integrantes: ids });
    if (!resultado.success) {
      const { fieldErrors } = z.flattenError(resultado.error);
      setErrores({ nombre: fieldErrors.nombre?.[0], integrantes: fieldErrors.integrantes?.[0] });
      setGuardado({ estado: "inicial" });
      return;
    }
    setErrores({});
    setGuardado({ estado: "guardando" });
    try {
      // Sin sesión se envía un token vacío: la API responde 401 y se muestra el error.
      // Tras guardar, la lista actualizada se consulta en /equipos.
      const creado = await crearEquipo(sesion?.token ?? "", resultado.data);
      setGuardado({ estado: "creado", equipo: creado });
    } catch (error) {
      const status = (error as { status?: number }).status;
      // Con sesión, un 401 significa token revocado o vencido: se vuelve al login.
      if (status === 401 && sesion) limpiarSesion();
      // crearEquipo ya pasó el JSON por interpretarEquipo: aquí se distingue un formato
      // inesperado (ErrorFormato) de un rechazo HTTP o de un fallo de red.
      setGuardado({ estado: "error", mensaje: describirError(error) });
    }
  }

  return (
    <aside id="equipo" className="panel-equipo" aria-label="Tu equipo">
      <div className="cabecera-equipo">
        <span>PLANIFICADOR DE MISIÓN</span>
        <span className={apto ? "estado-listo" : "estado-pendiente"}>
          {apto ? "Equipo apto" : "En preparación"}
        </span>
      </div>
      <h2>{nombre}</h2>
      {mision.descripcion && <p>{mision.descripcion}</p>}
      <button type="button" className="ver-briefing" onClick={alVerBriefing}>
        Ver requisitos de esta misión ↗
      </button>
      <div className="recordatorio-mision">
        <span>2–4 héroes</span>
        <span>Máx. {presupuesto} cr.</span>
        <span>Mín. {mision.objetivo} pts</span>
        <p>
          Roles: <strong>{mision.rolesRequeridos.join(" + ")}</strong>
        </p>
      </div>
      <div className="nivel-mision">
        <span>
          Riesgo <b>{mision.riesgo ?? "Sin evaluar"}</b>
        </span>
        <span>
          Objetivo <b>{mision.objetivo} pts</b>
        </span>
      </div>

      <div className="subtitulo-equipo">
        <h3>Tu formación</h3>
        <span>{equipo.length}/4</span>
        <button type="button" disabled={!ids.length} onClick={() => despachar({ tipo: "vaciar" })}>
          Vaciar
        </button>
      </div>
      <div className="puestos">
        {[0, 1, 2, 3].map((plaza) => {
          const heroe = equipo[plaza];
          return (
            <div key={plaza}>
              {heroe ? (
                <>
                  <RetratoMini heroe={heroe} />
                  <div className="miembro">
                    <strong>{heroe.nombre}</strong>
                    <small>
                      {heroe.rol} · {heroe.coste} cr.
                    </small>
                  </div>
                  <button
                    type="button"
                    aria-label={`Retirar a ${heroe.nombre}`}
                    onClick={() => despachar({ tipo: "retirar", id: heroe.id })}
                  >
                    ×
                  </button>
                </>
              ) : (
                <>
                  <span className="plaza-vacia">+</span>
                  <span>Recluta un agente</span>
                </>
              )}
            </div>
          );
        })}
      </div>
      {errores.integrantes && <p role="alert">{errores.integrantes}</p>}

      <div className={`indicador ${excedido ? "excedido" : ""}`}>
        <div>
          <span>Presupuesto</span>
          <strong>
            {coste}
            <small> / {presupuesto} cr.</small>
          </strong>
        </div>
        <progress
          value={Math.min(coste, presupuesto)}
          max={presupuesto}
          aria-label="Presupuesto utilizado"
        />
      </div>
      <div className="indicador">
        <div>
          <span>Potencia del equipo</span>
          <strong>
            {potencia}
            <small> / {mision.objetivo}</small>
          </strong>
        </div>
        <progress
          value={Math.min(potencia, mision.objetivo)}
          max={mision.objetivo}
          aria-label="Potencia requerida alcanzada"
        />
      </div>
      <ul className="comprobaciones" aria-label="Requisitos de la misión">
        {comprobaciones.map((c) => (
          <li key={c.texto} className={c.ok ? "cumplido" : "pendiente"}>
            <span aria-label={c.ok ? "Cumplido" : "Pendiente"}>{c.ok ? "✓" : "○"}</span>
            {c.texto}
          </li>
        ))}
      </ul>

      <div className="estado-despliegue">
        <span>{apto ? "LISTO PARA LA MISIÓN" : "PREPARANDO EL DESPLIEGUE"}</span>
        <p>
          {apto
            ? "Tu escuadrón cumple las condiciones. Ponle nombre y guárdalo en la central."
            : "Completa los requisitos: de 2 a 4 héroes, presupuesto, potencia y roles."}
        </p>
      </div>

      <form className="guardar-equipo" onSubmit={guardar} noValidate>
        <label>
          Nombre del equipo
          <input
            value={nombreEquipo}
            placeholder="Escuadrón Amanecer"
            aria-invalid={errores.nombre ? true : undefined}
            onChange={(e) => setNombreEquipo(e.target.value)}
          />
        </label>
        {errores.nombre && <span role="alert">{errores.nombre}</span>}
        <button type="submit" className="primario" disabled={guardado.estado === "guardando"}>
          {guardado.estado === "guardando" ? "Guardando…" : "Guardar equipo"}
          <span>↗</span>
        </button>
      </form>
      {!sesion && (
        <p className="nota">
          Para guardar el equipo necesitas una sesión. <Link href="/ingresar">Ingresar</Link>
        </p>
      )}
      {guardado.estado === "error" && (
        <p role="alert">
          {guardado.mensaje}. Corrige el problema y pulsa «Guardar equipo» para reintentar.
        </p>
      )}
      {guardado.estado === "creado" && (
        <p role="status" className="resultado">
          Equipo «{guardado.equipo.nombre}» creado con id {guardado.equipo.id} · coste{" "}
          {guardado.equipo.coste} · potencia {guardado.equipo.potencia}
        </p>
      )}
      {guardado.estado === "creado" && sesion && (
        <AsignarMision
          key={guardado.equipo.id}
          token={sesion.token}
          equipoId={guardado.equipo.id}
          misionId={mision.id}
          alExpirar={limpiarSesion}
        />
      )}

      <details className="importar-equipo">
        <summary>Importar una selección guardada</summary>
        <ImportarSeleccion />
      </details>
      <small className="nota">
        La formación vive en esta sesión del navegador. «Guardar equipo» la envía a la API.
      </small>
    </aside>
  );
}
