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
      <div className="titulo">
        <div>
          <p className="kicker">02 / EL ESCUADRÓN</p>
          <h1>Arsenal de héroes</h1>
        </div>
        <form action={actualizarCatalogo} className="estado-cache">
          <p role="status">
            Petición #{catalogo.numero} a la API · {hora} · {catalogo.ms} ms
          </p>
          <button type="submit" className="ver-briefing">
            Actualizar
          </button>
        </form>
      </div>
      <FiltrosCatalogo heroes={heroes} />
    </main>
  );
}
