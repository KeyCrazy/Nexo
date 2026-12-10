"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { z } from "zod";
import { crearEquipo } from "../lib/equipos";
import { equipoSchema } from "../lib/formulario";
import type { Equipo } from "../lib/http";
import { Pendiente } from "./Pendiente";

type Props = {
  misionId: number;
};

type EstadoGuardado =
  | { estado: "inicial" }
  | { estado: "guardando" }
  | { estado: "error"; mensaje: string }
  | { estado: "creado"; equipo: Equipo };

// Panel lateral de la formación: el equipo actual, sus cifras y el botón para guardar.
export function PanelEquipo({ misionId }: Props) {
  const { ids, despachar } = useEquipo();
  const { sesion, limpiarSesion } = useSesion();
  const [nombre, setNombre] = useState("");
  const [guardado, setGuardado] = useState<EstadoGuardado>({ estado: "inicial" });
  const [errores, setErrores] = useState<{ nombre?: string; integrantes?: string }>({});

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    // Mismo esquema que el formulario de equipo: solo se envía si success es true.
    const resultado = equipoSchema.safeParse({ nombre, integrantes: ids });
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
      const equipo = await crearEquipo(sesion?.token ?? "", resultado.data);
      setGuardado({ estado: "creado", equipo });
    } catch (error) {
      const status = (error as { status?: number }).status;
      // Con sesión, un 401 significa token revocado o vencido: se vuelve al login.
      if (status === 401 && sesion) limpiarSesion();
      const mensaje = error instanceof Error ? error.message : String(error);
      setGuardado({ estado: "error", mensaje: status ? status + " · " + mensaje : mensaje });
    }
  }

  return (
    <aside className="panel-equipo" aria-label="Tu equipo">
      <p className="kicker">
        Misión {misionId} · {ids.length} de 4 héroes
      </p>
      <ul>
        {ids.map((id) => (
          <li key={id}>
            Héroe {id}{" "}
            <button type="button" onClick={() => despachar({ tipo: "retirar", id })}>
              Retirar
            </button>
          </li>
        ))}
      </ul>
      {errores.integrantes && <p role="alert">{errores.integrantes}</p>}

      <form onSubmit={guardar} noValidate>
        <label>
          Nombre del equipo{" "}
          <input
            value={nombre}
            aria-invalid={errores.nombre ? true : undefined}
            onChange={(e) => setNombre(e.target.value)}
          />
        </label>
        {errores.nombre && <span role="alert"> {errores.nombre}</span>}
        <button type="submit" className="boton-primario" disabled={guardado.estado === "guardando"}>
          {guardado.estado === "guardando" ? "Guardando…" : "Guardar equipo"}
        </button>
      </form>
      {!sesion && (
        <p>
          Para guardar el equipo necesitas una sesión. <Link href="/ingresar">Ingresar</Link>
        </p>
      )}
      {guardado.estado === "error" && (
        <p role="alert">
          {guardado.mensaje}. Corrige el problema y pulsa «Guardar equipo» para reintentar.
        </p>
      )}
      {guardado.estado === "creado" && (
        <p role="status">
          Equipo «{guardado.equipo.nombre}» creado con id {guardado.equipo.id} · coste{" "}
          {guardado.equipo.coste} · potencia {guardado.equipo.potencia}
        </p>
      )}

      <Pendiente pasos={[5]} titulo="Presupuesto, potencia y requisitos">
        Calcula coste, potencia y roles con resumirEquipo (paso 5) y compáralos con la misión.
      </Pendiente>
      <Pendiente pasos={[18, 21, 22]} titulo="Asignar">
        Valida la respuesta con interpretarEquipo (paso 21) y asigna el equipo a la misión con
        asignarEquipo por GraphQL (paso 22) o con crearAsignacion.
      </Pendiente>
    </aside>
  );
}
