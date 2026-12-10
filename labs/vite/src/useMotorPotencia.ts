import { useEffect, useState } from "react";
import { cargarMotorPotencia, mediaJs, type MotorPotencia } from "./potenciaWasm";

// Mientras carga el .wasm se calcula con JavaScript, así la potencia nunca falta.
// Con ?wasm=roto se pide un archivo inexistente para comprobar el fallback.
const URL_WASM =
  new URLSearchParams(window.location.search).get("wasm") === "roto"
    ? "/no-existe.wasm"
    : "/potencia.wasm";

type Estado = MotorPotencia | { origen: "cargando"; media: typeof mediaJs };

export function useMotorPotencia(): Estado {
  const [motor, setMotor] = useState<Estado>({ origen: "cargando", media: mediaJs });

  useEffect(() => {
    let vigente = true;
    cargarMotorPotencia(URL_WASM).then((cargado) => {
      if (vigente) setMotor(cargado);
    });
    return () => {
      vigente = false;
    };
  }, []);

  return motor;
}
