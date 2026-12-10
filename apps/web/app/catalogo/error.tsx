"use client";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorCatalogo({ error, reset }: Props) {
  return (
    <main className="pagina">
      <div role="alert">
        <h1>No pudimos cargar el catálogo</h1>
        <p>{error.message}</p>
        <button type="button" className="boton-primario" onClick={reset}>
          Reintentar
        </button>
      </div>
    </main>
  );
}
