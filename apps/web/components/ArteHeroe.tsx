import type { CSSProperties } from "react";

type HeroeConArte = {
  id: number;
  nombre: string;
  arte?: { columna: number; fila: number };
};

// Posición del héroe en las hojas de sprites (6 columnas × 3 filas). La API la da en
// `arte`; si no llega, se deduce del id como en la referencia.
function posicion(heroe: HeroeConArte) {
  const col = heroe.arte?.columna ?? (heroe.id - 1) % 6;
  const fila = heroe.arte?.fila ?? Math.floor((heroe.id - 1) / 6);
  return { "--col": col, "--fila": fila } as CSSProperties;
}

// Figura de cuerpo completo (public/imagenes/nexo/cuerpos-completos.png).
export function CuerpoCompleto({ heroe }: { heroe: HeroeConArte }) {
  return (
    <div
      className="cuerpo-completo"
      role="img"
      aria-label={`${heroe.nombre}, cuerpo completo`}
      style={posicion(heroe)}
    />
  );
}

// Retrato pequeño del panel del equipo (public/imagenes/nexo/agentes.png).
export function RetratoMini({ heroe }: { heroe: HeroeConArte }) {
  return (
    <div
      className="retrato mini"
      role="img"
      aria-label={`Retrato de ${heroe.nombre}`}
      style={posicion(heroe)}
    />
  );
}
