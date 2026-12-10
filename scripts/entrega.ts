// Uso: npm run entrega
// Lee el índice de docs/evidencias.md, lo pasa por revisarEntrega y además comprueba que
// cada ruta y cada archivo citado en «Prueba» existan de verdad en el repositorio.
import { existsSync, readFileSync } from "node:fs";
import { revisarEntrega } from "../packages/dominio/revisarEntrega.ts";
import { leerIndice, rutasCitadas } from "./indiceEvidencias.ts";

const raiz = new URL("../", import.meta.url);
const markdown = readFileSync(new URL("docs/evidencias.md", raiz), "utf8");
const evidencias = leerIndice(markdown);
const { lista, faltantes } = revisarEntrega(evidencias);

const inexistentes = evidencias.flatMap((e) =>
  [e.ruta, ...rutasCitadas(e.prueba)]
    .filter((ruta) => ruta && !existsSync(new URL(ruta, raiz)))
    .map((ruta) => `paso ${e.paso}: ${ruta}`),
);

console.log(`Evidencias leídas: ${evidencias.length}`);
console.log(
  faltantes.length ? `Pasos incompletos: ${faltantes.join(", ")}` : "Pasos 1–29 completos",
);
console.log(
  inexistentes.length
    ? `Archivos que no existen:\n  ${inexistentes.join("\n  ")}`
    : "Todas las rutas citadas existen",
);
const correcta = lista && inexistentes.length === 0;
console.log(correcta ? "✔ Índice de entrega correcto" : "✘ El índice tiene huecos");
process.exit(correcta ? 0 : 1);
