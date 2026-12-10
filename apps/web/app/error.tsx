"use client";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

// Los límites de error de Next.js deben ser componentes cliente.
export default function ErrorPagina({ error, reset }: Props) {
  return (
    <main className="pagina">
      <div role="alert">
        <h1>Algo ha fallado</h1>
        <p>{error.message}</p>
        <button type="button" className="boton-primario" onClick={reset}>
          Reintentar
        </button>
      </div>
    </main>
  );
}
