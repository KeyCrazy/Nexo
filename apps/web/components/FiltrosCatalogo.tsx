"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import type { Heroe } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { EnlaceHeroe } from "./EnlaceHeroe";

type Props = {
  heroes: Heroe[];
};

// Componente cliente: recibe los héroes ya cargados en el servidor y solo filtra.
// Los filtros se guardan en la URL para poder compartirlos.
export function FiltrosCatalogo({ heroes }: Props) {
  const parametros = useSearchParams();
  const router = useRouter();
  const ruta = usePathname();
  const { ids, despachar } = useEquipo();
  const [nombre, setNombre] = useState(parametros.get("nombre") ?? "");
  const [rol, setRol] = useState(parametros.get("rol") ?? "");

  function actualizar(nuevoNombre: string, nuevoRol: string) {
    setNombre(nuevoNombre);
    setRol(nuevoRol);
    router.replace(ruta + "?" + serializarFiltros(nuevoNombre, nuevoRol), { scroll: false });
  }

  const roles = [...new Set(heroes.map((heroe) => heroe.rol))];
  const visibles = filtrarHeroes(heroes, nombre).filter((heroe) => rol === "" || heroe.rol === rol);

  return (
    <section aria-label="Búsqueda y filtros">
      <label>
        Buscar héroe{" "}
        <input type="search" value={nombre} onChange={(e) => actualizar(e.target.value, rol)} />
      </label>{" "}
      <label>
        Rol{" "}
        <select value={rol} onChange={(e) => actualizar(nombre, e.target.value)}>
          <option value="">Todos los roles</option>
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <p role="status">
        {visibles.length} de {heroes.length} héroes
      </p>
      {visibles.length === 0 ? (
        <p>Ningún héroe coincide con los filtros.</p>
      ) : (
        <ul>
          {visibles.map((heroe) => (
            <li key={heroe.id}>
              <EnlaceHeroe heroe={heroe} /> · {heroe.rol} · {heroe.coste} créditos{" "}
              <button
                type="button"
                onClick={() => despachar({ tipo: "añadir", id: heroe.id })}
                disabled={ids.includes(heroe.id)}
              >
                {ids.includes(heroe.id) ? "Reclutado" : "Reclutar"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
