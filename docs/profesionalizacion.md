# Profesionalización de la entrega

## Revisión del índice

`npm run entrega` lee la tabla «Índice de entrega» de `docs/evidencias.md`, la pasa por
`revisarEntrega` (pasos 1–29, exactamente una fila por paso, ruta, símbolo y prueba no vacíos) y
además comprueba que cada ruta y cada archivo citado en la columna Prueba existan. Lo mismo se
comprueba en `tests/revisarEntrega.test.ts`, así que la CI falla si el índice queda con huecos.

`revisarEntrega` solo revisa la estructura: que una ruta esté escrita no demuestra que la prueba
pase. Eso lo demuestran `npm test`, la CI y la revisión de la docente.

## README desde cero

**No realizado.** No hubo tiempo para que otra persona ejecutara el README desde cero antes de
la entrega. Lo que sí está hecho: la sección «Ejecutar todo desde cero» del README con los
comandos de los tres proyectos y el resultado esperado de cada uno, y la CI, que en cada push
instala y construye el proyecto desde un clon limpio (`npm ci`), que es la prueba automática
más cercana a «desde cero».

## Feedback recibido

No hay feedback externo registrado (ver el punto anterior).

## Mejora aplicada

Sin feedback externo, la mejora sale de la propia CI: en el paso 27 la ejecución en limpio
mostró que `apps/web` no construía sin las dependencias de la raíz (`zod` desde
`packages/dominio`). Se corrigió en la CI (commit `44e05ef`), se aplicó al Install Command de
Vercel y ahora el README indica instalar la raíz antes que `apps/web`.

## Defensa de cinco minutos (guion)

1. **Qué es NEXO (30 s).** Frontend para formar escuadrones de héroes y asignarlos a misiones,
   sobre la API docente. Publicado en https://nexo-ten-indol.vercel.app.
2. **Arquitectura (1 min).** Monorepo con `packages/dominio` (funciones puras y tipos compartidos),
   `labs/vite` (laboratorio), `apps/web` (Next.js: páginas de servidor para el catálogo público,
   componentes de cliente para sesión y formularios) y `labs/signals`.
3. **Datos seguros (1 min).** Todas las respuestas de la API se validan (`interpretarEquipo`,
   esquemas de Zod) y los errores se distinguen: HTTP, red y formato (`describirError`). El token
   vive solo en memoria; un 401 limpia la sesión.
4. **Demostración (1 min 30 s).** Ingresar, formar un equipo en `/formacion/1`, guardarlo,
   verlo en `/equipos`, editarlo y asignarlo a una misión por GraphQL.
5. **Calidad (1 min).** 152 pruebas, CI con tres jobs (raíz, `apps/web`, `labs/signals`) y una
   ejecución roja conservada, prueba de humo de la publicación y rollback ensayado.
6. **Una decisión y un límite (30 s).** Decisión: la caché del catálogo guarda la promesa y no
   el valor, para deduplicar peticiones en curso. Límite: la caché del servidor es una por
   instancia; en producción real convendría caducidad o la caché de Next.js.

Ensayo: no realizado.
