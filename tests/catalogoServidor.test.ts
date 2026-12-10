import { afterEach, describe, expect, it, vi } from "vitest";
import { cargarCatalogoServidor } from "../apps/web/lib/catalogoServidor";

afterEach(() => {
  vi.unstubAllGlobals();
});

function simularFetch(respuesta: Response | Error) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const falso = vi.fn((url: string, init?: RequestInit) =>
    respuesta instanceof Error ? Promise.reject(respuesta) : Promise.resolve(respuesta),
  );
  vi.stubGlobal("fetch", falso);
  return falso;
}

describe("cargarCatalogoServidor", () => {
  it("pide {api}/catalogo con no-store y devuelve el JSON recibido", async () => {
    const datos = { heroes: [{ id: 1 }] };
    const falso = simularFetch(new Response(JSON.stringify(datos)));
    await expect(cargarCatalogoServidor("https://docente.test/api/nexo/v2")).resolves.toEqual(
      datos,
    );
    expect(falso).toHaveBeenCalledWith("https://docente.test/api/nexo/v2/catalogo", {
      cache: "no-store",
    });
  });

  it("normaliza la barra final de la api", async () => {
    const falso = simularFetch(new Response("{}"));
    await cargarCatalogoServidor("https://docente.test/api/nexo/v2/");
    expect(falso.mock.calls[0][0]).toBe("https://docente.test/api/nexo/v2/catalogo");
  });

  it("lanza un Error con el status numérico si falla HTTP", async () => {
    simularFetch(new Response("", { status: 503 }));
    await expect(cargarCatalogoServidor("https://docente.test")).rejects.toMatchObject({
      status: 503,
    });
  });

  it("propaga el error si falla la red", async () => {
    const fallo = new TypeError("Failed to fetch");
    simularFetch(fallo);
    await expect(cargarCatalogoServidor("https://docente.test")).rejects.toBe(fallo);
  });
});
