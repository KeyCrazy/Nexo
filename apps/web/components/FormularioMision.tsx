"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useSesion } from "../context/sesion";
import { crearMision, type MisionCreada, type Rol } from "../lib/misiones";

const ROLES: Rol[] = ["Vanguardia", "Control", "Soporte"];

// Publicar misión. La cabecera solo enlaza aquí al coordinador, pero quien decide es
// la API: un operador que envíe el formulario recibe 403 y se le muestra.
export function FormularioMision() {
  const { sesion, limpiarSesion } = useSesion();
  const [nombre, setNombre] = useState("");
  const [lugarId, setLugarId] = useState("1");
  const [presupuesto, setPresupuesto] = useState("100");
  const [objetivo, setObjetivo] = useState("100");
  const [roles, setRoles] = useState<Rol[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<
    { tipo: "ok"; mision: MisionCreada } | { tipo: "error"; texto: string } | null
  >(null);

  if (!sesion) {
    return (
      <p>
        Necesitas una sesión de coordinación.{" "}
        <Link href="/ingresar?siguiente=/coordinacion">Ingresar</Link>
      </p>
    );
  }
  const token = sesion.token;

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEnviando(true);
    try {
      const mision = await crearMision(token, {
        nombre,
        lugarId: Number(lugarId),
        presupuesto: Number(presupuesto),
        objetivo: Number(objetivo),
        rolesRequeridos: roles,
      });
      setResultado({ tipo: "ok", mision });
    } catch (error) {
      const status = (error as { status?: number }).status;
      if (status === 401) limpiarSesion();
      const mensaje = error instanceof Error ? error.message : String(error);
      const texto =
        status === 403
          ? "403 · Acceso denegado: " + mensaje
          : (status ? status + " · " : "") + mensaje;
      setResultado({ tipo: "error", texto });
    } finally {
      setEnviando(false);
    }
  }

  const alternarRol = (rol: Rol) =>
    setRoles((actual) =>
      actual.includes(rol) ? actual.filter((r) => r !== rol) : [...actual, rol],
    );

  return (
    <form onSubmit={enviar} aria-label="Publicar misión">
      <p>
        Sesión: {sesion.usuario.usuario} · rol <strong>{sesion.usuario.rol}</strong>
      </p>
      <p>
        <label>
          Nombre <input value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </label>
      </p>
      <p>
        <label>
          Lugar (id){" "}
          <input
            type="number"
            min={1}
            value={lugarId}
            onChange={(e) => setLugarId(e.target.value)}
          />
        </label>{" "}
        <label>
          Presupuesto (1 a 1000){" "}
          <input
            type="number"
            min={1}
            max={1000}
            value={presupuesto}
            onChange={(e) => setPresupuesto(e.target.value)}
          />
        </label>{" "}
        <label>
          Objetivo (1 a 400){" "}
          <input
            type="number"
            min={1}
            max={400}
            value={objetivo}
            onChange={(e) => setObjetivo(e.target.value)}
          />
        </label>
      </p>
      <fieldset>
        <legend>Roles requeridos</legend>
        {ROLES.map((rol) => (
          <label key={rol}>
            <input
              type="checkbox"
              checked={roles.includes(rol)}
              onChange={() => alternarRol(rol)}
            />{" "}
            {rol}{" "}
          </label>
        ))}
      </fieldset>
      <button type="submit" className="boton-primario" disabled={enviando}>
        {enviando ? "Publicando…" : "Publicar misión"}
      </button>
      {resultado?.tipo === "ok" && (
        <p role="status">
          Misión «{resultado.mision.nombre}» publicada con id {resultado.mision.id}.
        </p>
      )}
      {resultado?.tipo === "error" && <p role="alert">{resultado.texto}</p>}
    </form>
  );
}
