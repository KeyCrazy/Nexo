export async function cargarJSON<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error("Error " + response.status + " al cargar " + url);
  return response.json() as Promise<T>;
}
