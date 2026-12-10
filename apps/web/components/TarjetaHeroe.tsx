"use client";

import type { ReactNode } from "react";
import type { Heroe } from "../../../packages/dominio/tipos";
import { useEquipo } from "../context/equipo";
import { EnlaceHeroe } from "./EnlaceHeroe";
import styles from "./TarjetaHeroe.module.css";

type Props = {
  heroe: Heroe;
  // Si no se indica, la tarjeta está seleccionada cuando el héroe ya está en el equipo.
  seleccionada?: boolean;
};

// Posición del héroe dentro del atlas de retratos (columnas × filas).
function estiloRetrato(arte: NonNullable<Heroe["arte"]>) {
  const porcentaje = (indice: number, total: number) =>
    total > 1 ? (indice / (total - 1)) * 100 : 0;
  return {
    backgroundImage: `url(${arte.retrato})`,
    backgroundSize: `${arte.columnas * 100}% ${arte.filas * 100}%`,
    backgroundPosition: `${porcentaje(arte.columna, arte.columnas)}% ${porcentaje(arte.fila, arte.filas)}%`,
  };
}

// Tarjeta de un héroe: retrato, rol, nombre con enlace al expediente, coste y
// estadísticas, y el botón Reclutar que despacha al EquipoContext. Los estilos propios
// están en TarjetaHeroe.module.css; el botón usa la clase global boton-primario.
export function TarjetaHeroe({ heroe, seleccionada }: Props) {
  const { ids, despachar } = useEquipo();
  const enEquipo = ids.includes(heroe.id);
  const marcada = seleccionada ?? enEquipo;
  const lleno = ids.length >= 4;

  return (
    <article className={`${styles.tarjeta} ${marcada ? styles.seleccionada : ""}`}>
      {heroe.arte && (
        <div
          className={styles.retrato}
          role="img"
          aria-label={`Retrato de ${heroe.nombre}`}
          style={estiloRetrato(heroe.arte)}
        />
      )}
      <div className={styles.cuerpo}>
        <p className={styles.rol}>{heroe.rol}</p>
        <h3 className={styles.nombre}>
          <EnlaceHeroe heroe={heroe} />
        </h3>
        <dl className={styles.datos}>
          <dt>Coste</dt>
          <dd>{heroe.coste}</dd>
          <dt>Fuerza</dt>
          <dd>{heroe.fuerza}</dd>
          <dt>Intel.</dt>
          <dd>{heroe.inteligencia}</dd>
          <dt>Velocidad</dt>
          <dd>{heroe.velocidad}</dd>
        </dl>
        <button
          type="button"
          className="boton-primario"
          onClick={() => despachar({ tipo: "añadir", id: heroe.id })}
          disabled={enEquipo || lleno}
        >
          {enEquipo ? "Reclutado" : "Reclutar"}
        </button>
      </div>
    </article>
  );
}

// Rejilla de tarjetas para las listas de héroes.
export function ListaTarjetas({ children }: { children: ReactNode }) {
  return <ul className={styles.rejilla}>{children}</ul>;
}
