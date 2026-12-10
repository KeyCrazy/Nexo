import { z } from "zod";

// ---------- Equipo ----------

export const nombreEquipo = z
  .string()
  .trim()
  .min(3, "El nombre necesita al menos 3 caracteres")
  .max(60, "El nombre admite como máximo 60 caracteres");

export const idHeroe = z
  .number({ error: "Elige un héroe" })
  .int("El ID debe ser un número entero")
  .positive("Elige un héroe");

const sinRepetir = (ids: number[]) => new Set(ids).size === ids.length;

// Lo que acepta la API: nombre recortado y de 2 a 4 IDs enteros positivos y únicos.
export const equipoSchema = z.object({
  nombre: nombreEquipo,
  integrantes: z
    .array(idHeroe)
    .min(2, "Elige al menos 2 integrantes")
    .max(4, "Como máximo 4 integrantes")
    .refine(sinRepetir, "No repitas integrantes"),
});

export type DatosEquipo = z.output<typeof equipoSchema>;

// Lee un <form> con un campo nombre y varios campos integrantes (FormData.getAll),
// convierte los IDs a número y devuelve el resultado discriminado de Zod.
export function leerFormulario(form: FormData) {
  const datos = {
    nombre: String(form.get("nombre") ?? ""),
    integrantes: form.getAll("integrantes").map((valor) => Number(valor)),
  };
  return equipoSchema.safeParse(datos);
}

// Forma del formulario con React Hook Form: useFieldArray necesita objetos, así que
// cada integrante es { id }. Reutiliza las mismas reglas que equipoSchema.
export const formularioEquipoSchema = z.object({
  nombre: nombreEquipo,
  integrantes: z
    .array(z.object({ id: idHeroe }))
    .min(2, "Elige al menos 2 integrantes")
    .max(4, "Como máximo 4 integrantes")
    .refine((lista) => sinRepetir(lista.map((i) => i.id)), "No repitas integrantes"),
});

export type FormularioEquipo = z.input<typeof formularioEquipoSchema>;

// ---------- Acceso ----------

export const credencialesSchema = z.object({
  usuario: z
    .string()
    .trim()
    .regex(/^[a-z0-9_-]{3,40}$/, "De 3 a 40 caracteres: minúsculas, números, _ o -"),
  clave: z
    .string()
    .min(10, "La clave necesita al menos 10 caracteres")
    .max(128, "La clave admite como máximo 128 caracteres"),
});

export type FormularioCredenciales = z.input<typeof credencialesSchema>;

// ---------- Misión ----------

export const ROLES = ["Vanguardia", "Control", "Soporte"] as const;

const entero = (campo: string, min: number, max: number) =>
  z
    .number({ error: campo + ": escribe un número" })
    .int(campo + ": debe ser entero")
    .min(min, `${campo}: de ${min} a ${max}`)
    .max(max, `${campo}: de ${min} a ${max}`);

export const misionSchema = z.object({
  nombre: z.string().trim().min(3, "De 3 a 60 caracteres").max(60, "De 3 a 60 caracteres"),
  lugarId: entero("Lugar", 1, 1_000_000),
  presupuesto: entero("Presupuesto", 1, 1000),
  objetivo: entero("Objetivo", 1, 400),
  rolesRequeridos: z
    .array(z.enum(ROLES))
    .min(1, "Marca al menos un rol")
    .max(3, "Como máximo 3 roles")
    .refine((roles) => new Set(roles).size === roles.length, "No repitas roles"),
});

export type FormularioMision = z.input<typeof misionSchema>;

// ---------- Errores del servidor ----------

// "status · mensaje" de un error de la API o de red, para mostrarlo en el formulario.
export function mensajeServidor(error: unknown) {
  const status = (error as { status?: number }).status;
  const mensaje = error instanceof Error ? error.message : String(error);
  return status ? status + " · " + mensaje : mensaje + ". Revisa tu conexión y reintenta.";
}
