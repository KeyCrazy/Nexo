import { esquemaCatalogo } from "../../../../packages/dominio/esquemas";
import { FiltrosCatalogo } from "../../components/FiltrosCatalogo";
import { catalogoPublico } from "../../lib/catalogoPublico";
import { actualizarCatalogo } from "./acciones";

// Catálogo completo. Componente de servidor: lee el catálogo de la caché del paso 25
// (una sola petición compartida) y pasa los héroes a un componente cliente que filtra.
export default async function Catalogo() {
  const catalogo = await catalogoPublico.obtener();
  const { heroes } = esquemaCatalogo.parse(catalogo.datos);
  const hora = new Date(catalogo.cargadoEn).toLocaleTimeString("es-CO", {
    timeZone: "America/Bogota",
  });

  return (
    <main className="pagina">
      <p className="kicker">Arsenal de héroes</p>
      <h1>Catálogo</h1>
      <form action={actualizarCatalogo} className="estado-cache">
        <p role="status">
          Datos de la petición #{catalogo.numero} a la API · cargados a las {hora} · tardó{" "}
          {catalogo.ms} ms
        </p>
        <button type="submit">Actualizar</button>
      </form>
      <FiltrosCatalogo heroes={heroes} />
    </main>
  );
}
