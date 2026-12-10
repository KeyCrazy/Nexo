import { conToken, esNumero, esObjeto, esTexto, esVacio, pedir } from "./http";

export type Credenciales = { usuario: string; clave: string };
export type Usuario = { id: number; usuario: string; rol: "operador" | "coordinador" };
export type Sesion = { token: string; expiraEn: string; usuario: Usuario };

export function esUsuario(v: unknown): v is Usuario {
  return (
    esObjeto(v) &&
    esNumero(v.id) &&
    esTexto(v.usuario) &&
    (v.rol === "operador" || v.rol === "coordinador")
  );
}

export function esSesion(v: unknown): v is Sesion {
  return esObjeto(v) && esTexto(v.token) && esTexto(v.expiraEn) && esUsuario(v.usuario);
}

// Solo usuario y clave: el ID y el rol los asigna el servidor.
const credencialesJson = (datos: Credenciales): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ usuario: datos.usuario, clave: datos.clave }),
});

// POST /auth/registro → 201 con la sesión. Alias repetido → 409; campos inválidos → 400.
export function registrarUsuario(datos: Credenciales): Promise<Sesion> {
  return pedir("/auth/registro", esSesion, credencialesJson(datos));
}

// POST /auth/login → 200 con la sesión. Credenciales incorrectas → 401.
export function iniciarSesion(datos: Credenciales): Promise<Sesion> {
  return pedir("/auth/login", esSesion, credencialesJson(datos));
}

// GET /auth/me con Bearer → el usuario de ese token (con el rol real). Token inválido → 401.
export function obtenerUsuarioActual(token: string): Promise<Usuario> {
  return pedir("/auth/me", esUsuario, conToken(token));
}

// POST /auth/logout con Bearer → 204 sin cuerpo: termina sin leer JSON.
export function cerrarSesion(token: string): Promise<void> {
  return pedir("/auth/logout", esVacio, conToken(token, "POST"));
}
