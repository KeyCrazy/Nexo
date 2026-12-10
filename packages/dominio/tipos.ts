import { z } from "zod";
import { esquemaCatalogo, esquemaHeroe, esquemaMision } from "./esquemas";

export type Heroe = z.infer<typeof esquemaHeroe>;
export type Mision = z.infer<typeof esquemaMision>;
export type Catalogo = z.infer<typeof esquemaCatalogo>;
