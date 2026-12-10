import { z } from "zod";

export const esquemaHeroe = z.object({
  id: z.number(),
  nombre: z.string(),
  rol: z.string(),
  coste: z.number(),
  fuerza: z.number(), //
  inteligencia: z.number(), // estadisticas
  velocidad: z.number(), //
  arte: z
    .object({
      //foto
      retrato: z.string(),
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
});

export const esquemaCatalogo = z.object({
  heroes: z.array(esquemaHeroe),
  misiones: z.array(esquemaMision),
});
