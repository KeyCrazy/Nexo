import Link from "next/link";
import { BriefingMision } from "../../../components/BriefingMision";
import { HeroesPaginados } from "../../../components/HeroesPaginados";
import { PanelEquipo } from "../../../components/PanelEquipo";
import { Pendiente } from "../../../components/Pendiente";
type Props = {
  params: Promise<{ id: string }>;
};

// Formación de un equipo para una misión. La clase tema-formacion cambia el acento a
// dorado en todo lo que está dentro (paso 31), sin estilos nuevos en los componentes.
export default async function Formacion({ params }: Props) {
  const { id } = await params;
  const misionId = Number(id);
  return (
    <main className="pagina tema-formacion">
      <Link href="/">← Volver a la campaña</Link>
      <p className="kicker">Cuartel de operaciones</p>
      <h1>Formación · misión {id}</h1>
      <BriefingMision misionId={misionId} />
      <Pendiente pasos={[12]} titulo="Briefing en diálogo">
        Muestra el briefing (presupuesto, objetivo y roles incluidos) en un diálogo accesible: foco
        atrapado, Escape para cerrar y foco de vuelta al botón que lo abrió.
      </Pendiente>
      <div className="dos-columnas">
        <section aria-label="Héroes disponibles">
          <HeroesPaginados />
          <Pendiente pasos={[25, 36]} titulo="Tarjetas para reclutar">
            Sustituye la lista por TarjetaHeroe y usa la caché del paso 25.
          </Pendiente>
        </section>
        <PanelEquipo misionId={misionId} />
      </div>
    </main>
  );
}
