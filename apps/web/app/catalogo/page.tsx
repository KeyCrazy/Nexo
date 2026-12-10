import { esquemaCatalogo } from "../../../../packages/dominio/esquemas";
import { EnlaceHeroe } from "../../components/EnlaceHeroe";
import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { Pendiente } from "../../components/Pendiente";
import { API_NEXO } from "../../lib/config";

// Catálogo completo. Componente de servidor: carga los datos y pasa los héroes a un
// componente cliente que filtra.
export default async function Catalogo() {
  const respuesta = await fetch(API_NEXO + "/catalogo");
  if (!respuesta.ok) throw new Error("No pudimos cargar el catálogo (" + respuesta.status + ")");
  const { heroes } = esquemaCatalogo.parse(await respuesta.json());

  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>
      <FiltrosCatalogo />
      <ul>
        {heroes.map((heroe) => (
          <li key={heroe.id}>
            <EnlaceHeroe heroe={heroe} /> · {heroe.rol} · {heroe.coste} créditos
          </li>
        ))}
      </ul>
      <Pendiente pasos={[16, 17, 25]} titulo="Tarjetas del catálogo">
        Sustituye esta lista por{" "}
        {"heroes.map((heroe) => <TarjetaHeroe key={heroe.id} heroe={heroe} />)"}, carga los datos
        con cargarCatalogoServidor (paso 16) y usa la caché del paso 25 para no repetir peticiones.
      </Pendiente>
    </main>
  );
}
