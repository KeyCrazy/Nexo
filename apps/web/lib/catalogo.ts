import { esHeroe, esPaginaDeHeroes, pedir, type Heroe, type Pagina } from "./http";

// GET /heroes?pagina={pagina}: devuelve la página completa (count, next, previous, results).
export function obtenerHeroes(pagina: number): Promise<Pagina<Heroe>> {
  return pedir("/heroes?pagina=" + pagina, esPaginaDeHeroes);
}

// GET /heroes/{id}: devuelve un Heroe, no una lista ni una página.
export function obtenerHeroe(id: number): Promise<Heroe> {
  return pedir("/heroes/" + id, esHeroe);
}
