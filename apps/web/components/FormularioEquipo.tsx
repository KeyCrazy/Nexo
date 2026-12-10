"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import {
  equipoSchema,
  formularioEquipoSchema,
  mensajeServidor,
  type DatosEquipo,
  type FormularioEquipo as ValoresEquipo,
} from "../lib/formulario";

export type HeroeCorto = { id: number; nombre: string; rol: string };

type Props = {
  heroes: HeroeCorto[];
  textoBoton: string;
  valoresIniciales?: DatosEquipo;
  // Envía a la API. Si rechaza, el error se muestra en el formulario.
  alEnviar: (datos: DatosEquipo) => Promise<unknown>;
};

// Formulario de equipo con React Hook Form + zodResolver: integrantes dinámicos
// (añadir y quitar), errores junto a cada campo y errores del servidor.
export function FormularioEquipo({ heroes, textoBoton, valoresIniciales, alEnviar }: Props) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ValoresEquipo>({
    resolver: zodResolver(formularioEquipoSchema),
    defaultValues: {
      nombre: valoresIniciales?.nombre ?? "",
      integrantes: (valoresIniciales?.integrantes ?? [0, 0]).map((id) => ({ id })),
    },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "integrantes" });

  async function enviar(valores: ValoresEquipo) {
    // Se vuelve a comprobar con el esquema de la API: solo se envía data si success es true.
    const resultado = equipoSchema.safeParse({
      nombre: valores.nombre,
      integrantes: valores.integrantes.map((i) => i.id),
    });
    if (!resultado.success) {
      setError("root.servidor", { message: resultado.error.issues[0]?.message });
      return;
    }
    try {
      await alEnviar(resultado.data);
      if (!valoresIniciales) reset();
    } catch (error) {
      setError("root.servidor", { message: mensajeServidor(error) });
    }
  }

  const errorLista = errors.integrantes?.message ?? errors.integrantes?.root?.message;

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate aria-label={textoBoton}>
      <p>
        <label>
          Nombre del equipo{" "}
          <input aria-invalid={errors.nombre ? true : undefined} {...register("nombre")} />
        </label>{" "}
        {errors.nombre && <span role="alert">{errors.nombre.message}</span>}
      </p>

      <fieldset>
        <legend>Integrantes (2 a 4)</legend>
        {fields.map((campo, indice) => {
          const error = errors.integrantes?.[indice]?.id;
          return (
            <p key={campo.id}>
              <label>
                Integrante {indice + 1}{" "}
                <select
                  aria-invalid={error ? true : undefined}
                  {...register(`integrantes.${indice}.id`, { setValueAs: (v) => Number(v) })}
                >
                  <option value={0}>Elige un héroe</option>
                  {heroes.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.nombre} · {h.rol}
                    </option>
                  ))}
                </select>
              </label>{" "}
              <button type="button" onClick={() => remove(indice)} disabled={fields.length <= 2}>
                Quitar
              </button>{" "}
              {error && <span role="alert">{error.message}</span>}
            </p>
          );
        })}
        <button type="button" onClick={() => append({ id: 0 })} disabled={fields.length >= 4}>
          Añadir integrante
        </button>
        {errorLista && <p role="alert">{errorLista}</p>}
      </fieldset>

      <button type="submit" className="boton-primario" disabled={isSubmitting}>
        {isSubmitting ? "Enviando…" : textoBoton}
      </button>
      {errors.root?.servidor && (
        <p role="alert">{errors.root.servidor.message}. Corrige y vuelve a intentarlo.</p>
      )}
    </form>
  );
}
