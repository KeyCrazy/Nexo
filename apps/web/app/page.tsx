import Link from "next/link";
import { Suspense } from "react";
import { esquemaCatalogo } from "../../../packages/dominio/esquemas";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import { Pendiente } from "../components/Pendiente";
import { cargarCatalogoServidor } from "../lib/catalogoServidor";
import { API_NEXO } from "../lib/config";

// Componente de servidor asíncrono: carga las misiones en cada petición.
async function Misiones() {
  const { misiones } = esquemaCatalogo.parse(await cargarCatalogoServidor(API_NEXO));
  return (
    <ul>
      {misiones.map((mision) => {
        const { nombre, presupuesto } = etiquetaMision(mision);
        return (
          <li key={mision.id}>
            <Link href={"/formacion/" + mision.id}>{nombre}</Link> · Presupuesto {presupuesto} ·
            Objetivo {mision.objetivo} · Roles: {mision.rolesRequeridos.join(", ")}
          </li>
        );
      })}
    </ul>
  );
}

// Campaña: portada y misiones. Es un componente de servidor.
export default function Campana() {
  return (
    <main className="pagina">
      <section aria-labelledby="titulo-portada">
        <p className="kicker">Ciudad Nexo / Sector 07</p>
        <h1 id="titulo-portada">Forma tu escuadrón. Protege la ciudad.</h1>
        <Pendiente pasos={[25, 33]} titulo="Portada">
          Agrega la imagen de Ciudad Nexo con next/image (prioridad y tamaños declarados), el texto
          de presentación y un botón con la clase boton-primario hacia la primera misión.
        </Pendiente>
      </section>

      <section aria-labelledby="titulo-misiones">
        <h2 id="titulo-misiones">Misiones</h2>
        {/* La portada se envía al instante y las misiones llegan después (streaming). */}
        <Suspense fallback={<p role="status">Cargando misiones…</p>}>
          <Misiones />
        </Suspense>
      </section>
    </main>
  );
}
