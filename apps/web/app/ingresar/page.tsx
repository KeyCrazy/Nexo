import { FormularioAcceso } from "../../components/FormularioAcceso";
import { Pendiente } from "../../components/Pendiente";

// Registro e inicio de sesión contra la API docente.
export default function Ingresar() {
  return (
    <main className="pagina">
      <h1>Ingresar</h1>
      <FormularioAcceso />
      <Pendiente pasos={[20]} titulo="Validación del formulario">
        Muestra los errores junto a cada campo antes de enviar (paso 20).
      </Pendiente>
    </main>
  );
}
