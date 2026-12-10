"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { filtrarHeroes } from "../../../packages/dominio/filtrar";
import { serializarFiltros } from "../../../packages/dominio/filtros";
import type { Heroe } from "../../../packages/dominio/tipos";
import { ListaTarjetas, TarjetaHeroe } from "./TarjetaHeroe";

type Props = {
  heroes: Heroe[];
};

type Orden = "nombre" | "potencia" | "coste";

const total = (h: Heroe) => h.fuerza + h.inteligencia + h.velocidad;

// Componente cliente: recibe los héroes ya cargados en el servidor y solo filtra.
// Nombre y rol se guardan en la URL para poder compartirlos; el orden es local.
export function FiltrosCatalogo({ heroes }: Props) {
  const parametros = useSearchParams();
  const router = useRouter();
  const ruta = usePathname();
  const [nombre, setNombre] = useState(parametros.get("nombre") ?? "");
  const [rol, setRol] = useState(parametros.get("rol") ?? "");
  const [orden, setOrden] = useState<Orden>("nombre");

  function actualizar(nuevoNombre: string, nuevoRol: string) {
    setNombre(nuevoNombre);
    setRol(nuevoRol);
    router.replace(ruta + "?" + serializarFiltros(nuevoNombre, nuevoRol), { scroll: false });
  }

  const roles = [...new Set(heroes.map((heroe) => heroe.rol))];
  const visibles = filtrarHeroes(heroes, nombre)
    .filter((heroe) => rol === "" || heroe.rol === rol)
    .sort((a, b) =>
      orden === "coste"
        ? a.coste - b.coste
        : orden === "potencia"
          ? total(b) - total(a)
          : a.nombre.localeCompare(b.nombre, "es"),
    );

  return (
    <section aria-label="Búsqueda y filtros">
      <div className="filtros">
        <label>
          Buscar agente
          <input
            type="search"
            placeholder="Buscar por nombre…"
            value={nombre}
            onChange={(e) => actualizar(e.target.value, rol)}
          />
        </label>
        <label>
          Ordenar por
          <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)}>
            <option value="nombre">Nombre A–Z</option>
            <option value="potencia">Mayor potencia</option>
            <option value="coste">Menor coste</option>
          </select>
        </label>
        <label className="especialidad-select">
          Especialidad
          <select value={rol} onChange={(e) => actualizar(nombre, e.target.value)}>
            <option value="">Todos</option>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="barra-catalogo">
        <div className="roles" role="group" aria-label="Filtrar especialidad">
          {["", ...roles].map((r) => (
            <button
              type="button"
              key={r || "todos"}
              aria-pressed={rol === r}
              onClick={() => actualizar(nombre, r)}
            >
              {r || "Todos"}
            </button>
          ))}
        </div>
        <p role="status" className="conteo">
          {visibles.length} / {heroes.length} agentes
        </p>
      </div>
      {visibles.length === 0 ? (
        <p>No hay agentes con esos filtros. Prueba otro nombre o especialidad.</p>
      ) : (
        <ListaTarjetas>
          {visibles.map((heroe) => (
            <li key={heroe.id}>
              <TarjetaHeroe heroe={heroe} />
            </li>
          ))}
        </ListaTarjetas>
      )}
    </section>
  );
}
