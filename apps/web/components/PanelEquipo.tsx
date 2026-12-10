"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useEquipo } from "../context/equipo";
import { useSesion } from "../context/sesion";
import { crearEquipo } from "../lib/equipos";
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

  async function guardar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setGuardado({ estado: "guardando" });
    try {
      // Sin sesión se envía un token vacío: la API responde 401 y se muestra el error.
      // Tras guardar, la lista actualizada se consulta en /equipos.
      const equipo = await crearEquipo(sesion?.token ?? "", { nombre, integrantes: ids });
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

      <form onSubmit={guardar}>
        <label>
          Nombre del equipo{" "}
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </label>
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

      <Pendiente pasos={[5, 20]} titulo="Presupuesto, potencia y requisitos">
        Calcula coste, potencia y roles con resumirEquipo (paso 5) y compáralos con la misión. El
        nombre del equipo y los integrantes se validan con el formulario del paso 20.
      </Pendiente>
      <Pendiente pasos={[18, 21, 22]} titulo="Asignar">
        Valida la respuesta con interpretarEquipo (paso 21) y asigna el equipo a la misión con
        asignarEquipo por GraphQL (paso 22) o con crearAsignacion.
      </Pendiente>
    </aside>
  );
}
