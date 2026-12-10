import { esquemaCatalogo } from "../../../../packages/dominio/esquemas";
import { etiquetaMision } from "../../../../packages/dominio/etiqueta";
import { GestionEquipos } from "../../components/GestionEquipos";
import { Pendiente } from "../../components/Pendiente";
import { cargarCatalogoServidor } from "../../lib/catalogoServidor";
import { API_NEXO } from "../../lib/config";

// Equipos y asignaciones guardados en la API. El servidor carga las misiones (públicas)
// y el componente cliente usa el token para las operaciones privadas.
export default async function MisEquipos() {
  const { misiones, heroes } = esquemaCatalogo.parse(await cargarCatalogoServidor(API_NEXO));
  return (
    <main className="pagina">
      <p className="kicker">Operaciones guardadas</p>
      <h1>Mis equipos</h1>
      <GestionEquipos
        misiones={misiones.map((m) => ({ id: m.id, nombre: etiquetaMision(m).nombre }))}
        heroes={heroes.map(({ id, nombre, rol }) => ({ id, nombre, rol }))}
      />
      <Pendiente pasos={[21, 26]} titulo="Validación y caché">
        Valida cada equipo con interpretarEquipo (paso 21) y revisa la caché de las consultas (paso
        26).
      </Pendiente>
    </main>
  );
}
