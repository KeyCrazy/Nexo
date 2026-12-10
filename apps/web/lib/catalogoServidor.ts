export async function cargarCatalogoServidor(api: string): Promise<unknown> {
  // "https://.../v2/" y "https://.../v2" deben pedir la misma URL.
  const base = api.replace(/\/+$/, "");
  // Si falla la red, fetch lanza y el error se propaga tal cual.
  const respuesta = await fetch(base + "/catalogo", { cache: "no-store" });
  if (!respuesta.ok) {
    throw Object.assign(new Error("Error " + respuesta.status + " al cargar el catálogo"), {
      status: respuesta.status,
    });
  }
  return respuesta.json();
}
