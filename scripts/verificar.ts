// Uso: node scripts/verificar.ts <url-frontend> [url-api]
// Ejemplo: node scripts/verificar.ts https://mi-nexo.vercel.app
import { comprobarPublicacion } from "./comprobarPublicacion.ts";

const API_DOCENTE = "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v2";

const [frontendArg, apiArg = process.env.NEXT_PUBLIC_NEXO_API ?? API_DOCENTE] =
  process.argv.slice(2);
// Solo para mostrar las URLs sin barra final; comprobarPublicacion ya las normaliza.
const frontend = frontendArg?.replace(/\/+$/, "");
const api = apiArg.replace(/\/+$/, "");

if (!frontend) {
  console.error("Indica la URL del frontend: node scripts/verificar.ts https://tu-app.vercel.app");
  process.exit(2);
}

const inicio = performance.now();
const resultado = await comprobarPublicacion(frontend, api);
const ms = Math.round(performance.now() - inicio);

console.log(`Frontend ${frontend}/catalogo → ${resultado.frontend ?? "sin respuesta (red)"}`);
console.log(`API      ${api}/salud → ${resultado.api ?? "sin respuesta (red)"}`);
console.log(`${resultado.lista ? "✔ Publicación lista" : "✘ Publicación NO lista"} (${ms} ms)`);
console.log(JSON.stringify(resultado));
process.exit(resultado.lista ? 0 : 1);
