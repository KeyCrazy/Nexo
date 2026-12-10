import { FormularioAcceso } from "../../components/FormularioAcceso";

// Registro e inicio de sesión contra la API docente.
export default function Ingresar() {
  return (
    <main className="pagina">
      <p className="kicker">ACCESO A LA CENTRAL</p>
      <h1>Ingresar</h1>
      <FormularioAcceso />
    </main>
  );
}
