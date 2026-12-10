import Link from "next/link";

export default function NoEncontrado() {
  return (
    <main className="pagina">
      <p className="kicker">ERROR 404 / SEÑAL PERDIDA</p>
      <h1>Página no encontrada</h1>
      <p>La dirección que buscas no existe en NEXO.</p>
      <Link href="/" className="primario">
        Volver a la campaña <span>↗</span>
      </Link>
    </main>
  );
}
