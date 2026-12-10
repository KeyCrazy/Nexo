import { z } from "zod";

export const esquemaHeroe = z.object({
  id: z.number(),
  nombre: z.string(),
  rol: z.string(),
  coste: z.number(),
  fuerza: z.number(), //
  inteligencia: z.number(), // estadisticas
  velocidad: z.number(), //
  // Textos y arte de la API v2: opcionales, la app funciona sin ellos.
  poder: z.string().optional(),
  descripcion: z.string().optional(),
  arte: z
    .object({
      //foto
      retrato: z.string(),
      cuerpoCompleto: z.string().optional(),
      columna: z.number(),
      fila: z.number(),
      columnas: z.number(),
      filas: z.number(),
    })
    .optional(),
});
export const esquemaMision = z.object({
  id: z.number(),
  nombre: z.string().nullable().optional(),
  presupuesto: z.number().nullable().optional(),
  objetivo: z.number(),
  rolesRequeridos: z.array(z.string()),
  // Las misiones creadas en coordinación pueden llegar sin riesgo ni descripción.
  riesgo: z.string().nullable().optional(),
  descripcion: z.string().nullable().optional(),
});

export const esquemaCatalogo = z.object({
  heroes: z.array(esquemaHeroe),
  misiones: z.array(esquemaMision),
});
