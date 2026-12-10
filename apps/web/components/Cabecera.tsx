"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useEquipo } from "../context/equipo";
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
  const { ids, misionId } = useEquipo();
  const actual = (href: string) => (ruta === href ? "page" : undefined);
  const activa = (href: string) => (ruta === href ? "nav-activa" : undefined);
  const enSala = ruta.startsWith("/formacion/");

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
        <span>OPERATIONS NETWORK</span>
      </Link>
      <nav aria-label="Principal">
        {enlaces.map((enlace) => (
          <Link
            key={enlace.href}
            href={enlace.href}
            className={activa(enlace.href)}
            aria-current={actual(enlace.href)}
          >
            {enlace.texto}
          </Link>
        ))}
        <Link
          href={`/formacion/${misionId ?? 1}`}
          className={enSala ? "nav-activa" : undefined}
          aria-current={enSala ? "page" : undefined}
        >
          Sala de mando <b aria-label={`${ids.length} héroes en el equipo`}>{ids.length}</b>
        </Link>
        {sesion?.usuario.rol === "coordinador" && (
          <Link
            href="/coordinacion"
            className={activa("/coordinacion")}
            aria-current={actual("/coordinacion")}
          >
            Coordinación
          </Link>
        )}
      </nav>
      {sesion ? (
        <div className="sesion-app">
          <span className="estado">
            {sesion.usuario.usuario.toUpperCase()} · {sesion.usuario.rol.toUpperCase()}
          </span>
          <button type="button" onClick={() => salir(sesion.token)} disabled={saliendo}>
            {saliendo ? "Saliendo…" : errorSalida ? "Reintentar salida" : "Salir"}
          </button>
          {errorSalida && <span role="alert">{errorSalida}</span>}
        </div>
      ) : (
        <div className="sesion-app">
          <span className="estado">CENTRAL EN LÍNEA</span>
          <Link href="/ingresar" aria-current={actual("/ingresar")}>
            Ingresar
          </Link>
        </div>
      )}
    </header>
  );
}
