import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { resumirEquipo } from "../packages/dominio/resumir";
import type { Heroe } from "../packages/dominio/tipos";
import {
  calcularPotencia,
  cargarMotorPotencia,
  mediaJs,
  type Media,
} from "../labs/vite/src/potenciaWasm";

// El binario compilado con: npx wat2wasm wasm/potencia.wat -o labs/vite/public/potencia.wasm
const binario = readFileSync(new URL("../labs/vite/public/potencia.wasm", import.meta.url));

async function mediaWasm(): Promise<Media> {
  const { instance } = await WebAssembly.instantiate(binario);
  return instance.exports.media as Media;
}

const heroe = (id: number, fuerza: number, inteligencia: number, velocidad: number): Heroe => ({
  id,
  nombre: "H" + id,
  rol: "Control",
  coste: 10,
  fuerza,
  inteligencia,
  velocidad,
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("potencia.wasm", () => {
  it.each([
    [60, 61, 61],
    [0, 0, 0],
    [10.5, 20.25, 30.75],
    [90, 30, 60],
  ])("media(%d, %d, %d) suma y divide entre 3 sin redondear", async (a, b, c) => {
    const media = await mediaWasm();
    expect(Math.abs(media(a, b, c) - (a + b + c) / 3)).toBeLessThan(1e-9);
  });

  it("da el mismo resultado que el fallback en JavaScript", async () => {
    const media = await mediaWasm();
    expect(media(45, 50, 40)).toBe(mediaJs(45, 50, 40));
  });
});

describe("calcularPotencia", () => {
  // 60.67 + 60.67 → 121.33 → 121. Si se redondeara cada media antes: 61 + 61 = 122.
  const equipo = [heroe(1, 60, 61, 61), heroe(2, 60, 61, 61)];

  it("redondea después de sumar las medias", async () => {
    expect(calcularPotencia(equipo, await mediaWasm())).toBe(121);
  });

  it("coincide con resumirEquipo del dominio", async () => {
    expect(calcularPotencia(equipo, await mediaWasm())).toBe(resumirEquipo(equipo).potencia);
  });

  it("un equipo vacío tiene potencia 0", () => {
    expect(calcularPotencia([], mediaJs)).toBe(0);
  });
});

describe("cargarMotorPotencia", () => {
  it("carga el .wasm con instantiateStreaming", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve(new Response(binario, { headers: { "Content-Type": "application/wasm" } })),
      ),
    );
    const motor = await cargarMotorPotencia();
    expect(motor.origen).toBe("wasm");
    expect(motor.media(60, 61, 61)).toBeCloseTo(60.6667, 4);
  });

  it("si el archivo no existe usa el fallback en JavaScript", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(new Response("no encontrado", { status: 404 }))),
    );
    const motor = await cargarMotorPotencia("/no-existe.wasm");
    expect(motor).toMatchObject({ origen: "js" });
    expect(motor.origen === "js" && motor.motivo).toContain("404");
    expect(motor.media(3, 3, 3)).toBe(3);
  });

  it("si el binario no es WebAssembly válido usa el fallback", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve(
          new Response("basura", { headers: { "Content-Type": "application/wasm" } }),
        ),
      ),
    );
    expect((await cargarMotorPotencia()).origen).toBe("js");
  });

  it("sin red usa el fallback", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))),
    );
    expect((await cargarMotorPotencia()).origen).toBe("js");
  });
});
