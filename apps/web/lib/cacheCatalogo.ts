// Caché en memoria para datos públicos (el catálogo). Guarda la promesa, no el valor:
// así dos lecturas simultáneas comparten la misma petición (deduplicación).
// No usar para datos privados: la caché es una sola para todas las sesiones.
export function crearCacheCatalogo<T>(cargar: () => Promise<T>): {
  obtener: () => Promise<T>;
  invalidar: () => void;
} {
  let actual: Promise<T> | null = null;

  function obtener(): Promise<T> {
    if (actual) return actual;
    // new Promise también captura un error síncrono de cargar().
    const peticion: Promise<T> = new Promise<T>((resolver) => resolver(cargar())).catch(
      (error: unknown) => {
        // Un fallo no se guarda: la siguiente lectura reintenta. Solo se borra si sigue
        // siendo la petición vigente (si ya se invalidó, no toca la caché nueva).
        if (actual === peticion) actual = null;
        throw error;
      },
    );
    actual = peticion;
    return peticion;
  }

  // La siguiente lectura vuelve a cargar. Una petición pendiente anterior sigue
  // resolviéndose para quien la esperaba, pero ya no es la caché.
  function invalidar() {
    actual = null;
  }

  return { obtener, invalidar };
}
