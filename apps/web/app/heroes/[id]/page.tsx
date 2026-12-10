import Link from "next/link";
import { notFound } from "next/navigation";
import { rutaHeroe } from "../../../components/EnlaceHeroe";
import { Pendiente } from "../../../components/Pendiente";
import { obtenerHeroe } from "../../../lib/catalogo";
import type { Heroe } from "../../../lib/http";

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

  let heroe: Heroe;
  try {
    heroe = await obtenerHeroe(numero);
  } catch (error) {
    // Un 404 de la API es «no encontrado»; cualquier otro fallo va a error.tsx (con Reintentar).
    if ((error as { status?: number }).status === 404) notFound();
    throw error;
  }

  return (
    <main className="pagina">
      <Link href="/catalogo">← Volver al catálogo</Link>
      <p className="kicker">Expediente {heroe.id}</p>
      <h1>{heroe.nombre}</h1>
      <p>
        {heroe.rol} · {heroe.coste} créditos
      </p>
      <Pendiente pasos={[5]} titulo="Retrato y estadísticas">
        Muestra el retrato y las estadísticas recorriendo el objeto (paso 5).
      </Pendiente>
    </main>
  );
}
