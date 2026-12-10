"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useSesion } from "../context/sesion";
import { iniciarSesion, registrarUsuario } from "../lib/autenticacion";
import {
  credencialesSchema,
  mensajeServidor,
  type FormularioCredenciales,
} from "../lib/formulario";

type Modo = "ingresar" | "registrar";

// Formulario de acceso con React Hook Form + Zod: inicia sesión o crea una cuenta.
// La sesión recibida se guarda en Context (solo en memoria).
export function FormularioAcceso() {
  const router = useRouter();
  const { sesion, guardarSesion } = useSesion();
  const [modo, setModo] = useState<Modo>("ingresar");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormularioCredenciales>({
    resolver: zodResolver(credencialesSchema),
    defaultValues: { usuario: "", clave: "" },
  });

  // Solo se ejecuta si el esquema aceptó los datos; mientras espera, isSubmitting
  // desactiva el botón y evita un segundo envío.
  async function enviar(datos: FormularioCredenciales) {
    try {
      const nueva = await (modo === "ingresar" ? iniciarSesion(datos) : registrarUsuario(datos));
      guardarSesion(nueva);
      // ?siguiente=/ruta → vuelve a la página que pidió el login (solo rutas internas).
      const siguiente = new URLSearchParams(window.location.search).get("siguiente") ?? "/";
      const interna = siguiente.startsWith("/") && !siguiente.startsWith("//");
      router.push(interna ? siguiente : "/");
    } catch (error) {
      setError("root.servidor", { message: mensajeServidor(error) });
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
    <form
      onSubmit={handleSubmit(enviar)}
      noValidate
      aria-label={textoBoton}
      className="formulario-acceso"
    >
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
            autoComplete="username"
            aria-invalid={errors.usuario ? true : undefined}
            {...register("usuario")}
          />
        </label>{" "}
        {errors.usuario && <span role="alert">{errors.usuario.message}</span>}
      </p>
      <p>
        <label>
          Clave{" "}
          <input
            type="password"
            autoComplete={modo === "ingresar" ? "current-password" : "new-password"}
            aria-invalid={errors.clave ? true : undefined}
            {...register("clave")}
          />
        </label>{" "}
        {errors.clave && <span role="alert">{errors.clave.message}</span>}
      </p>
      {modo === "registrar" && <p>Usa una clave exclusiva para este ejercicio.</p>}
      <button type="submit" className="boton-primario" disabled={isSubmitting}>
        {isSubmitting ? (modo === "ingresar" ? "Ingresando…" : "Creando cuenta…") : textoBoton}
      </button>
      {errors.root?.servidor && <p role="alert">{errors.root.servidor.message}</p>}
    </form>
  );
}
