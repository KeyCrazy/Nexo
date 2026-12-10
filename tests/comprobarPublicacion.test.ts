import { afterEach, describe, expect, it, vi } from "vitest";
import { comprobarPublicacion } from "../scripts/comprobarPublicacion";

type Estado = number | null;

// Simula fetch: la URL que contiene /salud es la API; la otra, el frontend.
function simular(frontend: Estado, api: Estado) {
  const urls: string[] = [];
  vi.stubGlobal("fetch", async (url: string) => {
    urls.push(String(url));
    const estado = String(url).includes("/salud") ? api : frontend;
    if (estado === null) throw new TypeError("fetch failed");
    return { status: estado };
  });
  return urls;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("comprobarPublicacion", () => {
  it("consulta /catalogo y /salud sin duplicar barras", async () => {
    const urls = simular(200, 200);
    await comprobarPublicacion("https://frontend.test//", "https://api.test/api/nexo/v2/");
    expect(urls.sort()).toEqual([
      "https://api.test/api/nexo/v2/salud",
      "https://frontend.test/catalogo",
    ]);
  });

  it("acepta URLs sin barra final", async () => {
    const urls = simular(200, 200);
    await comprobarPublicacion("https://frontend.test", "https://api.test/api/nexo/v2");
    expect(urls.sort()).toEqual([
      "https://api.test/api/nexo/v2/salud",
      "https://frontend.test/catalogo",
    ]);
  });

  it("200/200 produce lista true", async () => {
    simular(200, 200);
    expect(await comprobarPublicacion("https://f.test", "https://a.test")).toEqual({
      lista: true,
      frontend: 200,
      api: 200,
    });
  });

  it.each([
    [404, 200],
    [200, 503],
    [301, 200],
  ])("frontend %s y API %s produce lista false con ambos status", async (f, a) => {
    simular(f, a);
    expect(await comprobarPublicacion("https://f.test", "https://a.test")).toEqual({
      lista: false,
      frontend: f,
      api: a,
    });
  });

  it("un fallo de red en el frontend da null y aun así comprueba la API", async () => {
    const urls = simular(null, 200);
    expect(await comprobarPublicacion("https://f.test", "https://a.test")).toEqual({
      lista: false,
      frontend: null,
      api: 200,
    });
    expect(urls).toHaveLength(2);
  });

  it("un fallo de red en la API da null y conserva el status del frontend", async () => {
    simular(200, null);
    expect(await comprobarPublicacion("https://f.test", "https://a.test")).toEqual({
      lista: false,
      frontend: 200,
      api: null,
    });
  });
});
