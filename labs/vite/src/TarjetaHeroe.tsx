import type { Heroe } from "../../../packages/dominio/tipos";

export function TarjetaHeroe({
  heroe,
  onReclutar,
}: {
  heroe: Heroe;
  onReclutar: (heroe: Heroe) => void;
}) {
  return (
    <article className="superficie tarjeta">
      {heroe.arte && (
        <div
          className="retrato"
          role="img"
          aria-label={heroe.nombre}
          style={{
            backgroundImage: "url(" + heroe.arte.retrato + ")",
            backgroundSize: heroe.arte.columnas * 100 + "% " + heroe.arte.filas * 100 + "%",
            backgroundPosition:
              (heroe.arte.columna / (heroe.arte.columnas - 1)) * 100 +
              "% " +
              (heroe.arte.fila / (heroe.arte.filas - 1)) * 100 +
              "%",
          }}
        />
      )}
      <h2>{heroe.nombre}</h2>
      <p>
        {heroe.rol} · {heroe.coste} créditos
      </p>
      <button className="boton-primario" onClick={() => onReclutar(heroe)}>
        Reclutar
      </button>
    </article>
  );
}
