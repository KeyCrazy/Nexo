import { FormularioMision } from "../../components/FormularioMision";
import { Pendiente } from "../../components/Pendiente";

// Vista de coordinación. La cabecera solo enlaza aquí si el rol es coordinador, pero
// la API verifica el permiso: un operador que entre por la URL recibe 403.
export default function Coordinacion() {
  return (
    <main className="pagina">
      <p className="kicker">Vista de coordinación</p>
      <h1>Publicar misión</h1>
      <FormularioMision />
      <Pendiente pasos={[20]} titulo="Validación por campo">
        Muestra los errores de cada campo (nombre, presupuesto, objetivo y roles sin repetir) junto
        al campo, antes de enviar y también los que devuelva la API con 400.
      </Pendiente>
    </main>
  );
}
