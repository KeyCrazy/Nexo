export type ResultadoPublicacion = { lista: boolean; frontend: number | null; api: number | null };

// Quita las barras finales para no pedir "https://x.app//catalogo".
function sinBarraFinal(url: string): string {
  return url.replace(/\/+$/, "");
}

// Status HTTP de un GET, o null si la petición no llegó a tener respuesta (red, DNS, TLS).
async function estado(url: string): Promise<number | null> {
  try {
    const respuesta = await fetch(url);
    return respuesta.status;
  } catch {
    return null;
  }
}

// Prueba de humo de la publicación: GET {frontend}/catalogo y GET {api}/salud a la vez.
// Un fallo de red en una no impide comprobar la otra; lista solo es true con 200 y 200.
// Se ejecuta con Node (scripts/verificar.ts), así no depende del CORS del navegador.
export async function comprobarPublicacion(
  frontend: string,
  api: string,
): Promise<ResultadoPublicacion> {
  const [estadoFrontend, estadoApi] = await Promise.all([
    estado(`${sinBarraFinal(frontend)}/catalogo`),
    estado(`${sinBarraFinal(api)}/salud`),
  ]);
  return {
    lista: estadoFrontend === 200 && estadoApi === 200,
    frontend: estadoFrontend,
    api: estadoApi,
  };
}
