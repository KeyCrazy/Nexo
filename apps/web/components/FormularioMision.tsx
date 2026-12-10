"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSesion } from "../context/sesion";
import {
  ROLES,
  mensajeServidor,
  misionSchema,
  type FormularioMision as Valores,
} from "../lib/formulario";
import { crearMision, type MisionCreada } from "../lib/misiones";

const numero = { setValueAs: (v: string) => (v === "" ? undefined : Number(v)) };

// Publicar misión con React Hook Form + Zod. La cabecera solo enlaza aquí al coordinador,
// pero quien decide es la API: un operador que envíe el formulario recibe 403.
export function FormularioMision() {
  const { sesion, limpiarSesion } = useSesion();
  const [creada, setCreada] = useState<MisionCreada | null>(null);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Valores>({
    resolver: zodResolver(misionSchema),
    defaultValues: { nombre: "", lugarId: 1, presupuesto: 100, objetivo: 100, rolesRequeridos: [] },
  });

  if (!sesion) {
    return (
      <p>
        Necesitas una sesión de coordinación.{" "}
        <Link href="/ingresar?siguiente=/coordinacion">Ingresar</Link>
      </p>
    );
  }
  const token = sesion.token;

  async function enviar(valores: Valores) {
    const resultado = misionSchema.safeParse(valores);
    if (!resultado.success) return;
    setCreada(null);
    try {
      setCreada(await crearMision(token, resultado.data));
    } catch (error) {
      const status = (error as { status?: number }).status;
      if (status === 401) limpiarSesion();
      const texto = mensajeServidor(error);
      setError("root.servidor", {
        message: status === 403 ? texto + " (acceso denegado para tu rol)" : texto,
      });
    }
  }

  const error = (campo: keyof Valores) =>
    errors[campo] && <span role="alert">{errors[campo]?.message}</span>;

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate aria-label="Publicar misión">
      <p>
        Sesión: {sesion.usuario.usuario} · rol <strong>{sesion.usuario.rol}</strong>
      </p>
      <p>
        <label>
          Nombre <input aria-invalid={errors.nombre ? true : undefined} {...register("nombre")} />
        </label>{" "}
        {error("nombre")}
      </p>
      <p>
        <label>
          Lugar (id) <input type="number" {...register("lugarId", numero)} />
        </label>{" "}
        {error("lugarId")}
      </p>
      <p>
        <label>
          Presupuesto (1 a 1000) <input type="number" {...register("presupuesto", numero)} />
        </label>{" "}
        {error("presupuesto")}
      </p>
      <p>
        <label>
          Objetivo (1 a 400) <input type="number" {...register("objetivo", numero)} />
        </label>{" "}
        {error("objetivo")}
      </p>
      <fieldset>
        <legend>Roles requeridos</legend>
        {ROLES.map((rol) => (
          <label key={rol}>
            <input type="checkbox" value={rol} {...register("rolesRequeridos")} /> {rol}{" "}
          </label>
        ))}
        {error("rolesRequeridos")}
      </fieldset>
      <button type="submit" className="boton-primario" disabled={isSubmitting}>
        {isSubmitting ? "Publicando…" : "Publicar misión"}
      </button>
      {creada && (
        <p role="status">
          Misión «{creada.nombre}» publicada con id {creada.id}.
        </p>
      )}
      {errors.root?.servidor && <p role="alert">{errors.root.servidor.message}</p>}
    </form>
  );
}
