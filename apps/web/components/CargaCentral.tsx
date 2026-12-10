// Esqueleto de carga de la referencia: se muestra mientras llegan las misiones
// (fallback de Suspense en la campaña).
export function CargaCentral() {
  return (
    <section className="carga-catalogo" role="status" aria-live="polite" aria-busy="true">
      <div className="carga-cabecera">
        <span className="indicador-carga" aria-hidden="true" />
        <div>
          <h2>Preparando la central</h2>
          <p>Cargando misiones, héroes y sus habilidades…</p>
        </div>
      </div>
      <div className="esqueletos" aria-hidden="true">
        {[0, 1, 2].map((n) => (
          <div className="esqueleto" key={n}>
            <div className="esqueleto-imagen pulso-carga" />
            <div className="esqueleto-cuerpo">
              <span className="esqueleto-linea pulso-carga" />
              <span className="esqueleto-linea corta pulso-carga" />
              <div className="esqueleto-datos">
                {[0, 1, 2].map((d) => (
                  <span className="pulso-carga" key={d} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
