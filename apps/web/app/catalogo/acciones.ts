"use server";

import { revalidatePath } from "next/cache";
import { catalogoPublico } from "../../lib/catalogoPublico";

// Botón «Actualizar»: invalida la caché y vuelve a pintar las páginas que usan el
// catálogo; la siguiente lectura hace una petición nueva a la API.
export async function actualizarCatalogo() {
  catalogoPublico.invalidar();
  revalidatePath("/catalogo");
  revalidatePath("/");
}
