"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useSesion } from "../context/sesion";
import { iniciarSesion, registrarUsuario, type Credenciales } from "../lib/autenticacion";

type Modo = "ingresar" | "registrar";

// Formulario de acceso: inicia sesión o crea una cuenta. La sesión recibida se guarda
// en Context (solo en memoria) y se vuelve a la campaña.
export function FormularioAcceso() {
  const router = useRouter();
  const { sesion, guardarSesion } = useSesion();
  const [modo, setModo] = useState<Modo>("ingresar");
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (enviando) return;
    setEnviando(true);
    setError(null);
    const datos: Credenciales = { usuario: usuario.trim(), clave };
    try {
      const nueva = await (modo === "ingresar" ? iniciarSesion(datos) : registrarUsuario(datos));
      guardarSesion(nueva);
      // ?siguiente=/ruta → vuelve a la página que pidió el login (solo rutas internas).
      const siguiente = new URLSearchParams(window.location.search).get("siguiente") ?? "/";
      const interna = siguiente.startsWith("/") && !siguiente.startsWith("//");
      router.push(interna ? siguiente : "/");
    } catch (e) {
      const status = (e as { status?: number }).status;
      const mensaje = e instanceof Error ? e.message : String(e);
      setError(
        status ? status + " · " + mensaje : mensaje + ". Revisa tu conexión y vuelve a intentarlo.",
      );
    } finally {
      setEnviando(false);
    }
  }

  if (sesion) {
    return (
      <p role="status">
        Conectado como <strong>{sesion.usuario.usuario}</strong> ({sesion.usuario.rol}).
      </p>
    );
  }

  const textoBoton = modo === "ingresar" ? "Ingresar" : "Crear cuenta";
  return (
    <form onSubmit={enviar} aria-label={textoBoton} className="formulario-acceso">
      <p>
        <button
          type="button"
          aria-pressed={modo === "ingresar"}
          onClick={() => setModo("ingresar")}
        >
          Ya tengo cuenta
        </button>{" "}
        <button
          type="button"
          aria-pressed={modo === "registrar"}
          onClick={() => setModo("registrar")}
        >
          Crear cuenta nueva
        </button>
      </p>
      <p>
        <label>
          Alias{" "}
          <input
            name="usuario"
            autoComplete="username"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            required
          />
        </label>
      </p>
      <p>
        <label>
          Clave{" "}
          <input
            name="clave"
            type="password"
            autoComplete={modo === "ingresar" ? "current-password" : "new-password"}
            value={clave}
            onChange={(e) => setClave(e.target.value)}
            required
          />
        </label>
      </p>
      {modo === "registrar" && (
        <p>
          Alias de 3 a 40 caracteres (minúsculas, números, _ o -) y clave de al menos 10 caracteres,
          exclusiva para este ejercicio.
        </p>
      )}
      <button type="submit" className="boton-primario" disabled={enviando}>
        {enviando ? (modo === "ingresar" ? "Ingresando…" : "Creando cuenta…") : textoBoton}
      </button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
