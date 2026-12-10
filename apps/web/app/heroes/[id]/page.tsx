import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CuerpoCompleto } from "../../../components/ArteHeroe";
import { BotonReclutar } from "../../../components/BotonReclutar";
import { rutaHeroe } from "../../../components/EnlaceHeroe";
import { obtenerHeroe } from "../../../lib/catalogo";
import type { Heroe } from "../../../lib/http";

type Props = {
  params: Promise<{ id: string }>;
};

const ETIQUETAS: Record<string, string> = {
  fuerza: "Fuerza",
  inteligencia: "Inteligencia",
  velocidad: "Velocidad",
};

// Expediente de un héroe. La ruta debe funcionar al abrirla o recargarla directamente.
export default async function ExpedienteHeroe({ params }: Props) {
  const { id } = await params;
  const numero = Number(id);

  // rutaHeroe rechaza ids que no son enteros positivos ("abc", 0, -3, 1.5).
  try {
    rutaHeroe(numero);
  } catch {
    notFound();
  }

  let heroe: Heroe;
  try {
    heroe = await obtenerHeroe(numero);
  } catch (error) {
    // Un 404 de la API es «no encontrado»; cualquier otro fallo va a error.tsx (con Reintentar).
    if ((error as { status?: number }).status === 404) notFound();
    throw error;
  }

  // Estadísticas recorriendo el objeto (paso 5): cada par [clave, valor] es una barra.
  const { fuerza, inteligencia, velocidad } = heroe;
  const habilidades = Object.entries({ fuerza, inteligencia, velocidad });

  return (
    <main className="pagina">
      <article className="detalle expediente-animado expediente-pagina" aria-label={heroe.nombre}>
        <Link href="/catalogo" className="cerrar">
          ← Volver al catálogo
        </Link>
        <p className="kicker">EXPEDIENTE / {heroe.rol}</p>
        <div className="contenido-expediente">
          <div className="escena-expediente">
            <div className="halo-expediente" aria-hidden="true" />
            <div className="orbita-expediente" aria-hidden="true" />
            <div className="particulas-expediente" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <i key={n} style={{ "--particula": n } as CSSProperties} />
              ))}
            </div>
            <div className="figura-expediente">
              <CuerpoCompleto heroe={heroe} />
            </div>
            <span className="identificador-expediente">
              NEXO / {String(heroe.id).padStart(2, "0")}
            </span>
          </div>
          <div className="datos-expediente">
            <h1>{heroe.nombre}</h1>
            {heroe.descripcion && <p>{heroe.descripcion}</p>}
            <div className="poder-expediente">
              <span>Poder</span>
              <strong>{heroe.poder ?? heroe.rol}</strong>
              <span>{heroe.coste} créditos</span>
            </div>
            <div className="habilidades-expediente">
              {habilidades.map(([clave, valor]) => (
                <div key={clave}>
                  <div>
                    <span>{ETIQUETAS[clave]}</span>
                    <strong>
                      {valor}
                      <small> / 100</small>
                    </strong>
                  </div>
                  <div
                    className="riel-habilidad"
                    role="meter"
                    aria-label={ETIQUETAS[clave]}
                    aria-valuenow={valor}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span style={{ transform: `scaleX(${valor / 100})` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <BotonReclutar id={heroe.id} />
      </article>
    </main>
  );
}
