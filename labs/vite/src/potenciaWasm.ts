import type { Heroe } from "../../../packages/dominio/tipos";

// media(fuerza, inteligencia, velocidad) sin redondear.
export type Media = (fuerza: number, inteligencia: number, velocidad: number) => number;

export type MotorPotencia =
  { origen: "wasm"; media: Media } | { origen: "js"; media: Media; motivo: string };

// Fallback en JavaScript: la misma fórmula que wasm/potencia.wat.
export const mediaJs: Media = (fuerza, inteligencia, velocidad) =>
  (fuerza + inteligencia + velocidad) / 3;

// Carga potencia.wasm con instantiateStreaming (compila mientras descarga). Si la
// descarga o la compilación fallan, o el módulo no exporta media, usa mediaJs y
// devuelve el motivo para mostrarlo.
export async function cargarMotorPotencia(url = "/potencia.wasm"): Promise<MotorPotencia> {
  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) throw new Error("HTTP " + respuesta.status + " al pedir " + url);
    const { instance } = await WebAssembly.instantiateStreaming(respuesta);
    const media = instance.exports.media;
    if (typeof media !== "function") throw new Error("El módulo no exporta media");
    return { origen: "wasm", media: media as Media };
  } catch (error) {
    const motivo = error instanceof Error ? error.message : String(error);
    return { origen: "js", media: mediaJs, motivo };
  }
}

// Potencia del equipo: suma las medias sin redondear y redondea una sola vez al final,
// igual que resumirEquipo en packages/dominio.
export function calcularPotencia(equipo: Heroe[], media: Media): number {
  return Math.round(
    equipo.reduce((suma, h) => suma + media(h.fuerza, h.inteligencia, h.velocidad), 0),
  );
}
