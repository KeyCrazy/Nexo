import { describe, expect, it, vi } from "vitest";
import { crearCacheCatalogo } from "../apps/web/lib/cacheCatalogo";

describe("crearCacheCatalogo", () => {
  it("dos lecturas simultáneas hacen una sola carga", async () => {
    const cargar = vi.fn(async () => ({ heroes: 18 }));
    const cache = crearCacheCatalogo(cargar);
    const [a, b] = await Promise.all([cache.obtener(), cache.obtener()]);
    expect(a).toBe(b);
    expect(cargar).toHaveBeenCalledTimes(1);
  });

  it("reutiliza el resultado exitoso en lecturas posteriores", async () => {
    let n = 0;
    const cache = crearCacheCatalogo(async () => ({ n: ++n }));
    expect(await cache.obtener()).toEqual({ n: 1 });
    expect(await cache.obtener()).toEqual({ n: 1 });
  });

  it("invalidar fuerza una nueva carga", async () => {
    let n = 0;
    const cache = crearCacheCatalogo(async () => ({ n: ++n }));
    await cache.obtener();
    cache.invalidar();
    expect(await cache.obtener()).toEqual({ n: 2 });
  });

  it("un fallo no queda guardado: la siguiente lectura reintenta", async () => {
    let fallar = true;
    const cache = crearCacheCatalogo(async () => {
      if (fallar) {
        fallar = false;
        throw new Error("red");
      }
      return 7;
    });
    await expect(cache.obtener()).rejects.toThrow("red");
    expect(await cache.obtener()).toBe(7);
  });

  it("un error síncrono de cargar también se rechaza y permite reintentar", async () => {
    let intentos = 0;
    const cache = crearCacheCatalogo(() => {
      intentos += 1;
      if (intentos === 1) throw new Error("síncrono");
      return Promise.resolve("ok");
    });
    await expect(cache.obtener()).rejects.toThrow("síncrono");
    expect(await cache.obtener()).toBe("ok");
  });

  it("una petición pendiente anterior a invalidar no pisa la nueva", async () => {
    let resolver!: (valor: string) => void;
    let llamadas = 0;
    const cache = crearCacheCatalogo(() =>
      ++llamadas === 1 ? new Promise<string>((r) => (resolver = r)) : Promise.resolve("nuevo"),
    );
    const viejo = cache.obtener();
    await Promise.resolve();
    cache.invalidar();
    expect(await cache.obtener()).toBe("nuevo");
    resolver("viejo");
    expect(await viejo).toBe("viejo");
    expect(await cache.obtener()).toBe("nuevo");
  });

  it("un fallo de una petición ya invalidada no borra la caché nueva", async () => {
    let rechazar!: (error: Error) => void;
    let llamadas = 0;
    const cargar = vi.fn(() =>
      ++llamadas === 1 ? new Promise<string>((_, r) => (rechazar = r)) : Promise.resolve("nuevo"),
    );
    const cache = crearCacheCatalogo(cargar);
    const viejo = cache.obtener();
    cache.invalidar();
    expect(await cache.obtener()).toBe("nuevo");
    rechazar(new Error("tarde"));
    await expect(viejo).rejects.toThrow("tarde");
    expect(await cache.obtener()).toBe("nuevo");
    expect(cargar).toHaveBeenCalledTimes(2);
  });
});
