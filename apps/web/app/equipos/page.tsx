import { esquemaCatalogo } from "../../../../packages/dominio/esquemas";
import { etiquetaMision } from "../../../../packages/dominio/etiqueta";
import { GestionEquipos } from "../../components/GestionEquipos";
import { Pendiente } from "../../components/Pendiente";
import { catalogoPublico } from "../../lib/catalogoPublico";

// Equipos y asignaciones guardados en la API. El servidor carga las misiones (públicas)
// y el componente cliente usa el token para las operaciones privadas.
export default async function MisEquipos() {
  const { misiones, heroes } = esquemaCatalogo.parse((await catalogoPublico.obtener()).datos);
  return (
    <main className="pagina">
      <p className="kicker">Operaciones guardadas</p>
      <h1>Mis equipos</h1>
      <GestionEquipos
        misiones={misiones.map((m) => ({ id: m.id, nombre: etiquetaMision(m).nombre }))}
        heroes={heroes.map(({ id, nombre, rol }) => ({ id, nombre, rol }))}
      />
      <Pendiente pasos={[26]} titulo="Caché">
        Revisa la caché de las consultas (paso 26).
      </Pendiente>
    </main>
  );
}
