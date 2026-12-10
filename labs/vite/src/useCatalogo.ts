import { useEffect, useState } from "react";
import { cargarJSON } from "../../../packages/dominio/cargar";
import { esquemaCatalogo } from "../../../packages/dominio/esquemas";
import type { EstadoCarga } from "../../../packages/dominio/estado";
import type { Catalogo } from "../../../packages/dominio/tipos";

export function useCatalogo(url: string) {
  const [carga, setCarga] = useState<EstadoCarga<Catalogo>>({ estado: "cargando" });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function cargar() {
      setCarga({ estado: "cargando" });
      try {
        const datos = await cargarJSON<unknown>(url, controller.signal);
        const resultado = esquemaCatalogo.safeParse(datos);
        if (!resultado.success) {
          const problema = resultado.error.issues[0];
          throw new Error(
            "Catalogo invalido: " + problema.path.join(".") + " → " + problema.message,
          );
        }
        setCarga({ estado: "listo", datos: resultado.data });
      } catch (e) {
        if (!controller.signal.aborted)
          setCarga({ estado: "error", mensaje: e instanceof Error ? e.message : String(e) });
      }
    }
    cargar();
    return () => controller.abort();
  }, [url, intento]);

  const recargar = () => setIntento((n) => n + 1);
  return { carga, recargar };
}
