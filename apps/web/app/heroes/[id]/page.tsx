import Link from "next/link";
import { notFound } from "next/navigation";
import { esquemaHeroe } from "../../../../../packages/dominio/esquemas";
import { rutaHeroe } from "../../../components/EnlaceHeroe";
import { Pendiente } from "../../../components/Pendiente";
import { API_NEXO } from "../../../lib/config";

type Props = {
  params: Promise<{ id: string }>;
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

  const respuesta = await fetch(API_NEXO + "/heroes/" + numero);
  if (respuesta.status === 404) notFound();
  if (!respuesta.ok) throw new Error("No pudimos cargar el héroe (" + respuesta.status + ")");
  const heroe = esquemaHeroe.parse(await respuesta.json());

  return (
    <main className="pagina">
      <Link href="/catalogo">← Volver al catálogo</Link>
      <p className="kicker">Expediente {heroe.id}</p>
      <h1>{heroe.nombre}</h1>
      <p>
        {heroe.rol} · {heroe.coste} créditos
      </p>
      <Pendiente pasos={[17, 5]} titulo="Datos del héroe">
        Consulta obtenerHeroe(Number(id)) (paso 17). Muestra retrato y las estadísticas recorriendo
        el objeto (paso 5).
      </Pendiente>
    </main>
  );
}
