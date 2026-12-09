import z from "zod";
import { esquemaHeroe } from "./esquemas";

export type Heroe = z.infer<typeof esquemaHeroe> //seria mejor que heroe surgiera del esquema zod

export type Mision = {
  id: number;
  nombre: string;
  presupuesto: number;
  objetivo: number;
  rolesRequeridos: string[];
};
