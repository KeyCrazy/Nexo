# Despliegue de NEXO

Se publica solo el frontend (`apps/web`). La API, la base de datos y la autenticación son las de la
docente: no se despliega ningún backend.

## Producción

- **URL (HTTPS):** https://nexo-ten-indol.vercel.app (HSTS: `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`)
- **Commit desplegado:** `c5acbf8` (merge del PR #29 en `main`). Primer despliegue: `7ca5152` (merge del PR #28).
- **Plataforma:** Vercel (plan gratuito, HTTPS incluido, una URL de vista previa por PR).

## Configuración en Vercel

| Opción                                                     | Valor                                       |
| ---------------------------------------------------------- | ------------------------------------------- |
| Root Directory                                             | `apps/web`                                  |
| Framework                                                  | Next.js (detectado)                         |
| Include files outside the root directory in the Build Step | Activado (usa `packages/dominio`)           |
| Install Command (Override)                                 | `npm install --prefix ../.. && npm install` |
| Variable de entorno                                        | `NEXT_PUBLIC_NEXO_API` (URL de la API v2)   |

- `NEXT_PUBLIC_NEXO_API` se lee en `apps/web/lib/config.ts` y se fija al construir: si cambia, hay
  que volver a desplegar. Su valor es la URL pública de la API v2; no es un secreto.
- El Install Command instala primero la raíz porque `packages/dominio/esquemas.ts` y `tipos.ts`
  importan `zod`, que solo está en el `node_modules` de la raíz (el mismo fallo que detectó la CI en
  el paso 27).
- No se configura ningún token, clave ni alias: la sesión se crea en el navegador de quien usa la
  app y vive solo en memoria.
- La integración depende de los checks: `main` solo recibe cambios por PR con `verificar`, `web` y
  `signals` en verde, y Vercel despliega a producción desde `main`.

## Prueba de humo

`scripts/comprobarPublicacion.ts` consulta `GET {frontend}/catalogo` y `GET {api}/salud` a la vez.
Devuelve el status de cada una (`null` si falla por red, sin dejar de comprobar la otra) y
`lista: true` solo con 200 y 200. Se ejecuta con Node para no depender del CORS del navegador:

```sh
npm run verificar -- https://tu-app.vercel.app
# o con otra API: npm run verificar -- https://tu-app.vercel.app https://…/api/nexo/v2
```

Sale con código 0 si la publicación está lista y 1 si no, así que sirve también en CI.

| Fecha      | Frontend                                             | Resultado                                           |
| ---------- | ---------------------------------------------------- | --------------------------------------------------- |
| 2026-12-10 | `http://localhost:3000`                              | `{"lista":true,"frontend":200,"api":200}`           |
| 2026-12-10 | `https://nexo-ten-indol.vercel.app`                  | `{"lista":true,"frontend":200,"api":200}` (787 ms)  |
| 2026-12-10 | `https://nexo-ten-indol.vercel.app` tras el rollback | `{"lista":true,"frontend":200,"api":200}` (1212 ms) |

## Comprobación manual (ventana privada, URL de producción)

- [x] Abrir directamente `/heroes/3` y `/formacion/1` y recargar: cargan sin pasar por la portada
      (captura `docs/capturas/paso28-rutaDirecta.jpg`).
- [x] Rutas directas desde fuera del navegador (`curl`): `/`, `/heroes/3`, `/formacion/1`,
      `/equipos`, `/ingresar` y `/coordinacion` responden 200.
- [ ] Iniciar sesión, crear un equipo, recargar, volver a iniciar sesión y encontrarlo en `/equipos`.
- [ ] Editar el equipo y eliminarlo.
- [ ] Salir: la cabecera vuelve a mostrar «Ingresar».

## Rollback

Procedimiento: Vercel → **Deployments** → elegir el último despliegue que funcionaba → **Promote to
Production** (o **Instant Rollback**). No reconstruye: vuelve a servir una versión ya construida.
Después, ejecutar la prueba de humo contra la URL de producción.

Ensayo:

- **Fecha:** 2026-12-10.
- **De → a (commit):** `c5acbf8` (PR #29, segundo despliegue, creado a propósito con el commit
  `addc55e` para tener a qué volver) → `7ca5152` (PR #28).
- **Tiempo hasta servir la versión anterior:** _anotar_.
- **Prueba de humo después del rollback:** `{"lista":true,"frontend":200,"api":200}` en 1212 ms
  (captura `docs/capturas/paso28-rollback.jpg`).
- Después de un Instant Rollback, Vercel deja de promover solos los despliegues nuevos de `main`
  hasta que se vuelve a promover uno a mano: hay que hacerlo para que producción siga a `main`.
