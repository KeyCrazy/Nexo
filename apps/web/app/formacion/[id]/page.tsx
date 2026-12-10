import { notFound } from "next/navigation";
import { esquemaCatalogo } from "../../../../../packages/dominio/esquemas";
import { SalaDeMando } from "../../../components/SalaDeMando";
import { catalogoPublico } from "../../../lib/catalogoPublico";

type Props = {
  params: Promise<{ id: string }>;
};

// Formación de un equipo para una misión. La clase tema-formacion cambia el acento a
// dorado en todo lo que está dentro (paso 31), sin estilos nuevos en los componentes.
// El servidor lee la misión y los héroes de la caché del catálogo (paso 25).
export default async function Formacion({ params }: Props) {
  const { id } = await params;
  const { misiones, heroes } = esquemaCatalogo.parse((await catalogoPublico.obtener()).datos);
  const mision = misiones.find((m) => m.id === Number(id));
  if (!mision) notFound();

  return (
    <main className="vista-formacion tema-formacion">
      <SalaDeMando mision={mision} heroes={heroes} />
    </main>
  );
}
