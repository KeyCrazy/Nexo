# NEXO · Taller guiado

Base ejecutable del laboratorio Vite. Durante el taller construyes el frontend Next.js y consumes la API docente. La docente proporciona el backend, la autenticación del servidor y la base de datos; no debes implementarlos. Consulta /guias/nexo-api-estudiante.md para usar la API v2.

## Inicio

Usa Node 22.12 o superior. Abre esta carpeta en VS Code y ejecuta en su terminal:

```sh
npm install
npm run dev
```

Abre la URL que indica Vite. Debes ver 18 héroes o un error con reintento. Guarda package-lock.json y usa npm ci en las siguientes instalaciones.

## Cada paso

1. Completa el archivo en la guía.
2. Ejecuta sus pruebas cuando estén disponibles.
3. Crea o reemplaza el archivo en la ruta indicada, sin borrar tu trabajo previo.
4. Importa el módulo donde se indica y comprueba el cambio visible.
5. Ejecuta npm run typecheck y npm run build.

Las pruebas del navegador cubren casos de funciones, no sustituyen TypeScript, integración, seguridad ni revisión docente. Los pasos locales requieren pruebas en tu proyecto.

## Estructura final

```text
nexo-taller/
  labs/vite/          Laboratorio inicial, ya ejecutable
  packages/dominio/  Tipos y funciones compartidas
  apps/web/          Crear con Next.js en el paso 15
  labs/signals/      Crear en el paso 23
  wasm/              Crear en el paso 24
  tests/             Añadir durante el taller
  docs/              Evidencias y decisiones
```

No crees apps/web ni labs/signals con plantillas antes de ejecutar sus generadores. Después copia los archivos del paso. Los ZIP de avance incluyen un archivo actual y ejercicios aprobados; no sustituyen el repositorio local ni respaldan modificaciones hechas en VS Code.

## Ejecutar todo desde cero

Requisitos: Node 22.12 o superior (uso 24) y git. No hace falta backend propio ni ninguna clave:
la API es la de la docente y la cuenta se crea desde la propia app.

```sh
git clone https://github.com/KeyCrazy/Nexo.git nexo-taller
cd nexo-taller
npm ci                              # raíz: dominio, labs/vite, tests
npm ci --prefix apps/web            # frontend Next.js
npm ci --prefix labs/signals        # laboratorio de signals
```

| Qué                           | Comando (desde la raíz)                                  | Resultado esperado                      |
| ----------------------------- | -------------------------------------------------------- | --------------------------------------- |
| Calidad de la raíz            | `npm run lint`, `npm run typecheck`                      | Sin errores                             |
| Pruebas                       | `npm test`                                               | Todas en verde                          |
| Laboratorio Vite              | `npm run dev`                                            | Catálogo de 18 héroes en el puerto 5173 |
| Frontend Next.js (dev)        | `cd apps/web` y `npm run dev`                            | NEXO en http://localhost:3000           |
| Frontend Next.js (producción) | `cd apps/web`, `npm run build` y `npm start`             | Igual, compilado                        |
| Laboratorio de signals        | `cd labs/signals` y `npm run dev`                        | Presupuesto reactivo                    |
| Prueba de humo publicada      | `npm run verificar -- https://nexo-ten-indol.vercel.app` | `lista: true`                           |
| Índice de evidencias          | `npm run entrega`                                        | Pasos 1–29 completos                    |

`apps/web` lee la URL de la API de `NEXT_PUBLIC_NEXO_API` (ver `apps/web/.env.example`); si no
existe, usa la API v2 docente. Para iniciar sesión, crea una cuenta en `/ingresar` con un alias y
una clave exclusivos para el ejercicio.

Documentación: `docs/evidencias.md` (índice y evidencias por paso), `docs/despliegue.md`
(publicación y rollback), `docs/ia.md` (uso de IA) y `docs/profesionalizacion.md` (revisión
externa y defensa). Producción: https://nexo-ten-indol.vercel.app

## Recursos

Catálogo y arte original: https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1/catalogo
Uso educativo en el reto NEXO.
Guía: https://frontend-ucaldas-yanethm.fly.dev/modulo-6/reto-nexo#taller
