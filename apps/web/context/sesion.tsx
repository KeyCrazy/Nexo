"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { obtenerUsuarioActual, type Sesion } from "../lib/autenticacion";

export type { Sesion, Usuario } from "../lib/autenticacion";

type ValorSesion = {
  sesion: Sesion | null;
  guardarSesion: (sesion: Sesion) => void;
  limpiarSesion: () => void;
};

const SesionContext = createContext<ValorSesion | null>(null);

// La API docente pide guardar el token solo en memoria: nada de localStorage
// ni cookies. Al recargar, la persona vuelve a iniciar sesión.
export function SesionProveedor({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState<Sesion | null>(null);
  // Token vigente en este momento. Sirve para descartar respuestas que llegan
  // después de cerrar sesión (o de cambiar de cuenta).
  const tokenVigente = useRef<string | null>(null);

  const guardarSesion = useCallback((nueva: Sesion) => {
    tokenVigente.current = nueva.token;
    setSesion(nueva);
  }, []);

  const limpiarSesion = useCallback(() => {
    tokenVigente.current = null;
    setSesion(null);
  }, []);

  // Al guardar una sesión se confirma con GET /auth/me: el rol que se muestra es el
  // que devuelve el servidor. Un 401 (token inválido o revocado) limpia la sesión.
  const token = sesion?.token;
  useEffect(() => {
    if (!token) return;
    obtenerUsuarioActual(token)
      .then((usuario) => {
        if (tokenVigente.current !== token) return;
        setSesion((actual) => (actual?.token === token ? { ...actual, usuario } : actual));
      })
      .catch((error: { status?: number }) => {
        if (tokenVigente.current === token && error.status === 401) limpiarSesion();
      });
  }, [token, limpiarSesion]);

  return (
    <SesionContext.Provider value={{ sesion, guardarSesion, limpiarSesion }}>
      {children}
    </SesionContext.Provider>
  );
}

export function useSesion() {
  const valor = useContext(SesionContext);
  if (!valor) throw new Error("useSesion se usa dentro de <SesionProveedor>.");
  return valor;
}
