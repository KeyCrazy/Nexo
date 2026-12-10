import { crearCacheCatalogo } from "./cacheCatalogo";
import { cargarCatalogoServidor } from "./catalogoServidor";
import { API_NEXO } from "./config";

export type CatalogoCacheado = {
  datos: unknown;
  numero: number; // cuántas peticiones reales a la API van desde que arrancó el servidor
  cargadoEn: string;
  ms: number;
};

let peticiones = 0;

// Caché del catálogo público, compartida por la portada, /catalogo y /equipos dentro del
// mismo servidor. Solo datos públicos: nada de equipos ni tokens. Cada petición real se
// registra en la consola del servidor con su duración, para comparar antes/después.
export const catalogoPublico = crearCacheCatalogo<CatalogoCacheado>(async () => {
  const inicio = performance.now();
  const datos = await cargarCatalogoServidor(API_NEXO);
  const ms = Math.round(performance.now() - inicio);
  peticiones += 1;
  console.info(`[catálogo] petición #${peticiones} a la API en ${ms} ms`);
  return { datos, numero: peticiones, cargadoEn: new Date().toISOString(), ms };
});
