"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useSesion } from "../context/sesion";
import { cerrarSesion } from "../lib/autenticacion";

const enlaces = [
  { href: "/", texto: "Campaña" },
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/equipos", texto: "Mis equipos" },
];

export function Cabecera() {
  const ruta = usePathname();
  const router = useRouter();
  const { sesion, limpiarSesion } = useSesion();
  const [saliendo, setSaliendo] = useState(false);
  const [errorSalida, setErrorSalida] = useState<string | null>(null);
  const actual = (href: string) => (ruta === href ? "page" : undefined);

  // POST /auth/logout. Éxito (204) o 401 → se limpia la sesión local y se muestra el login.
  // Fallo de red → la sesión sigue, se muestra el error y el botón permite reintentar:
  // no se da por cerrada una sesión que el servidor no llegó a revocar.
  async function salir(token: string) {
    setSaliendo(true);
    setErrorSalida(null);
    try {
      await cerrarSesion(token);
      limpiarSesion();
      router.push("/ingresar");
    } catch (error) {
      if ((error as { status?: number }).status === 401) {
        limpiarSesion();
        router.push("/ingresar");
      } else {
        const mensaje = error instanceof Error ? error.message : String(error);
        setErrorSalida("No se cerró la sesión: " + mensaje);
      }
    } finally {
      setSaliendo(false);
    }
  }

  return (
    <header className="cabecera-app">
      <Link href="/" className="marca">
        NEXO
      </Link>
      <nav aria-label="Principal">
        {enlaces.map((enlace) => (
          <Link key={enlace.href} href={enlace.href} aria-current={actual(enlace.href)}>
            {enlace.texto}
          </Link>
        ))}
        {sesion?.usuario.rol === "coordinador" && (
          <Link href="/coordinacion" aria-current={actual("/coordinacion")}>
            Coordinación
          </Link>
        )}
      </nav>
      {sesion ? (
        <div className="sesion-app">
          <span>
            {sesion.usuario.usuario} · {sesion.usuario.rol}
          </span>
          <button
            type="button"
            className="boton-primario"
            onClick={() => salir(sesion.token)}
            disabled={saliendo}
          >
            {saliendo ? "Saliendo…" : errorSalida ? "Reintentar salida" : "Salir"}
          </button>
          {errorSalida && <span role="alert">{errorSalida}</span>}
        </div>
      ) : (
        <Link href="/ingresar" className="boton-primario">
          Ingresar
        </Link>
      )}
    </header>
  );
}
