import { Suspense } from "react";
import { esquemaCatalogo } from "../../../packages/dominio/esquemas";
import { CargaCentral } from "../components/CargaCentral";
import { ImagenPortada } from "../components/ImagenPortada";
import { TableroMisiones } from "../components/TableroMisiones";
import { catalogoPublico } from "../lib/catalogoPublico";

// Componente de servidor asíncrono: carga las misiones en cada petición.
async function Misiones() {
  const { misiones } = esquemaCatalogo.parse((await catalogoPublico.obtener()).datos);
  return <TableroMisiones misiones={misiones} />;
}

// Campaña: portada y misiones. Es un componente de servidor.
export default function Campana() {
  return (
    <main id="inicio" className="vista-campana">
      <section className="portada" aria-labelledby="titulo-portada">
        <ImagenPortada />
        <div className="portada-texto">
          <p className="kicker">CIUDAD NEXO / SECTOR 07</p>
          <h1 id="titulo-portada">
            El mañana
            <br />
            necesita
            <br />
            <em>un equipo.</em>
          </h1>
          <p>
            Elige a quienes harán la diferencia.
            <br />
            Forma tu escuadrón. Protege la ciudad.
          </p>
          <a className="primario" href="#misiones">
            Elegir una misión <span>↗</span>
          </a>
        </div>
        <div className="pie-portada">
          <span>01 / PROTOCOLO AMANECER</span>
          <span>18 AGENTES · 6 MISIONES</span>
        </div>
      </section>

      <div className="cinta">
        <span>UN UNIVERSO ORIGINAL</span>
        <p>Distintos poderes. Un mismo propósito.</p>
        <span>RETO 04 / FRONTEND</span>
      </div>

      {/* La portada se envía al instante y las misiones llegan después (streaming). */}
      <Suspense fallback={<CargaCentral />}>
        <section id="misiones" className="seccion" aria-labelledby="titulo-misiones">
          <div className="titulo">
            <div>
              <p className="kicker">01 / EL OBJETIVO</p>
              <h2 id="titulo-misiones">La ciudad no espera.</h2>
            </div>
            <p>
              Conoce el objetivo y sus condiciones.
              <br />
              Abre una misión antes de reunir a tu equipo.
            </p>
          </div>
          <Misiones />
        </section>
      </Suspense>
    </main>
  );
}
