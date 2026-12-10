"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEquipo } from "../context/equipo";
import { CuerpoCompleto } from "./ArteHeroe";
import { EnlaceHeroe, rutaHeroe } from "./EnlaceHeroe";
import styles from "./TarjetaHeroe.module.css";

type HeroeTarjeta = {
  id: number;
  nombre: string;
  rol: string;
  coste: number;
  fuerza: number;
  inteligencia: number;
  velocidad: number;
  poder?: string;
  arte?: { columna: number; fila: number };
};

type Props = {
  heroe: HeroeTarjeta;
  // Si no se indica, la tarjeta está seleccionada cuando el héroe ya está en el equipo.
  seleccionada?: boolean;
};

// Tarjeta de un héroe como en la referencia: figura de cuerpo completo con su rol y
// enlace al expediente, poder, nombre, coste, estadísticas en barras y el botón que
// recluta o retira al héroe del EquipoContext. Estilos en TarjetaHeroe.module.css.
export function TarjetaHeroe({ heroe, seleccionada }: Props) {
  const { ids, despachar } = useEquipo();
  const enEquipo = ids.includes(heroe.id);
  const marcada = seleccionada ?? enEquipo;
  const lleno = ids.length >= 4;
  const estadisticas = [
    ["Fuerza", heroe.fuerza],
    ["Intelecto", heroe.inteligencia],
    ["Velocidad", heroe.velocidad],
  ] as const;

  return (
    <article className={`${styles.tarjeta} ${marcada ? styles.seleccionada : ""}`}>
      <Link
        href={rutaHeroe(heroe.id)}
        className={styles.visual}
        aria-label={`Ver expediente de ${heroe.nombre}`}
      >
        <CuerpoCompleto heroe={heroe} />
        <span className={styles.rol}>{heroe.rol}</span>
        <span className={styles.estado}>{enEquipo ? "En tu equipo" : "Ver expediente ↗"}</span>
      </Link>
      <div className={styles.cuerpo}>
        <div className={styles.identidad}>
          <div>
            {heroe.poder && <small className={styles.poder}>{heroe.poder}</small>}
            <h3 className={styles.nombre}>
              <EnlaceHeroe heroe={heroe} />
            </h3>
          </div>
          <span className={styles.precio}>
            <b>{heroe.coste}</b>créditos
          </span>
        </div>
        <dl className={styles.estadisticas}>
          {estadisticas.map(([nombre, valor]) => (
            <div key={nombre}>
              <dt>
                {nombre} <b>{valor}</b>
              </dt>
              <dd>
                <meter
                  min={0}
                  max={100}
                  value={valor}
                  aria-label={`${nombre} de ${heroe.nombre}`}
                />
              </dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          className={styles.agregar}
          aria-pressed={enEquipo}
          disabled={!enEquipo && lleno}
          onClick={() => despachar({ tipo: enEquipo ? "retirar" : "añadir", id: heroe.id })}
        >
          {enEquipo
            ? "✓ En equipo · retirar"
            : lleno
              ? "Sin plazas disponibles"
              : "+ Reclutar agente"}
        </button>
      </div>
    </article>
  );
}

// Rejilla de tarjetas para las listas de héroes.
export function ListaTarjetas({ children }: { children: ReactNode }) {
  return <ul className={styles.rejilla}>{children}</ul>;
}
