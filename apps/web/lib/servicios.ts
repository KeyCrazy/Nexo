// Los tres métodos del paso 17 juntos, como pide el taller para comprobarlos.
// Viven en catalogo.ts y equipos.ts; la petición común y los tipos, en http.ts.
export { obtenerHeroe, obtenerHeroes } from "./catalogo";
export { crearEquipo } from "./equipos";
export type { EntradaEquipo, Equipo, Heroe, Pagina } from "./http";
