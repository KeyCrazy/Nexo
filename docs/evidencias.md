# Evidencias de NEXO

Cada tema necesita implementación y prueba. Este archivo no es una calificación.

## Índice de entrega

Una fila por paso: archivo, símbolo y cómo se prueba. `npm run entrega` lo pasa por
`revisarEntrega` y comprueba que cada ruta y cada archivo citado existan. Producción:
https://nexo-ten-indol.vercel.app

| Paso | Tema                          | Ruta                                  | Símbolo                                                 | Prueba                                                                                         |
| ---- | ----------------------------- | ------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 1    | Gestores de paquetes          | `docs/instalacion.md`                 | `npm ci` (instalación reproducible)                     | `npm ci` + `npm run dev`, captura `docs/capturas/paso1-catalogo.jpg`                           |
| 2    | Primer proyecto React y Vite  | `labs/vite/src/TarjetaHeroe.tsx`      | `TarjetaHeroe`                                          | `npm run build`, captura `docs/capturas/paso2-seleccion.jpg`                                   |
| 3    | TypeScript profundizado       | `packages/dominio/estado.ts`          | `EstadoCarga`, `esObjeto`                               | `npm run typecheck`, captura `docs/capturas/paso3-errorEstadoCarga.jpg`                        |
| 4    | Funciones flecha y anónimas   | `packages/dominio/filtrar.ts`         | `filtrarHeroes`                                         | `tests/dominio.test.ts`                                                                        |
| 5    | Recorrer arrays y objetos     | `packages/dominio/resumir.ts`         | `resumirEquipo`                                         | `tests/potencia.test.ts`                                                                       |
| 6    | Spread y rest                 | `packages/dominio/reclutar.ts`        | `reclutar`, `sumarCreditos`                             | `tests/dominio.test.ts`                                                                        |
| 7    | JavaScript moderno            | `packages/dominio/etiqueta.ts`        | `etiquetaMision`                                        | prueba de la guía, captura `docs/capturas/paso7-misionElegida.jpg`                             |
| 8    | Funciones síncronas y async   | `packages/dominio/cargar.ts`          | `cargarJSON`                                            | prueba de la guía, captura `docs/capturas/paso8-errorCargar.jpg`                               |
| 9    | Hooks desde cero              | `labs/vite/src/useCatalogo.ts`        | `useCatalogo`                                           | captura `docs/capturas/paso9-cargaYReintentar.jpg`                                             |
| 10   | Gestión de estado global      | `packages/dominio/equipoReducer.ts`   | `equipoReducer`                                         | `tests/dominio.test.ts`, `tests/equipo.test.ts`                                                |
| 11   | Formatos de intercambio       | `packages/dominio/filtros.ts`         | `serializarFiltros`                                     | `tests/dominio.test.ts`                                                                        |
| 12   | Componentes UI modernos       | `labs/vite/src/EstadoCatalogo.tsx`    | `EstadoCatalogo`                                        | captura `docs/capturas/paso12-estadoError.jpg`                                                 |
| 13   | Tooling y flujo de desarrollo | `package.json`                        | scripts `lint`, `format:check`, `typecheck`, `test`     | `npm run lint` + `npm run format:check`, captura `docs/capturas/paso13-resultadosComandos.jpg` |
| 14   | Testing frontend              | `tests/equipo.contrato.ts`            | `probarReducer`                                         | `tests/equipo.test.ts`                                                                         |
| 15   | Meta-frameworks               | `apps/web/components/EnlaceHeroe.tsx` | `rutaHeroe`, `EnlaceHeroe`                              | `npm run build` en `apps/web`, captura `docs/capturas/paso15-expediente.jpg`                   |
| 16   | Arquitecturas de rendering    | `apps/web/lib/catalogoServidor.ts`    | `cargarCatalogoServidor`                                | `tests/catalogoServidor.test.ts`                                                               |
| 17   | Servicios web                 | `apps/web/lib/servicios.ts`           | `obtenerHeroes`, `obtenerHeroe`, `crearEquipo`          | `tests/servicios.test.ts`                                                                      |
| 18   | REST API                      | `apps/web/lib/operaciones.ts`         | CRUD de equipos y asignaciones (12 operaciones)         | `tests/operaciones.test.ts`                                                                    |
| 19   | Autenticación y autorización  | `apps/web/lib/autenticacion.ts`       | `iniciarSesion`, `obtenerUsuarioActual`, `cerrarSesion` | `tests/autenticacion.test.ts`                                                                  |
| 20   | Formularios complejos         | `apps/web/lib/formulario.ts`          | `equipoSchema`, `formularioEquipoSchema`                | `tests/formulario.test.ts`                                                                     |
| 21   | APIs type-safe                | `apps/web/lib/respuestaEquipo.ts`     | `interpretarEquipo`, `esEquipo`                         | `tests/respuestaEquipo.test.ts`                                                                |
| 22   | GraphQL                       | `apps/web/lib/consultas.ts`           | `consultarMision`, `asignarEquipo`                      | `tests/consultas.test.ts`                                                                      |
| 23   | Reactividad y signals         | `labs/signals/src/presupuesto.ts`     | `crearPresupuesto`                                      | `tests/presupuesto.test.ts`                                                                    |
| 24   | WebAssembly                   | `labs/vite/src/potenciaWasm.ts`       | `cargarMotorPotencia`, `mediaJs`                        | `tests/potencia.test.ts`                                                                       |
| 25   | Performance web               | `apps/web/lib/cacheCatalogo.ts`       | `crearCacheCatalogo`                                    | `tests/cacheCatalogo.test.ts`                                                                  |
| 26   | Desarrollo asistido por IA    | `packages/dominio/normalizarIds.ts`   | `normalizarIds`                                         | `tests/normalizarIds.test.ts`, registro en `docs/ia.md`                                        |
| 27   | CI/CD y DevOps                | `.github/workflows/ci.yml`            | jobs `verificar`, `web`, `signals`                      | ejecución verde https://github.com/KeyCrazy/Nexo/actions/runs/48494821576                      |
| 28   | Despliegue en producción      | `scripts/comprobarPublicacion.ts`     | `comprobarPublicacion`                                  | `tests/comprobarPublicacion.test.ts` + `npm run verificar`, registro en `docs/despliegue.md`   |
| 29   | Profesionalización frontend   | `packages/dominio/revisarEntrega.ts`  | `revisarEntrega`                                        | `tests/revisarEntrega.test.ts` + `npm run entrega`                                             |

## Módulo 3 · Gestores de paquetes

**Requisito:** instalar el proyecto con un solo gestor, conservar el lockfile, documentar la instalación reproducible y arrancar el laboratorio Vite.

**Dónde:**

- `docs/instalacion.md` → gestor elegido (npm), comando reproducible (`npm ci`) y sus equivalentes en pnpm y Yarn.
- `package-lock.json` → único lockfile del repositorio (no hay `yarn.lock` ni `pnpm-lock.yaml`).
- `package.json` → scripts `dev`, `build` y `typecheck`.

**Cómo se comprueba:**

- `node --version` → v24.21.0 (mínimo pedido: 22.12). `npm -v` → 11.19.0.
- `npm install` una vez → se genera `package-lock.json`.
- `npm run dev` → abrí http://localhost:5173 y aparece el catálogo con 18 héroes (captura `docs/capturas/paso1-catalogo.jpg`).
- Sin conexión con la API aparece «TypeError: Failed to fetch» con el botón Reintentar; al pulsarlo con conexión vuelven los 18 héroes .

**Decisión propia:** elegí npm porque viene con Node y el proyecto ya traía `package-lock.json`; usar pnpm o Yarn habría creado un segundo lockfile con versiones que podrían no coincidir. Para las siguientes instalaciones uso `npm ci`, que instala exactamente lo del lockfile y falla si no coincide con `package.json`. Commit `d559a96`.

---

## Módulo 4 · Primer proyecto React y Vite

**Requisito:** crear el componente `TarjetaHeroe`, usarlo en el map del catálogo pasando `heroe` y `onReclutar`, mostrar el héroe seleccionado, comprobar HMR y generar `dist` con build.

**Dónde:**

- `labs/vite/src/TarjetaHeroe.tsx` → `TarjetaHeroe({ heroe, onReclutar })`; el botón llama a `onReclutar(heroe)`.
- `labs/vite/src/App.tsx` → estado `seleccionado` y función `cambiarSelec(h)`; dentro de `heroes.map(...)` se renderiza `<TarjetaHeroe heroe={heroe} onReclutar={cambiarSelec} />`.
- `packages/dominio/tipos.ts` → tipo `Heroe`, compartido con la futura app Next.js.

**Cómo se comprueba:**

- `npm run dev` → al pulsar Reclutar en Voltaria aparece «heroe seleccionado: Voltaria» (captura `docs/capturas/paso2-seleccion.jpg`).
- HMR: con un héroe seleccionado cambié el `<h1>` de «NEXO» a «Mi central» y guardé; el título cambió sin recargar y la selección se mantuvo. La terminal mostró `hmr update /src/App.tsx`.
- `npm run build` → `tsc --noEmit` sin errores y se generó `dist/index.html` y `dist/assets/` (un .js y un .css con hash).

**Decisión propia:** el estado del héroe vive en `App` y la tarjeta solo avisa con `onReclutar`, así `TarjetaHeroe` no depende de dónde se guarda la selección. Guardé solo el nombre (`string`) porque la interfaz solo lo muestra; si más adelante necesito coste o rol, cambiaré el estado a `Heroe | null`. Diferencia de build con Next.js: Vite genera archivos estáticos en `dist/` que se renderizan en el navegador; `next build` además prerenderiza páginas en el servidor y genera `.next/`. Commit `addf556`. La consola avisaba de que cada elemento de la lista necesitaba una key; estaba dentro de <article> en TarjetaHeroe y la moví a <TarjetaHeroe key={heroe.id} /> en el map de App, porque React solo la lee en el elemento que devuelve el map. Commit 5ca7efa.
---

## Módulo 3 · TypeScript profundizado

**Requisito:** sustituir los estados separados de carga por `EstadoCarga<Heroe[]>`, validar con Zod el catálogo recibido antes de guardarlo (id, nombre, rol, coste y estadísticas) y comprobar con un fixture que un coste en texto se rechaza y la interfaz muestra el error.

**Dónde:**

- `packages/dominio/estado.ts` → tipo `EstadoCarga<T>` con tres casos: `cargando`, `error` (con `mensaje`) y `listo` (con `datos`).
- `packages/dominio/esquemas.ts` → `esquemaHeroe` (id, nombre, rol, coste, fuerza, inteligencia, velocidad y `arte` opcional) y `esquemaCatalogo` (`{ heroes: Heroe[] }`).
- `packages/dominio/tipos.ts` → `Heroe = z.infer<typeof esquemaHeroe>`.
- `labs/vite/src/App.tsx` → un solo estado `carga`; en el `useEffect`, `esquemaCatalogo.safeParse(datos)` antes de `setCarga({ estado: "listo", datos: resultado.data.heroes })`; el JSX decide qué mostrar según `carga.estado`.
- `labs/vite/public/fixtures/catalogo` → fixture con `"coste": "dieciocho"`.

**Cómo se comprueba:**

- `npm run typecheck` y `npm run build` sin errores.
- TypeScript obliga a comprobar el estado: al leer `carga.datos` fuera del caso `"listo"`, `tsc` da el error (captura `docs/capturas/paso3-errorEstadoCarga.jpg`).
- Con `VITE_API_URL=/fixtures` en `.env.local` la app carga el fixture y muestra «Catalogo invalido: heroes.0.coste-->Invalid input: expected number, received string» con el botón Reintentar (captura `docs/capturas/paso3-errorCosteString.jpg`).
- Sin `.env.local` la API real pasa la validación y aparecen los 18 héroes.

**Decisión propia:**

- Saqué el tipo `Heroe` del esquema con `z.infer` en vez de mantener un tipo escrito a mano, para que el tipo y la validación no puedan desincronizarse: si añado un campo al esquema, el tipo cambia solo.
- Al principio pasaba el error del `catch` directamente como `mensaje`; como `e` es `any`, TypeScript no lo detectó, pero React falló con «Objects are not valid as a React child». Ahora guardo `e instanceof Error ? e.message : String(e)`.
- Guardo `resultado.data.heroes` y no el JSON original, así solo entran en el estado datos ya validados.
- Para probar el fixture uso la variable `VITE_API_URL` en vez de cambiar el código, de modo que la app entregada siempre usa la API real.

Commit `c04fe7a`.

---

## Módulo 3 · Funciones flecha y anónimas

**Requisito:** completar `filtrarHeroes` conservando nombre, parámetros y export; pasar las pruebas de la guía (BRUMA encuentra a Bruma, búsqueda vacía conserva los héroes, nombre inexistente devuelve `[]`) e integrarla en `App.tsx` con un cambio visible.

**Dónde:**

- `packages/dominio/filtrar.ts` → `filtrarHeroes(heroes, texto)`, función flecha que normaliza el texto con `trim()` y `toLocaleLowerCase()` y usa `heroes.filter` con un callback anónimo `heroe => ...includes(buscado)`.
- `labs/vite/src/App.tsx` → estado `busqueda`, `<input type="search">` y `const filtrados = carga.estado === "listo" ? filtrarHeroes(carga.datos, busqueda) : []`; el catálogo pinta `filtrados.map(...)` o el mensaje «Ningún heroe coincide con "…"» si está vacío.

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde.
- `npm run typecheck` y `npm run build` sin errores.
- En la app: con el campo vacío aparecen los 18 héroes (captura `docs/capturas/paso4-todosLosHeroes.jpg`); al escribir `BRUMA` solo aparece Bruma (captura `docs/capturas/paso4-busquedaBruma.jpg`); con un nombre inexistente aparece el mensaje de sin resultados (captura `docs/capturas/paso4-resultadoVacio.jpg`).

**Decisión propia:**

- Mi primera versión comparaba con `===` y lanzaba un error si `heroes` estaba vacío: la búsqueda vacía devolvía `[]` y no encontraba coincidencias parciales. La cambié a `includes`, que conserva todos los héroes con texto vacío y encuentra búsquedas parciales como «bru», y quité el `throw` porque un resultado vacío no es un error, es `[]`.
- Normalizo el texto una sola vez fuera del `filter` (`buscado`) en lugar de en cada héroe.
- En `App` calculo `filtrados` una vez antes del JSX para usar el mismo resultado en el contador, en el mensaje de vacío y en la lista; necesito la comprobación `carga.estado === "listo"` porque TypeScript no deja leer `carga.datos` en otro estado.

Commit `b4198f5`.

---

## Módulo 3 · Recorrer arrays y objetos

**Requisito:** completar `resumirEquipo` para devolver un objeto con coste total, potencia y roles sin duplicados; pasar las pruebas de la guía (equipo vacío → coste 0 y potencia 0, tres héroes → coste 90 y potencia 211, roles sin duplicados) e integrarlo en `App.tsx`.

**Dónde:**

- `packages/dominio/resumir.ts` → `resumirEquipo(equipo)`: `reduce` para el coste, `reduce` + `Math.round` al final para la potencia (media de fuerza, inteligencia y velocidad de cada héroe) y `[...new Set(equipo.map(h => h.rol))]` para los roles.
- `labs/vite/src/App.tsx` → estado `equipo: Heroe[]`; `reclutar(h)` añade con `[...actual, h]` y usa `some` para no repetir; `resumen = resumirEquipo(equipo)` se muestra en la sección «Mi equipo».

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde.
- `npm run typecheck` y `npm run build` sin errores.
- Sin reclutar: «Aún no has reclutado a nadie», coste 0 y potencia 0 (captura `docs/capturas/paso5-sinReclutar.jpg`).
- Con tres héroes reclutados el coste coincide con la suma de sus tarjetas (captura `docs/capturas/paso5-3HeroesReclutados.jpg`).
- Con dos héroes del mismo rol, el rol aparece una sola vez (captura `docs/capturas/paso5-rolesSinRepetir.jpg`).
- Reclutar dos veces al mismo héroe no lo duplica en el equipo.

**Decisión propia:**

- Mi primera versión dividía la suma de estadísticas entre el número de héroes en vez de entre 3, redondeaba dentro del `reduce` y devolvía el `Set` directamente. Con tres héroes la división coincidía por casualidad, pero con uno solo la potencia salía triplicada. Ahora divido entre 3, redondeo una vez al final para no acumular error, y convierto el `Set` en array para que el tipo sea siempre `string[]` y la interfaz pueda usar `join`.
- En el paso 2 guardaba solo el nombre del héroe seleccionado; para resumir un equipo necesito coste, rol y estadísticas, así que cambié el estado a `Heroe[]`, como había previsto en esa evidencia.
- `reclutar` usa la forma funcional `setEquipo(actual => ...)` y no muta el array, para que React detecte el cambio, y comprueba por `id` con `some` para no reclutar dos veces al mismo héroe.

Commit `36a3afa`.

---

## Módulo 3 · Spread y rest

**Requisito:** completar `reclutar(equipo, heroe)` para añadir un héroe sin mutar el array, sin duplicados y con un máximo de 4 integrantes, y `sumarCreditos(...costes)` con parámetro rest; pasar las pruebas de la guía e integrarlas en `App.tsx`.

**Dónde:**

- `packages/dominio/reclutar.ts` → `reclutar(equipo, heroe)`: si el `id` ya existe (`some`) o hay 4 integrantes devuelve el mismo `equipo`; si no, devuelve un array nuevo `[...equipo, heroe]`. `sumarCreditos(...costes)`: el rest recoge los argumentos en un array y `reduce` los suma.
- `labs/vite/src/App.tsx` → `alReclutar(h)` llama a `setEquipo(actual => reclutar(actual, h))`; la sección «Mi equipo» muestra `sumarCreditos(...equipo.map(h => h.coste))` y el aviso «Equipo completo (4/4)» cuando `equipo.length >= 4`.

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde (añade sin mutar, no admite duplicados ni un quinto integrante, `sumarCreditos(20, 30, 40)` → 90).
- `npm run typecheck` y `npm run build` sin errores.
- En la app: con 4 héroes aparece «Equipo completo (4/4)» y un quinto no entra (captura `docs/capturas/paso6-equipoLleno.jpg`); reclutar dos veces al mismo héroe no lo duplica; los créditos coinciden con la suma de las tarjetas.

**Decisión propia:**

- En el paso 5 la regla de no repetir héroes estaba dentro de `App`. La moví a `packages/dominio/reclutar.ts` y añadí el límite de 4, para que la regla esté en un solo sitio, se pueda probar sin React y la app Next.js la reutilice. Renombré la función de `App` a `alReclutar` para que no chocara con la del dominio.
- `reclutar` nunca usa `push`: devuelve el mismo array cuando no hay cambios o uno nuevo con spread, así React detecta el cambio y el estado anterior no se modifica.
- En `sumarCreditos(...equipo.map(h => h.coste))` se usan los dos operadores: el spread despliega el array en argumentos y el rest los vuelve a recoger en `costes`.

Commit `b65c35e`.

---

## Módulo 3 · JavaScript moderno

**Requisito:** completar `etiquetaMision(mision?)` con desestructuración y `??` para que una misión ausente muestre «Sin misión / 100» y se conserven el presupuesto 0 y el nombre vacío; pasar las pruebas de la guía e integrarla en `App.tsx`.

**Dónde:**

- `packages/dominio/etiqueta.ts` → `etiquetaMision(mision?)`: `const { nombre, presupuesto } = mision ?? {}` y devuelve `nombre ?? "Sin misión"` y `presupuesto ?? 100`.
- `packages/dominio/esquemas.ts` → `esquemaMision` (`nombre` y `presupuesto` con `.nullable().optional()`, `objetivo`, `rolesRequeridos`) y `esquemaCatalogo` ampliado con `misiones`.
- `packages/dominio/tipos.ts` → `Mision` y `Catalogo` generados con `z.infer`.
- `labs/vite/src/App.tsx` → estado `EstadoCarga<Catalogo>` y `misionId`; `<select>` con «Sin misión» y las misiones de la API; `mision = etiquetaMision(misiones.find(m => m.id === misionId))`; muestra `Créditos: {creditos} / {mision.presupuesto}` y «Presupuesto superado» si se pasa.

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde (sin misión → «Sin misión / 100», conserva presupuesto 0, conserva nombre vacío).
- `npm run typecheck` y `npm run build` sin errores.
- Sin misión elegida aparece «Sin misión» con presupuesto 100 (captura `docs/capturas/paso7-sinMision.jpg`).
- Al elegir una misión aparecen su nombre y su presupuesto real (captura `docs/capturas/paso7-misionElegida.jpg`).
- Si los créditos del equipo superan el presupuesto aparece «Presupuesto superado» (captura `docs/capturas/paso7-presupuestoSuperado.jpg`).

**Decisión propia:**

- Uso `??` y no `||`: `||` sustituiría también `0` y `""`, que son valores válidos. Tampoco uso valores por defecto en la desestructuración (`{ nombre = "Sin misión" }`) porque solo se aplican con `undefined`, y el tipo admite `null`.
- Primero integré la función con `etiquetaMision(undefined)` (commit `02ef2ce`). Después vi que la API ya devolvía `misiones` y que Zod las descartaba, así que añadí `esquemaMision`, cambié el estado a `EstadoCarga<Catalogo>` y añadí un selector (commit `dd446ad`). `find` devuelve `undefined` cuando no hay misión elegida, que es justo el caso que resuelve `etiquetaMision`.
- Sustituí el `type Mision` escrito a mano por `z.infer<typeof esquemaMision>`: el tipo anterior exigía `nombre` y `presupuesto`, aunque pueden faltar, y así tipo y validación no se desincronizan.
- Al ampliar el esquema, el fixture inválido del paso 3 dejó de tener solo un error (le faltaba `misiones`); le añadí `"misiones": []` para que siga probando únicamente el coste en texto (commit `f628807`).

Commits `02ef2ce`, `dd446ad` y `f628807`.

---

## Módulo 3 · Funciones síncronas y asíncronas

**Requisito:** completar `cargarJSON<T>(url, signal?)` con `async/await`: devolver el JSON de una respuesta 200, rechazar una respuesta 404 comprobando `response.ok` y propagar la señal de cancelación a `fetch`; integrarla en `App.tsx`.

**Dónde:**

- `packages/dominio/cargar.ts` → `cargarJSON<T>`: `await fetch(url, { signal })`, `throw new Error("Error " + status + " al cargar " + url)` si `!response.ok`, y `return response.json()`.
- `labs/vite/src/App.tsx` → dentro del `useEffect`, la función `async cargar()` llama a `cargarJSON<unknown>(url, controller.signal)`, valida con `esquemaCatalogo.safeParse` y usa `try/catch` en lugar de la cadena `.then().catch()`. La limpieza del efecto hace `controller.abort()`.

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde (200 devuelve el JSON, 404 rechaza, la señal llega a `fetch`).
- `npm run typecheck` y `npm run build` sin errores.
- Con una URL inexistente aparece «Error 404 al cargar …» con el botón Reintentar (captura `docs/capturas/paso8-errorCargar.jpg`).
- Con el fixture inválido sigue apareciendo el error de Zod del coste: la validación se mantiene tras el cambio (captura `docs/capturas/paso8-errorCosteFuncionando.jpg`).
- En la pestaña Network, la primera petición a `catalogo` aparece como cancelada: StrictMode monta el efecto dos veces y `abort()` detiene la primera (captura `docs/capturas/paso8-signalFunciona.jpg`).

**Decisión propia:**

- Llamo a `cargarJSON<unknown>` y no a `cargarJSON<Catalogo>`: el genérico no valida nada, solo le dice a TypeScript que confíe. Con `unknown` el compilador me obliga a pasar por `safeParse` antes de usar los datos, así no puedo saltarme Zod sin querer.
- El callback de `useEffect` no puede ser `async` porque debe devolver la función de limpieza, no una promesa; por eso declaro `cargar()` dentro y la llamo.
- En el `catch` ignoro el error si `controller.signal.aborted`: al cancelar, `fetch` lanza un `AbortError` que no es un fallo real y no debe mostrarse al usuario.
- El mensaje de error incluye el status y la URL, para distinguir un 404 de un fallo de red o de validación.

Commit `bf6cc11`.

---

## Módulo 4 · Hooks desde cero

**Requisito:** sacar la carga del catálogo de `App.tsx` a un hook propio que use `cargarJSON`, con estado de carga y un botón de reintento que vuelva a pedir los datos; comprobar que la petición se cancela al desmontar durante una carga lenta y conectar `equipoReducer` a `useReducer`.

**Dónde:**

- `labs/vite/src/useCatalogo.ts` → `useCatalogo(url)`: estado `EstadoCarga<Catalogo>`, `intento` para reintentar, `useEffect` con dependencias `[url, intento]` que llama a `cargarJSON<unknown>(url, controller.signal)`, valida con `esquemaCatalogo.safeParse` y devuelve `{ carga, recargar }`. La limpieza del efecto hace `controller.abort()`.
- `packages/dominio/equipo.ts` → `equipoReducer(equipo, accion)` con las acciones `añadir` (reutiliza `reclutar`), `quitar` y `vaciar`, tipadas en `AccionEquipo`.
- `labs/vite/src/App.tsx` → `Central` usa `useCatalogo(URL_CATALOGO)` y `useReducer(equipoReducer, [])`; `alReclutar` hace `dispatch({ tipo: "añadir", heroe })`; botón «Vaciar equipo». `App` monta o desmonta `Central` con un botón visible solo en desarrollo (`import.meta.env.DEV`).

**Cómo se comprueba:**

- `npm run typecheck` y `npm run build` sin errores.
- Se muestra «Buscando héroes…» mientras carga; ante un error, «Reintentar» vuelve a pedir el catálogo sin recargar la página (captura `docs/capturas/paso9-cargaYReintentar.jpg`).
- Con Network en «Slow 3G», al pulsar «Desmontar catálogo» mientras carga, la petición a `catalogo` aparece como cancelada (captura `docs/capturas/paso9-desmontarCatalogo.jpg`).
- Reclutar sigue respetando duplicados y el límite de 4 a través del reducer (captura `docs/capturas/paso9-reclutarFunciona.jpg`).
- «Vaciar equipo» deja el equipo en 0 y se desactiva cuando ya está vacío (captura `docs/capturas/paso9-vaciarEquipoFunciona.jpg`).

**Decisión propia:**

- El archivo de partida usaba estados separados, no validaba con Zod, solo cargaba `heroes` y no tenía reintento. Adapté el hook a lo que ya tenía (`EstadoCarga<Catalogo>`, validación y misiones) para no perder funcionalidad de los pasos 3, 7 y 8.
- El hook no pinta nada: devuelve el estado y `recargar`, y el componente decide cómo mostrarlos. La URL se define una sola vez en `App.tsx` y el hook la recibe por parámetro; en mi primera versión el hook la volvía a escribir y la ignoraba, lo que hacía inútil la dependencia `[url]`.
- Como `App` es la raíz y nunca se desmonta, separé el contenido en `Central` para poder desmontarlo. El botón es una herramienta de prueba, así que solo se muestra en desarrollo y no aparece en el build.
- `equipoReducer` reutiliza `reclutar` del paso 6 en la acción `añadir`, así las reglas de no duplicar y máximo 4 siguen en un solo sitio.

Commit `ddaffdf`.

---

## Módulo 5 · Gestión de estado global

**Requisito:** completar `equipoReducer(estado, accion)` con IDs (añadir hasta 4 distintos, retirar y vaciar, sin mutación), pasar las pruebas de la guía y conectarlo a un Context para que el equipo sea estado global.

**Dónde:**

- `packages/dominio/equipoReducer.ts` → `equipoReducer` con `switch` por `accion.tipo`: `añadir` (rechaza duplicados con `includes` y un quinto id, devuelve `[...estado, id]`), `retirar` (`filter`) y `vaciar` (`[]`).
- `labs/vite/src/EquipoContext.tsx` → `EquipoProvider` guarda `useReducer(equipoReducer, [])` y lo comparte; `useEquipo()` lo lee y lanza un error si se usa fuera del Provider.
- `labs/vite/src/App.tsx` → `App` envuelve todo en `EquipoProvider`; `Central` usa `useEquipo()`, obtiene los héroes del equipo buscando sus IDs en el catálogo y tiene botones «Retirar» y «Vaciar equipo».

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde.
- `npm run typecheck` y `npm run build` sin errores.
- Recluto varios héroes (captura `docs/capturas/paso10-equipoAntesDeDesmontar.jpg`), desmonto y vuelvo a montar el catálogo, y el equipo se conserva (captura `docs/capturas/paso10-equipoDespuesDeDesmontar.jpg`).
- «Retirar» quita solo a ese héroe (captura `docs/capturas/paso10-retirarFunciona.jpg`); duplicados y quinto héroe siguen bloqueados.

**Decisión propia:**

- El estado guarda solo IDs y los héroes se obtienen del catálogo: así no duplico datos y el catálogo validado sigue siendo la única fuente de verdad.
- Pongo el Provider por encima del componente que se desmonta: en el paso 9, con `useReducer` dentro de `Central`, el equipo se perdía al desmontar; ahora sobrevive.
- `useEquipo` lanza un error fuera del Provider en lugar de devolver `null`, para detectar el fallo enseguida.
- Este reducer sustituye a `equipo.ts` del paso 9 (que guardaba héroes completos), para no tener dos fuentes de la misma regla. Añadí el botón «Retirar», que quedó pendiente en el paso 9.

Commit `a44fa19`.

---

## Módulo 5 · Formatos de intercambio

**Requisito:** completar `serializarFiltros(nombre, rol)` con `URLSearchParams` para que la consulta conserve ñ, espacios y `&`, incluya nombre y rol y admita filtros vacíos; integrarla en `App.tsx`.

**Dónde:**

- `packages/dominio/filtros.ts` → `serializarFiltros(nombre, rol)`: `new URLSearchParams({ nombre, rol }).toString()`.
- `labs/vite/src/App.tsx` → estados `busqueda` y `rol` inicializados desde `window.location.search`; un `useEffect` escribe `"?" + serializarFiltros(busqueda, rol)` en la URL con `history.replaceState`; `<select>` de roles (sin repetir, sacados del catálogo) que filtra junto con la búsqueda; línea «Consulta» que muestra la cadena generada.

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde.
- `npm run typecheck` y `npm run build` sin errores.
- Con un nombre con espacios o `&` y un rol elegido, la consulta muestra los caracteres codificados (`+` para el espacio, `%26` para `&`) en pantalla y en la barra de direcciones (captura `docs/capturas/paso11-consultaCaracteryRol.jpg`).
- Al recargar la página los filtros se conservan, porque se leen de la URL (captura `docs/capturas/paso11-despuesDeRecargar.jpg`).

**Decisión propia:**

- No construyo la consulta concatenando texto: un `&` dentro del nombre se interpretaría como otro parámetro. `URLSearchParams` codifica y decodifica de forma simétrica, así que `get("nombre")` devuelve exactamente lo que se escribió.
- Guardo los filtros en la URL y no solo en el estado: así sobreviven a una recarga y se pueden compartir con un enlace. Uso `replaceState` en vez de `pushState` para no llenar el historial con una entrada por cada tecla.
- Los valores iniciales de `useState` se leen con una función (`useState(() => ...)`) para que la URL solo se procese al montar el componente.

Commit `60102d5`.

---

## Módulo 4 · Componentes UI modernos

**Requisito:** implementar `EstadoCatalogo(props)` sin modificar sus props: cargando con `role="status"`, error con `role="alert"` y botón Reintentar, lista vacía con «Sin héroes» y lista con un botón por héroe que llama a `onSeleccionar(id)`; integrarlo en `App.tsx` y comprobar los cuatro estados con ratón y teclado.

**Dónde:**

- `labs/vite/src/EstadoCatalogo.tsx` → `EstadoCatalogo(props)`: un `if` por estado (renderizado condicional); los botones son `<button type="button">` con `onClick={props.onReintentar}` y `onClick={() => props.onSeleccionar(heroe.id)}`.
- `labs/vite/src/App.tsx` → `Central` usa `EstadoCatalogo` para la carga, el error con reintento (`onReintentar={recargar}`) y el caso sin resultados del filtro. `DemoEstadoCatalogo` (solo en desarrollo) es un panel desplegable con un `<select>` que cambia las props para ver los cuatro estados y muestra qué callback se llamó.

**Cómo se comprueba:**

- Pruebas de la guía: los 3 casos en verde (carga y error accesibles, lista vacía y nombres, reintentar y seleccionar llaman al callback).
- `npm run typecheck` y `npm run build` sin errores.
- Panel de prueba cerrado (captura `docs/capturas/paso12-estadoCerrado.jpg`) y cada estado: cargando (`paso12-estadoCargando.jpg`), error con Reintentar (`paso12-estadoError.jpg`), «Sin héroes» (`paso12-sinHeroes.jpg`) y lista con héroes (`paso12-listaConHeroes.jpg`).
- Con teclado (Tab hasta «Raíz» y Enter) aparece «onSeleccionar recibió 37», el caso de ejemplo de la guía (captura `docs/capturas/paso12-seleccionar37.jpg`).

**Decisión propia:**

- Uso `<button>` nativos en lugar de `<div onClick>`: son accesibles con teclado y lectores de pantalla sin código extra, que es lo que pide probar «con ratón y teclado». `type="button"` evita que envíen un formulario si el componente acaba dentro de uno.
- El componente no conoce de dónde vienen los datos ni qué hace al seleccionar: recibe todo por props y avisa con callbacks. Por eso lo pude usar en la app real (reintentar llama a `recargar`) y en el panel de prueba con datos falsos sin cambiarlo.
- Sustituí mi carga, error y mensaje de «sin resultados» de `App.tsx` por este componente, para que esos estados se pinten igual en toda la app.
- El panel de prueba solo existe en desarrollo (`import.meta.env.DEV`), igual que el botón de desmontar del paso 9.

Commit `8edc51b`.

**Tokens primitivos y semánticos (paso 31):** los componentes no usan colores ni primitivos, solo tokens semánticos como `var(--color-acento)`. `packages/estilos/semanticos.css` define en `:root` que el acento es `var(--nexo-lima-300)`, y la clase `.tema-formacion` redefine solo `--color-acento`, `--color-acento-hover` y `--color-foco` con los dorados `--nexo-oro-300` y `--nexo-oro-200`. Como las variables CSS se heredan, todo lo que está dentro de `<main className="pagina tema-formacion">` (en `/formacion/[id]`) pasa a dorado sin una sola regla nueva en los componentes: el mismo botón y la misma tarjeta sirven para los dos temas. Si los componentes escribieran `#c9ee85` o `var(--nexo-lima-300)`, el tema dorado obligaría a duplicar cada regla con un selector `.tema-formacion …`; separando primitivos (qué colores existen) y semánticos (para qué se usa cada uno), un cambio de marca o de tema se hace en un solo lugar.

---

## Módulo 3 · Tooling y flujo de desarrollo

**Requisito:** completar los scripts de `package.json` (`dev`, `build`, `typecheck`, `lint`, `format:check`, `test`) con `build` encadenando la comprobación de tipos con `&&`; instalar y configurar ESLint, Prettier y Vitest, ejecutar los seis scripts y corregir sus errores.

**Dónde:**

- `package.json` → scripts `dev`, `build` (`npm run typecheck && vite build ...`), `typecheck`, `lint` (`eslint .`), `format:check` (`prettier --check .`) y `test` (`vitest run`); conserva `preview` y las dependencias del proyecto.
- `eslint.config.js` → reglas recomendadas de JavaScript, `typescript-eslint` y `react-hooks`, más `react-refresh`; ignora `dist`, `.next`, `node_modules` y `.github`.
- `.prettierrc.json` y `.prettierignore` → ancho de 100 y `endOfLine: "auto"`; ignora el lockfile, las capturas y el fixture.
- `tests/dominio.test.ts` → 7 pruebas de Vitest sobre `filtrarHeroes`, `reclutar`, `sumarCreditos`, `equipoReducer` y `serializarFiltros`; `tsconfig.json` incluye `tests` para comprobar también sus tipos.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (JSON válido con seis scripts, tests sin modo watch, build con comprobación de tipos).
- `npm run lint` sin errores ni avisos, `npm run format:check` sin archivos pendientes, `npm run typecheck` sin errores, `npm test` con 7 de 7 en verde y terminando solo, `npm run build` genera `dist/`, y `npm run dev` sirve la app (captura `docs/capturas/paso13-resultadosComandos.jpg`).
- Con un archivo temporal con `const n: number = "texto"`, `npm run build` se detiene con `TS2322` antes de llegar a Vite.

**Decisión propia:**

- `build` llama a `npm run typecheck` en vez de repetir `tsc --noEmit`, para que la comprobación de tipos esté definida en un solo script. Vite no comprueba tipos por sí solo; sin el `&&` se podría publicar código con errores de TypeScript.
- `test` usa `vitest run` y no `vitest`, porque el modo watch nunca termina y bloquearía la terminal o una integración continua.
- Mi Git convierte los finales de línea a CRLF en Windows (`core.autocrlf=true`); con el valor por defecto de Prettier (`lf`) `format:check` fallaba en todos los archivos tras cada checkout, así que uso `endOfLine: "auto"`.
- Formateé todo el proyecto con Prettier en este commit, sin cambios de lógica. El único aviso de lint (`EquipoContext.tsx` exporta el Provider y su hook) lo desactivé con un comentario que explica por qué: mantenerlos juntos solo pierde el Fast Refresh de ese archivo.
- Las pruebas de Vitest repiten casos de los pasos 4, 6, 10 y 11 para que esas reglas se comprueben también en mi proyecto y no solo en la página.

Commit `b2e6194`.

---

## Módulo 3 · Testing frontend

**Requisito:** implementar `probarReducer(reducer)`, que devuelve `true` si el reducer recibido cumple las reglas del equipo (añadir, retirar, vaciar, sin duplicados, máximo cuatro, sin mutar el array original) y `false` si falla o lanza; llevar los casos a Vitest contra el `equipoReducer` del paso 10 y comprobar que distinguen una implementación correcta de versiones con errores.

**Dónde:**

- `tests/equipo.contrato.ts` → `probarReducer(reducer)`: siete casos con la función auxiliar `cumple`, que guarda una copia del estado (`[...estado]`) antes de llamar al reducer y comprueba tanto el resultado como que el original no cambió; un `try/catch` devuelve `false` si el reducer lanza. Solo llama al parámetro `reducer`, no implementa otro.
- `tests/equipo.test.ts` → ejecuta `probarReducer` con el `equipoReducer` real (espera `true`) y con seis versiones defectuosas (espera `false`): admite duplicados, no tiene límite de cuatro, muta el estado con `push`, retira mal, no vacía y lanza un error.
- `package.json` → dependencias de pruebas de la guía: `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` y `@playwright/test`.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (acepta un reducer correcto, detecta duplicados y un quinto integrante, detecta mutación, retirada o vaciado defectuosos).
- `npm test` → 14 de 14 en verde: 7 de `dominio.test.ts` y 7 de `equipo.test.ts` (captura `docs/capturas/paso14-14pruebas.jpg`).
- `npm run lint`, `npm run format:check`, `npm run typecheck` y `npm run build` sin errores.

**Decisión propia:**

- La mutación se detecta comparando con una copia guardada antes de la llamada, no solo mirando el resultado: un reducer que hace `push` y devuelve el mismo array da el resultado «correcto», pero cambia el estado anterior.
- Incluyo casos límite además de los pedidos: retirar un id que no existe debe dejar el equipo igual.
- Para cada regla escribí una versión rota a propósito. Si una prueba no fallara con su versión rota, no estaría comprobando nada; así sé que cada caso de `probarReducer` sirve.
- `probarReducer` recibe acciones genéricas (`{ tipo: string; id?: number }`) y mi reducer tiene acciones tipadas (`Accion`); en el test lo adapto con una función envoltorio en vez de cambiar el tipo del reducer de la app.

Commit `f12fa97`.

---

## Módulo 4 · Meta-frameworks

**Requisito:** implementar `rutaHeroe(id)` (devuelve `/heroes/{id}` y rechaza ids que no sean enteros positivos) y `EnlaceHeroe({ heroe })`; crear `apps/web` con Next.js, copiar encima el esqueleto de `plantillas/web`, usar `EnlaceHeroe` en el catálogo, crear `loading.tsx`, `error.tsx` y `not-found.tsx`, y comprobar la navegación y la recarga de `/heroes/[id]`.

**Dónde:**

- `apps/web/components/EnlaceHeroe.tsx` → `rutaHeroe(id)` lanza un `Error` si `!Number.isInteger(id) || id <= 0`; `EnlaceHeroe` devuelve `<a href={rutaHeroe(heroe.id)}>{heroe.nombre}</a>`.
- `apps/web/app/catalogo/page.tsx` → componente de servidor que pide `API_NEXO + "/catalogo"`, valida con `esquemaCatalogo` de `packages/dominio` y lista cada héroe con `EnlaceHeroe`.
- `apps/web/app/heroes/[id]/page.tsx` → ruta dinámica: valida el id con `rutaHeroe`, pide `/heroes/{id}`, valida con `esquemaHeroe` y llama a `notFound()` si el id no es válido o la API responde 404.
- `apps/web/app/heroes/[id]/not-found.tsx`, `apps/web/app/not-found.tsx`, `apps/web/app/error.tsx` (cliente, con botón Reintentar que llama a `reset`) y `apps/web/app/catalogo/loading.tsx`.
- `plantillas/web/` → esqueleto de la guía, sacado de `nexo-avance.zip`, copiado sobre la app generada por `create-next-app`.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (ruta con distintos ids, rechaza cero, negativos y decimales, enlace con nombre y destino).
- `/catalogo` muestra los 18 héroes, cada uno con un enlace a `/heroes/{id}` (captura `docs/capturas/paso15-catalogo.jpg`).
- Al pulsar un héroe se abre su expediente, y recargar `/heroes/1` directamente también funciona (captura `docs/capturas/paso15-expediente.jpg`).
- `/heroes/73` muestra «Héroe no encontrado» con código HTTP 404; también `/heroes/abc`, `/heroes/0` y `/heroes/1.5` (captura `docs/capturas/paso15-heroNoEncontrado.jpg`).
- En `apps/web`, `npm run lint` y `npm run build` sin errores; en la raíz siguen pasando `lint`, `format:check`, `typecheck`, `test` y `build`.

**Decisión propia:**

- `rutaHeroe` también valida el parámetro de la URL en el servidor: así `/heroes/abc` o `/heroes/1.5` van a «no encontrado» sin llegar a pedir nada a la API.
- El catálogo y el expediente validan la respuesta con los esquemas de `packages/dominio`, el mismo código que usa el laboratorio Vite: un solo lugar define qué es un héroe válido.
- Al principio puse `loading.tsx` en `app/`: Next.js empezaba a enviar la página con «Cargando…» antes de saber si el héroe existía, y el «no encontrado» llegaba con código 200. Lo moví a `app/catalogo/`, donde está la carga grande, y ahora el expediente inexistente responde con un 404 real.
- La raíz no aplica su ESLint a `apps/web` (tiene su propia configuración de Next.js) ni a `plantillas/` (copia de referencia sin modificar). Añadí `!.env.example` al `.gitignore` de Next.js para subir la plantilla de variables sin subir `.env.local`.
- En este paso uso `<a>` como pide la guía; más adelante se puede cambiar por `Link` de Next.js para navegar sin recargar la página.

Commit `b68222f`.

---

## Módulo 4 · Arquitecturas de rendering

**Requisito:** implementar `cargarCatalogoServidor(api)` (GET `{api}/catalogo` con `cache: "no-store"`, barra final normalizada, `Error` con status numérico si falla HTTP y propagación del error de red); invocarla en `app/catalogo/page.tsx` como componente de servidor, pasar los héroes a un componente cliente que filtra, y añadir `loading.tsx` y `error.tsx`.

**Dónde:**

- `apps/web/lib/catalogoServidor.ts` → `cargarCatalogoServidor(api)`: quita las barras finales con `replace(/\/+$/, "")`, llama a `fetch(base + "/catalogo", { cache: "no-store" })`, lanza `Object.assign(new Error(...), { status })` si `!respuesta.ok` y devuelve `respuesta.json()`.
- `apps/web/app/catalogo/page.tsx` → componente de servidor asíncrono: valida el resultado con `esquemaCatalogo` y pasa `heroes` a `FiltrosCatalogo`.
- `apps/web/components/FiltrosCatalogo.tsx` → componente cliente (`"use client"`): filtra con `filtrarHeroes` y por rol, escribe los filtros en la URL con `serializarFiltros` y `router.replace`, y los lee al abrir con `useSearchParams`.
- `apps/web/app/catalogo/loading.tsx` y `apps/web/app/catalogo/error.tsx` (cliente, con Reintentar).
- `apps/web/app/page.tsx` → la portada carga las misiones en el servidor dentro de un `<Suspense>` y enlaza cada una a `/formacion/[id]`.
- `tests/catalogoServidor.test.ts` → 4 pruebas con `fetch` simulado: URL y `no-store`, barra final, error HTTP con `status` y error de red.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (usa la URL recibida y no-store, devuelve los datos sin fijarlos como constantes, propaga HTTP y red).
- `npm test` → 18 de 18 en verde; `lint`, `format:check`, `typecheck` y `build` sin errores en la raíz, y `lint` y `build` en `apps/web`.
- Con `npm run build` y `npm start`, el código fuente de `/catalogo` (Ctrl+U) ya contiene los héroes: el HTML se genera en el servidor (captura `docs/capturas/paso16-renderEnServidor.jpg`).
- Al escribir en «Buscar héroe» la lista se filtra en el navegador y la URL guarda el filtro (capturas `docs/capturas/paso16-busqueda.jpg` y `docs/capturas/paso16-busquedaenCatalogo.jpg`); al abrir esa URL, el HTML del servidor ya llega filtrado (captura `docs/capturas/paso16-busquedaEnRenderServidor.jpg`).
- La portada muestra las 7 misiones con enlace a su formación (captura `docs/capturas/paso16-misionesAlinicio.jpg`).

**Decisión propia:**

- Separé servidor y cliente: la carga de datos (que necesita la red y no cambia al filtrar) va en el componente de servidor, y solo lo interactivo (estado de los filtros) va en el componente cliente. Así el HTML inicial ya trae los héroes y el filtro no vuelve a pedir nada a la API.
- Uso `no-store` porque el catálogo de la API puede cambiar y quiero datos frescos en cada petición; el coste es una petición por visita, que se podrá reducir con la caché del paso 25.
- Añado la propiedad `status` al `Error` en lugar de crear una clase propia: quien lo captura puede distinguir un 404 de un 503 sin analizar el texto del mensaje.
- En la portada uso `<Suspense>` en vez de un `app/loading.tsx`: un `loading.tsx` en la raíz envolvería también `/heroes/[id]` y volvería a convertir su 404 en un 200, como me pasó en el paso 15.
- Reutilizo en `apps/web` las funciones de `packages/dominio` del laboratorio (`esquemaCatalogo`, `filtrarHeroes`, `serializarFiltros`, `etiquetaMision`).

Commit `74f65f3`.

---

## Módulo 5 · Servicios web

**Requisito:** implementar en `apps/web/lib/catalogo.ts` `obtenerHeroes(pagina)` (GET `/heroes?pagina=`) y `obtenerHeroe(id)` (GET `/heroes/{id}`), y en `apps/web/lib/equipos.ts` `crearEquipo(token, datos)` (POST `/equipos` con JSON, `Content-Type` y `Authorization: Bearer`); propagar los errores HTTP con su status y los de red, y conectarlos a las tarjetas, al detalle y al formulario con carga, error y reintento.

**Dónde:**

- `apps/web/lib/http.ts` → tipos `Heroe`, `Pagina<T>`, `EntradaEquipo`, `Equipo`, validadores (`esHeroe`, `esPaginaDeHeroes`, `esEquipo`) y `pedir(ruta, valida, opciones)`: si falla la red lanza `Error("No se pudo conectar con la API")`; si `!respuesta.ok` lanza un `Error` con el mensaje de la API y `status` numérico; si la forma no coincide lanza `Error("Respuesta inválida")`.
- `apps/web/lib/catalogo.ts` → `obtenerHeroes(pagina)` y `obtenerHeroe(id)`.
- `apps/web/lib/equipos.ts` → `crearEquipo(token, datos)`.
- `apps/web/lib/servicios.ts` → reexporta los tres métodos y los tipos.
- `apps/web/components/HeroesPaginados.tsx` → componente cliente que muestra 6 tarjetas por página con `obtenerHeroes`, botones «Página anterior» / «Página siguiente» según `previous` y `next`, estados de carga, error y «Reintentar», y botón «Reclutar».
- `apps/web/components/PanelEquipo.tsx` → formulario «Nombre del equipo» + «Guardar equipo» que llama a `crearEquipo` y muestra el equipo creado o el error con su status.
- `apps/web/app/heroes/[id]/page.tsx` → usa `obtenerHeroe`; un 404 llama a `notFound()`.
- `apps/web/app/formacion/[id]/page.tsx` → usa `HeroesPaginados` y `PanelEquipo`.
- `tests/servicios.test.ts` → 7 pruebas con `fetch` simulado: página completa, detalle por ID, POST con token y cuerpo, error HTTP con status, error de red y respuesta inválida.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (GET paginado conserva count, next, previous y results; GET detalle usa el ID; POST usa token y datos y propaga HTTP y red).
- `npm test` → 25 de 25 en verde (captura `docs/capturas/paso17-25test.jpg`); `lint`, `format:check`, `typecheck` y `build` sin errores en la raíz, y `lint` y `build` en `apps/web`.
- `/formacion/1` muestra la página 1 con 6 de los 18 héroes (captura `docs/capturas/paso17-formacion1.jpg`) y «Página siguiente» carga la página 2 (captura `docs/capturas/paso17-siguientePaginaHeroes.jpg`).
- `/heroes/1` muestra el expediente de Voltaria recibido de la API (captura `docs/capturas/paso17-detalleHeroe!.jpg`); `/heroes/73` responde 404.
- «Guardar equipo» sin sesión muestra el error 401 de la API (captura `docs/capturas/paso17-guardarEquipo.jpg`).

**Decisión propia:**

- Separé la petición común (`pedir`) de los métodos: el manejo de red, HTTP y forma de la respuesta se escribe una vez y los servicios del paso 18 la reutilizarán.
- Valido la forma de cada respuesta antes de devolverla: si la API cambia, falla en un punto claro («Respuesta inválida») en lugar de romper la interfaz más adelante.
- La paginación se hace en el navegador porque cambiar de página es una interacción; el catálogo sigue usando `cargarCatalogoServidor` del paso 16.
- El token no se guarda en el repositorio: hasta el paso 19 el POST responde 401, y para probar el 201 se usa un token de Postman solo durante la prueba.

**Pendiente:** volver a consultar la lista tras crear el equipo necesita `listarEquipos` (paso 18).

Commit `fae1c3c`.

---

## Módulo 5 · REST API

**Requisito:** implementar los doce métodos REST de equipos y asignaciones (listar → GET colección, obtener → GET `/{id}`, crear → POST, reemplazar → PUT, actualizar → PATCH, eliminar → DELETE con 204), con Authorization en todas las rutas privadas y JSON con Content-Type en POST, PUT y PATCH; conectarlos a listas, formularios y botones y volver a consultar después de cada escritura.

**Dónde:**

- `apps/web/lib/equipos.ts` → conserva `crearEquipo` y añade `listarEquipos`, `obtenerEquipo`, `reemplazarEquipo`, `actualizarEquipo` y `eliminarEquipo`.
- `apps/web/lib/asignaciones.ts` → `listarAsignaciones`, `obtenerAsignacion`, `crearAsignacion`, `reemplazarAsignacion`, `actualizarAsignacion` y `eliminarAsignacion`.
- `apps/web/lib/operaciones.ts` → reexporta los doce métodos juntos, como los comprueba el taller.
- `apps/web/lib/http.ts` → tipos `EntradaAsignacion` y `Asignacion`, `esAsignacion`, `listaDe` (las listas privadas son arrays), `esVacio`, `conToken(token, metodo, cuerpo)` y, en `pedir`, el 204 devuelve `undefined` sin llamar a `response.json()`.
- `apps/web/components/GestionEquipos.tsx` → componente cliente de `/equipos`: formulario «Crear equipo»; por equipo, «Ver», «Cambiar nombre» (PATCH), «Reemplazar» (PUT), «Eliminar» y «Asignar a misión»; por asignación, «Ver», «Cambiar misión» (PATCH), «Reemplazar» (PUT) y «Eliminar». Tras cada escritura vuelve a consultar las dos listas; muestra los errores con su status y «Reintentar» si falla la carga.
- `apps/web/app/equipos/page.tsx` → componente de servidor que carga las misiones del catálogo y renderiza `GestionEquipos`.
- `tests/operaciones.test.ts` → 20 pruebas: URL, verbo, token y cuerpo de los doce métodos; errores 400, 401, 403, 404 y 409 con status; fallo de red; lista que no es array; y 204 sin leer JSON.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (doce métodos con URL, verbo, token y cuerpo; datos devueltos sin constantes; 204 sin leer JSON y errores 400, 401, 403, 404, 409 y red).
- `npm test` → 45 de 45 en verde (captura `docs/capturas/paso18-45test.jpg`); `lint`, `format:check` y `typecheck` en la raíz, y `lint` y `build` en `apps/web`, sin errores.
- Recorrido en `/equipos` con un token de prueba obtenido en Postman:
  - crear un equipo (captura `docs/capturas/paso18-crearEquipo.jpg`) y recuperarlo por su ID (captura `docs/capturas/paso18-verEquipo.jpg`);
  - cambiar su nombre con PATCH conservando los integrantes (captura `docs/capturas/paso18-cambiarNombre.jpg`);
  - asignarlo a una misión (captura `docs/capturas/paso18-asigancion.jpg`);
  - intentar eliminar el equipo con la asignación activa → 409 (captura `docs/capturas/paso18-error409.jpg`);
  - eliminar la asignación y después el equipo: las listas vuelven a quedar vacías (captura `docs/capturas/paso18-eliminar.jpg`).
- Sin token, `GET /equipos` y `GET /asignaciones` responden 401 «Inicia sesión».

**Decisión propia:**

- Reutilizo la petición común del paso 17 y añado `conToken` para no repetir cabeceras en doce métodos: un olvido de Authorization o de Content-Type solo podría estar en un sitio.
- El 204 se trata antes de leer el cuerpo: así `eliminarEquipo` y `eliminarAsignacion` terminan con `undefined` en vez de fallar al parsear una respuesta vacía.
- Tras cada escritura vuelvo a consultar la API en lugar de modificar la lista en memoria: lo que se muestra es siempre lo que la API confirmó (por ejemplo, el coste y la potencia recalculados tras un PUT).
- Hasta el paso 19 no hay inicio de sesión, así que `/equipos` acepta un token de Postman que vive solo en el estado del componente; nunca se guarda en el repositorio, ni en localStorage ni en cookies. Cuando exista la sesión se usa `sesion.token`.

**Pendiente:** sustituir el campo de token de prueba por el inicio de sesión (paso 19) y validar cada equipo con `interpretarEquipo` (paso 21).

Commit `ff01cbe`.

---

## Módulo 5 · Autenticación y autorización

**Requisito:** implementar `registrarUsuario` (POST `/auth/registro`), `iniciarSesion` (POST `/auth/login`), `obtenerUsuarioActual` (GET `/auth/me` con Bearer) y `cerrarSesion` (POST `/auth/logout`, 204 sin leer JSON); conectarlos a los formularios, al Context y al botón Salir, con el token solo en memoria; un 401 limpia la sesión y un fallo de red al salir permite reintentar. Comprobar también un 403 por rol y un 404 con un equipo de otra cuenta.

**Dónde:**

- `apps/web/lib/autenticacion.ts` → tipos `Credenciales`, `Usuario` y `Sesion`, validadores `esUsuario` y `esSesion`, y los cuatro métodos sobre la petición común `pedir` (error HTTP con `status`, red sin `status`, «Respuesta inválida»). Solo se envían usuario y clave: el ID y el rol los asigna el servidor.
- `apps/web/context/sesion.tsx` → `SesionProveedor` guarda la sesión en `useState` (nada de localStorage ni cookies). Al guardar una sesión la confirma con `obtenerUsuarioActual` y usa el rol devuelto; un 401 llama a `limpiarSesion`. Una ref con el token vigente descarta las respuestas que llegan después de cerrar sesión.
- `apps/web/components/FormularioAcceso.tsx` (en `/ingresar`) → modos «Ya tengo cuenta» y «Crear cuenta nueva»; «Ingresando…» con el botón desactivado mientras espera; errores 400, 401 y 409 con su status y error de red con aviso de reintento; con `?siguiente=` vuelve a la ruta interna que pidió el login.
- `apps/web/components/Cabecera.tsx` → muestra alias y rol; «Salir» llama a `cerrarSesion`: con 204 o 401 limpia la sesión y lleva a `/ingresar`; con fallo de red conserva la sesión, muestra el error y ofrece «Reintentar salida».
- `apps/web/components/GestionEquipos.tsx` → usa `sesion.token`; sin sesión enlaza a Ingresar; un 401 limpia la sesión; el panel privado se monta con `key={token}` para no mostrar datos de la cuenta anterior; «Buscar equipo por ID» para probar el 404.
- `apps/web/lib/misiones.ts` + `apps/web/components/FormularioMision.tsx` (en `/coordinacion`) → `crearMision` (POST `/misiones`); un operador recibe 403 y se muestra «Acceso denegado».
- `tests/autenticacion.test.ts` → 10 pruebas: credenciales como JSON en registro y login, 409, 401, red, respuesta inválida, Bearer en `me`, 401 de `me`, logout 204 sin leer JSON y fallo de red en logout.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (registro y login envían las credenciales recibidas; `me` y `logout` envían Bearer; 204 sin JSON y rechazo HTTP y de red).
- `npm test` → 55 de 55 en verde; `lint`, `format:check` y `typecheck` en la raíz, y `lint` y `build` en `apps/web`, sin errores.
- Inicio de sesión: la cabecera muestra el alias y el rol operador confirmado por `/auth/me` (captura `docs/capturas/paso19-login.jpg`).
- Clave incorrecta → 401 sin establecer sesión (captura `docs/capturas/paso19-error401.jpg`); alias repetido al registrarse → 409 (captura `docs/capturas/paso19-error409.jpg`).
- Operador que publica una misión en `/coordinacion` → 403 «Acceso denegado» (captura `docs/capturas/paso19-error403.jpg`).
- Equipo de otra cuenta propia buscado por ID → 404 (captura `docs/capturas/paso19-error404.jpg`).
- «Salir» vuelve a `/ingresar` y `/equipos` vuelve a pedir sesión (captura `docs/capturas/paso19-salir.jpg`).

**Decisión propia:**

- El rol que decide qué se muestra es el que devuelve `/auth/me`, no uno guardado en el frontend; aun así, la autorización real la hace la API (por eso el 403 se prueba entrando por la URL).
- El token vive solo en memoria: al recargar hay que volver a entrar, a cambio de no dejarlo expuesto en localStorage. Para no perderlo al ir a una ruta protegida, el login acepta `?siguiente=` y navega sin recargar.
- Ante un fallo de red al salir no doy la sesión por cerrada: el servidor no llegó a revocar el token, así que se mantiene y se ofrece reintentar.
- `?siguiente=` solo admite rutas internas (empieza por `/` y no por `//`) para que el login no pueda redirigir a otro sitio.

**Pendiente:** validación por campo de los formularios de acceso y de misión (paso 20).

Commit `2e1a8f7`.

---

## Módulo 5 · Formularios complejos

**Requisito:** definir `equipoSchema` con Zod (nombre recortado de 3 a 60 caracteres; integrantes, array de 2 a 4 enteros positivos únicos) e implementar `leerFormulario(form)`, que lee nombre y todos los campos integrantes de `FormData`, convierte los IDs a número y devuelve `equipoSchema.safeParse(datos)`; conectar el esquema con React Hook Form y `zodResolver`, con campos dinámicos, errores junto a cada campo y errores del servidor, enviando solo cuando `success` es true.

**Dónde:**

- `apps/web/lib/formulario.ts` → `equipoSchema`, `leerFormulario` (con `FormData.getAll`), `formularioEquipoSchema` (la misma regla con integrantes como `{ id }`, porque `useFieldArray` trabaja con objetos), `credencialesSchema`, `misionSchema` y `mensajeServidor`.
- `apps/web/components/FormularioEquipo.tsx` → `useForm` con `zodResolver(formularioEquipoSchema)` y `useFieldArray`: «Añadir integrante» y «Quitar» (de 2 a 4), selector de héroe por integrante, error junto a cada campo, error de lista («No repitas integrantes») y error del servidor con `setError("root.servidor")`. Antes de enviar vuelve a comprobar con `equipoSchema.safeParse` y solo envía `data` si `success` es true.
- `apps/web/components/GestionEquipos.tsx` → «Crear equipo» y «Reemplazar» (PUT) usan `FormularioEquipo`; «Cambiar nombre» valida con el mismo esquema del nombre. `apps/web/app/equipos/page.tsx` pasa los héroes del catálogo para los selectores.
- `apps/web/components/FormularioAcceso.tsx` y `apps/web/components/FormularioMision.tsx` → React Hook Form + Zod con errores por campo (alias y clave; nombre, lugar, presupuesto, objetivo y roles) y error del servidor (401, 409, 403).
- `apps/web/components/PanelEquipo.tsx` → «Guardar equipo» de la formación valida con `equipoSchema` y muestra los errores con `z.flattenError`.
- `tests/formulario.test.ts` → 13 pruebas: recorte y conversión desde `FormData`, ID no numérico, los siete límites del enunciado, mensaje de repetidos, ruta del error en el esquema del formulario, credenciales y misión.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (recorta nombre y convierte IDs de FormData; rechaza límites e IDs repetidos; entrega el resultado discriminado de Zod).
- `npm test` → 68 de 68 en verde; `lint`, `format:check` y `typecheck` en la raíz, y `lint` y `build` en `apps/web`, sin errores.
- En `/equipos`, enviar el formulario vacío muestra el error junto al nombre y junto a cada integrante sin llamar a la API (captura `docs/capturas/paso20-erroresCampos.jpg`).
- Elegir el mismo héroe dos veces muestra «No repitas integrantes» (captura `docs/capturas/paso20-repetidos.jpg`).
- «Añadir integrante» agrega campos hasta 4 y entonces se desactiva; «Quitar» no baja de 2 (captura `docs/capturas/paso20-dinamicos.jpg`).
- Con datos válidos el equipo se crea y aparece en la lista consultada de nuevo a la API (captura `docs/capturas/paso20-equipoCreado.jpg`).
- Los errores del servidor (por ejemplo el 403 al publicar una misión como operador) se muestran dentro del formulario.

**Decisión propia:**

- Un solo archivo de esquemas para formulario y servidor: las reglas (3 a 60, 2 a 4, sin repetir) se escriben una vez y valen igual en `/equipos`, en la formación y en las pruebas.
- `useFieldArray` necesita objetos, así que el formulario usa `{ id }` y al enviar se convierte a `number[]`, el formato de la API; la conversión se vuelve a validar con `equipoSchema` antes de enviar.
- Uso `noValidate` en los formularios para que los mensajes sean los de Zod, en español y junto al campo, en lugar de las burbujas del navegador.
- Los errores del servidor van en `errors.root.servidor`: no se confunden con los de un campo y desaparecen al volver a enviar.

**Pendiente:** validar en tiempo de ejecución las respuestas de equipo con `interpretarEquipo` (paso 21).

Commit `5c1780d`.

---

## Módulo 5 · APIs type-safe

**Requisito:** implementar `esEquipo(valor)`, que valida en tiempo de ejecución `id` y `usuarioId` enteros positivos, `nombre` string, `integrantes` array de enteros positivos, `coste` y `potencia` números finitos no negativos y `roles` array de strings, e `interpretarEquipo(valor)`, que devuelve `{ok:true, equipo}` o `{ok:false, error:"Respuesta inválida"}` sin convertir datos inválidos con `as`; usarlo sobre el JSON de `crearEquipo` antes de renderizar y distinguir el fallo de formato de un rechazo HTTP o de red.

**Dónde:**

- `apps/web/lib/respuestaEquipo.ts` → tipo `Equipo` completo, `esEquipo` como type guard (`valor is Equipo`) e `interpretarEquipo` con resultado discriminado `ResultadoEquipo`.
- `apps/web/lib/equipos.ts` → `comoEquipo` pasa el JSON de `crearEquipo`, `obtenerEquipo`, `reemplazarEquipo` y `actualizarEquipo` por `interpretarEquipo`; si `ok` es false lanza `ErrorFormato`. `listarEquipos` valida cada elemento con el mismo `esEquipo`.
- `apps/web/lib/http.ts` → clases `ErrorHttp` (con `status`), `ErrorRed` y `ErrorFormato`, y `describirError`, que explica cada fallo de forma distinta; `http.ts` reexporta `Equipo` y `esEquipo` desde `respuestaEquipo.ts`, para que haya una sola definición.
- `PanelEquipo.tsx`, `GestionEquipos.tsx` y los formularios (`mensajeServidor`) muestran el error con `describirError`.
- `tests/respuestaEquipo.test.ts` → 20 pruebas: equipo válido conservado, 14 valores inválidos (null, `{}`, id 0 o como texto, usuarioId texto o decimal, nombre numérico, integrantes texto o negativos, coste NaN o Infinity, potencia negativa, roles numéricos o ausentes), coste y potencia 0 válidos, y `crearEquipo` con `id:"83"` → `ErrorFormato`, 401 → `ErrorHttp` y red → `ErrorRed`.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (valida todos los campos y números finitos; rechaza null, campos ausentes y tipos alterados; el resultado discriminado conserva el equipo).
- `npm test` → 88 de 88 en verde; `npm run typecheck` sin errores; `lint` y `format:check` en la raíz, y `lint` y `build` en `apps/web`, sin errores.
- En `/formacion/1`, con sesión, «Guardar equipo» muestra el equipo creado después de validarlo con `interpretarEquipo` (captura `docs/capturas/paso21-equipoValidado.jpg`).
- Sin conexión, crear un equipo muestra «No se pudo conectar con la API. Revisa tu conexión y reintenta», distinto de un error HTTP con status o de un formato inesperado (captura `docs/capturas/paso21-errorRed.jpg`).
- El fallo de formato no se puede provocar con la API real; se comprueba con `fetch` simulado en las pruebas.

**Decisión propia:**

- Uso un type guard propio en lugar de Zod para la respuesta: la regla es corta, no añade dependencias al servicio y TypeScript estrecha el tipo en `interpretarEquipo` sin `as`.
- La validación se hace en la capa de servicios y no en cada componente: así ningún componente puede renderizar un equipo sin validar, aunque se olvide de llamar a `interpretarEquipo`.
- Tres clases de error en lugar de mirar solo si existe `status`: un fallo de red y uno de formato no tienen status y la interfaz debe explicarlos distinto (uno se arregla reintentando, el otro no).
- `Equipo` se define una sola vez, en `respuestaEquipo.ts`, y el resto del código lo importa desde ahí.

**Pendiente:** asignar el equipo a la misión por GraphQL (paso 22).

Commit `39572af`.

---

## Módulo 5 · GraphQL

**Requisito:** implementar `consultarMision(id)` y `asignarEquipo(token, input)`, que envían `POST /graphql` con `{query, variables}`. La consulta pide `mision(id: $id)` con `nombre`, `lugar { nombre }` y `heroes { id nombre rol }` y devuelve `data.mision`; la mutación `asignarEquipo(input: $input)` pide `id`, `equipoId` y `misionId`, incluye Bearer token y devuelve `data.asignarEquipo`. Si hay `errors`, aunque sea HTTP 200, se rechaza con su mensaje; también se rechazan el HTTP fallido y el fallo de red. Mostrar el detalle de la misión y conectar la mutación al botón Asignar.

**Dónde:**

- `apps/web/lib/consultas.ts` → `CONSULTA_MISION` (variable `$id: Int!`) y `MUTACION_ASIGNAR` (variable `$input: AsignarInput!`); `graphql(query, variables, token?)` envía la petición, rechaza con `ErrorGraphql` si llega `errors` (conservando `extensions.status`, por ejemplo 404 en una misión inexistente), con `ErrorHttp` si falla el HTTP, con `ErrorRed` sin conexión y con `ErrorFormato` si `data` no tiene la forma esperada; `consultarMision` y `asignarEquipo` validan y devuelven `data.mision` y `data.asignarEquipo`.
- `apps/web/lib/http.ts` → clase `ErrorGraphql`; `describirError` la muestra como «status · GraphQL: mensaje».
- `apps/web/components/BriefingMision.tsx` (en `/formacion/[id]`) → componente cliente que muestra nombre, lugar y héroes adecuados de la misión, con carga, error y «Reintentar».
- `apps/web/components/AsignarMision.tsx` (dentro de `PanelEquipo`) → tras «Guardar equipo», «Asignar a esta misión» ejecuta la mutación y vuelve a consultar `listarAsignaciones` para mostrar la lista con la nueva asignación marcada; si falla muestra el error y «Reintentar asignación».
- `tests/consultas.test.ts` → 11 pruebas: consulta con `$id` y los campos pedidos, sin Authorization; mutación con `input` y Bearer; `errors` con HTTP 200, HTTP 503 y fallo de red en las dos operaciones; status de `extensions`; forma inválida.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (la consulta se ejecuta contra un esquema de prueba; variables y autorización de la mutación; HTTP 200 con `errors` no se trata como éxito).
- `npm test` → 99 de 99 en verde; `lint`, `format:check` y `typecheck` en la raíz, y `lint` y `build` en `apps/web`, sin errores.
- `/formacion/2` muestra «Rescate en las alturas», el lugar «Bosque Vertical» y los héroes adecuados consultados por GraphQL (captura `docs/capturas/paso22-briefing.jpg`).
- Con sesión, guardar un equipo y pulsar «Asignar a esta misión» crea la asignación y muestra la lista actualizada con la nueva marcada (captura `docs/capturas/paso22-asignado.jpg`).
- Contra la API real: una misión inexistente responde HTTP 200 con `errors` («Misión inexistente», `extensions.status` 404) y la mutación sin token responde HTTP 200 con `errors` («Inicia sesión», 401); las dos se muestran como error, no como éxito.

**Decisión propia:**

- La consulta pide solo los campos que se muestran: GraphQL devuelve exactamente eso, sin descargar presupuesto ni estadísticas que la pantalla no usa.
- Uso variables (`$id`, `$input`) en vez de concatenar valores en el texto de la consulta: el servidor valida sus tipos y no hay riesgo de inyectar texto en la consulta.
- `errors` se revisa antes que `response.ok`: GraphQL suele responder 200 aunque falle, así que mirar solo el código HTTP daría por buenas respuestas fallidas.
- Conservo `extensions.status` para que un 401 de GraphQL lleve al login igual que un 401 de REST.
- Después de asignar vuelvo a consultar la lista por REST: lo que se muestra es lo que la API confirmó.

**Pendiente:** mostrar el briefing en un diálogo accesible (paso 12).

Commit `059936a`.

---

## Módulo 4 · Reactividad y signals

**Requisito:** implementar `crearPresupuesto(limite)` con `@preact/signals-core`, que devuelve `{costes, disponible, añadir, retirar}`: `costes` es `signal<number[]>([])`, `disponible` es un `computed` (límite menos la suma), `añadir` y `retirar` no mutan los arrays y cada llamada crea un presupuesto independiente. En un laboratorio con `@preact/signals-react`, mostrar `disponible.value` con controles de reclutar y retirar, sin sincronizar estado con `useEffect`, y compararlo con el Context del proyecto.

**Dónde:**

- `labs/signals/` → laboratorio creado con `npm create vite@latest labs/signals -- --template react-ts`, con `@preact/signals-core` y `@preact/signals-react` instalados.
- `labs/signals/src/presupuesto.ts` → `crearPresupuesto(limite)`: `costes = signal<number[]>([])`, `disponible = computed(() => limite - suma)`, `añadir(coste)` asigna `[...costes.value, coste]` y `retirar(indice)` asigna `costes.value.filter(...)`.
- `labs/signals/src/App.tsx` → `useSignals()` y un presupuesto por montaje (`useState(() => crearPresupuesto(100))`); muestra «Disponible: X de 100», seis héroes reales con «Reclutar», la lista de costes con «Retirar» y el saldo en rojo si se supera el límite; incluye una sección que compara signals con el Context del proyecto.
- `tests/presupuesto.test.ts` → 5 pruebas: saldo tras añadir y retirar, notificación a suscriptores (y que deja de notificar al cancelar), arrays sin mutar, presupuestos independientes e índice inexistente.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (saldo derivado tras añadir y retirar; notificación de cambios y arrays sin mutar; dos presupuestos independientes).
- `npm test` → 104 de 104 en verde; `lint`, `format:check` y `typecheck` en la raíz; en `labs/signals`, `npm run build` y `npm run lint` (oxlint) sin errores.
- Al abrir el laboratorio se ve «Disponible: 100 de 100» (captura `docs/capturas/paso23-inicial.jpg`).
- Reclutar a Órbita (25) y Raíz (30) deja «Disponible: 45» (captura `docs/capturas/paso23-reclutar.jpg`); retirar el primero deja «Disponible: 70» (captura `docs/capturas/paso23-retirar.jpg`).
- Al pasar de 100 el saldo queda en negativo y se marca en rojo (captura `docs/capturas/paso23-excedido.jpg`).

**Decisión propia:**

- `disponible` es un `computed` y no otro estado: no puede quedar desincronizado con `costes` y no necesita `useEffect`. Se recalcula solo cuando cambia `costes`.
- Asigno un array nuevo en lugar de usar `push` o `splice`: la signal compara por referencia y, si mutara el mismo array, no avisaría a nadie (y los valores leídos antes cambiarían a escondidas).
- Creo el presupuesto con `useState(() => crearPresupuesto(100))` para que cada montaje tenga el suyo y no se cree uno nuevo en cada render.
- Comparación con el proyecto: el Context con `useReducer` de `apps/web` vuelve a pintar a todos sus consumidores en cada cambio; con signals solo se actualiza lo que lee la signal, y la lógica se prueba sin React. En `apps/web` mantengo Context porque el equipo lo comparten varias pantallas y ya está probado; este laboratorio queda como comparación.

**Pendiente:** nada en este paso.

Commit `8e34d41`.

---

## Módulo 6 · WebAssembly

**Requisito:** escribir un módulo WAT que exporte `media` con tres parámetros `f64` y devuelva `(fuerza + inteligencia + velocidad) / 3` como `f64`, sin redondear; compilarlo a `labs/vite/public/potencia.wasm` con `wat2wasm`, cargarlo con `WebAssembly.instantiateStreaming` y usarlo al calcular la potencia, con fallback en JavaScript, redondeando después de sumar las medias y comprobando la carga fallida.

**Dónde:**

- `wasm/potencia.wat` → `(func $media (export "media") (param f64 f64 f64) (result f64))` con `local.get`, `f64.add`, `f64.const 3` y `f64.div`.
- `labs/vite/public/potencia.wasm` → binario de 57 bytes compilado con `npx wat2wasm wasm/potencia.wat -o labs/vite/public/potencia.wasm` (`wabt` como dependencia de desarrollo; script `npm run wasm`).
- `labs/vite/src/potenciaWasm.ts` → `cargarMotorPotencia(url)`: `fetch` + `WebAssembly.instantiateStreaming`; si la respuesta no es correcta, el binario no compila, falta el export `media` o no hay red, devuelve `{ origen: "js", media: mediaJs, motivo }`. `calcularPotencia(equipo, media)` suma las medias y redondea una sola vez al final.
- `labs/vite/src/useMotorPotencia.ts` → carga el motor al montar; mientras tanto calcula con JavaScript. Con `?wasm=roto` pide `/no-existe.wasm` para probar el fallback.
- `labs/vite/src/App.tsx` → la potencia del equipo usa `calcularPotencia(equipo, motor.media)` y muestra qué motor se usó.
- `tests/potencia.test.ts` → 12 pruebas: los cuatro casos de la guía contra el `.wasm` real, igualdad con `mediaJs`, redondeo al final (60,67 + 60,67 → 121, no 122), igualdad con `resumirEquipo`, equipo vacío, carga con `instantiateStreaming` y fallback con 404, binario inválido y sin red.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (el WAT compila y exporta `media`; media de enteros, cero y decimales; no redondea prematuramente).
- `npm test` → 116 de 116 en verde; `lint`, `format:check`, `typecheck` y `build` sin errores.
- En el laboratorio, con héroes reclutados, la potencia se calcula con «WebAssembly (potencia.wasm)» (captura `docs/capturas/paso24-wasm.jpg`).
- Con `?wasm=roto` la potencia es la misma y se indica «JavaScript (fallback: …)» (captura `docs/capturas/paso24-fallback.jpg`).
- En la pestaña Network, `potencia.wasm` se descarga con tipo `application/wasm`, necesario para `instantiateStreaming` (captura `docs/capturas/paso24-network.jpg`).

**Decisión propia:**

- El redondeo queda fuera del WAT: `media` devuelve el valor exacto y `calcularPotencia` redondea una sola vez tras sumar, igual que `resumirEquipo`; redondear cada media sumaría errores (122 en vez de 121 en el ejemplo).
- `instantiateStreaming` compila mientras descarga, pero exige `Content-Type: application/wasm`; si el servidor devuelve otra cosa (por ejemplo, el HTML de la app para una ruta inexistente), falla y entra el fallback en lugar de romper la pantalla.
- Mientras el `.wasm` carga se calcula con JavaScript: la potencia nunca aparece vacía y, como las dos implementaciones dan el mismo número, no hay saltos al terminar la carga.
- Para un cálculo tan pequeño WebAssembly no es más rápido que JavaScript; el laboratorio sirve para practicar compilación, carga y fallback, no como optimización.

**Pendiente:** nada en este paso.

Commit `8e0149d`.

---

## Módulo 6 · Performance web

**Requisito:** implementar `crearCacheCatalogo(cargar)`, cuyo `obtener()` reutiliza el resultado exitoso y la petición pendiente, `invalidar()` fuerza una nueva carga, un fallo no queda almacenado y una petición pendiente invalidada no reemplaza la caché nueva; usar la caché para el catálogo público con un botón «Actualizar» que invalide, y registrar peticiones y tiempos antes y después.

**Dónde:**

- `apps/web/lib/cacheCatalogo.ts` → `crearCacheCatalogo<T>(cargar)`: guarda la promesa vigente (`actual`); dos lecturas simultáneas reciben la misma; en el `catch` solo borra la caché si la petición fallida sigue siendo la vigente (`actual === peticion`); `invalidar()` pone `actual = null`. `new Promise((r) => r(cargar()))` convierte también un error síncrono en rechazo.
- `apps/web/lib/catalogoPublico.ts` → `catalogoPublico`: caché del catálogo en el servidor, compartida por `/`, `/catalogo` y `/equipos`; cada petición real se registra en la terminal (`[catálogo] petición #N a la API en X ms`) y guarda número, hora y duración.
- `apps/web/app/catalogo/page.tsx` + `apps/web/app/catalogo/acciones.ts` → muestra «Datos de la petición #N · cargados a las … · tardó X ms» y el botón «Actualizar», una acción de servidor que llama a `catalogoPublico.invalidar()` y `revalidatePath`.
- `apps/web/components/HeroesPaginados.tsx` → una caché por página en el navegador (`Map<número, caché>`): volver a una página ya vista no repite `GET /heroes?pagina=N`; botón «Actualizar» que invalida la página actual.
- `tests/cacheCatalogo.test.ts` → 7 pruebas: deduplicación, reutilización, invalidación, fallo que permite reintentar, error síncrono, pendiente antigua que no pisa la nueva y fallo tardío de una petición invalidada que no borra la caché nueva.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (dos lecturas simultáneas hacen una carga; la invalidación fuerza recarga; un error permite reintentar y la pendiente antigua no pisa la nueva).
- `npm test` → 123 de 123 en verde; `lint`, `format:check` y `typecheck` en la raíz, y `lint` y `build` en `apps/web`, sin errores.
- Antes y después, con `npm run build` + `npm start`: antes cada visita a `/`, `/catalogo` o `/equipos` hacía su propia petición `no-store` al catálogo; ahora la terminal registra una sola (`petición #1 … en 8005 ms`, con la API fría) y las visitas siguientes respondieron en 15–76 ms sin nueva petición.
- Al recargar `/catalogo` se mantiene «petición #1» con la misma hora (captura `docs/capturas/paso25-cacheCatalogo.jpg`); «Actualizar» pasa a «petición #2» con hora nueva (captura `docs/capturas/paso25-actualizar.jpg`).
- En `/formacion/1`, al ir a la página 2 y volver a la 1, Network no muestra una nueva petición de la página 1 (captura `docs/capturas/paso25-network.jpg`).
- No medí Lighthouse: la guía aclara que aquí se comprueba la deduplicación, no una mejora de Core Web Vitals.

**Decisión propia:**

- Guardo la promesa y no el valor: así se deduplican también las lecturas que llegan mientras la primera petición sigue en curso.
- La comparación `actual === peticion` evita dos carreras: que una respuesta vieja sustituya a la nueva y que el fallo tardío de una petición invalidada borre una caché buena.
- Solo cacheo datos públicos. Los equipos y asignaciones dependen del token y no pasan por esta caché, porque la del servidor es una sola para todas las sesiones.
- La caché del servidor no caduca sola: el catálogo cambia poco y «Actualizar» permite refrescarlo. Con varias instancias del servidor cada una tendría su propia caché; para producción convendría un tiempo de caducidad o la caché de Next.js.

**Pendiente:** sustituir las listas por `TarjetaHeroe` (paso 36).

Commit `678059e`.

---

## Módulo 6 · Desarrollo asistido por IA

**Requisito:** implementar `normalizarIds(valor)`: si no es array devuelve `[]`, conserva solo enteros positivos, elimina duplicados conservando el orden y no modifica la entrada; analizar la propuesta de IA `valor.map(Number).filter(Boolean)`, identificar qué requisitos incumple y corregirla; usar la función para validar una selección importada y registrar en `docs/ia.md` el fragmento, los fallos, la corrección, las pruebas y los demás usos de IA.

**Dónde:**

- `packages/dominio/normalizarIds.ts` → `normalizarIds(valor)`: `Array.isArray` primero; `typeof === "number"` + `Number.isInteger` + `> 0` sin convertir nada; `Set` para deduplicar conservando la primera aparición; devuelve un array nuevo.
- `packages/dominio/normalizarIds.ts` → `importarSeleccion(texto)`: un JSON roto o algo que no sea array es un error visible; si es válido devuelve los IDs y cuántos se descartaron.
- `apps/web/components/ImportarSeleccion.tsx` (dentro de `PanelEquipo`, en `/formacion/[id]`) → campo «Importar selección (JSON)»: sustituye el equipo por los IDs válidos (máximo 4) e informa de los descartados.
- `docs/ia.md` → fragmento propuesto, tabla de fallos, corrección, decisiones, pruebas y otros usos de IA en el proyecto.
- `tests/normalizarIds.test.ts` → 10 pruebas, incluida una que demuestra que la propuesta de IA devuelve `[2, 2, -3, 1.5, 1, 2, 9]` y lanza con `null`.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (no convierte strings ni booleanos; descarta cero, negativos, decimales y `NaN`; elimina duplicados sin mutar) (captura `docs/capturas/paso26-editor.jpg`).
- `npm test` → 133 de 133 en verde; `lint`, `format:check` y `typecheck` en la raíz, y `lint` y `build` en `apps/web`, sin errores.
- En `/formacion/1`, importar `[2,"2",0,-3,1.5,true,2,9]` deja el equipo con los héroes 2 y 9 y muestra «Importados 2 héroes · 6 descartados…» (captura `docs/capturas/paso26-importar.jpg`).
- Importar `[1, 2` muestra «El texto no es JSON válido» y no cambia el equipo (captura `docs/capturas/paso26-error.jpg`).

**Decisión propia:**

- No convierto `"2"` a `2`: aceptar texto como ID ocultaría datos mal formados y cambiaría el contrato.
- La función limpia la importación, pero no oculta errores: el JSON roto se muestra como error, se cuentan los descartados y el equipo se sigue validando con `equipoSchema` al guardar; un ID inexistente lo rechaza la API.
- La IA se usa como borrador: cada propuesta se acepta solo con una prueba que la respalde (registrado en `docs/ia.md`).

**Pendiente:** ninguno en este paso.

Commit `67cc572`.

---

## Módulo 6 · CI/CD y DevOps

**Requisito:** workflow de GitHub Actions con eventos `push` y `pull_request` y un job `verificar` en `ubuntu-latest` que descarga el repositorio, instala Node (22 o superior) con `setup-node` y ejecuta en steps separados y en orden `npm ci`, `npm run lint`, `npm run typecheck`, `npm test -- --run` y `npm run build`, sin permitir continuar cuando uno falla; ejecutarlo en GitHub incluyendo `apps/web` y `labs/signals`, conservar una ejecución roja y una verde, y hacer que la integración dependa de los checks.

**Dónde:**

- `.github/workflows/ci.yml` → workflow «Calidad»: `permissions: contents: read` y `concurrency` (un push nuevo cancela la ejecución anterior de la misma rama).
- Job `verificar` (raíz): `actions/checkout@v5`, `actions/setup-node@v5` con Node 24 y caché de npm; los cinco comandos en steps separados, sin `if` ni `continue-on-error`. Entre `npm ci` y `lint` instala `labs/signals` (`npm ci --prefix labs/signals`), porque `tests/presupuesto.test.ts` importa `@preact/signals-core`.
- Job `web` (`apps/web`): instala las dependencias de producción de la raíz (`npm ci --omit=dev`), luego `npm ci`, `npm run lint` y `npm run build` (`next build`).
- Job `signals` (`labs/signals`): `npm ci`, `npm run lint` (oxlint) y `npm run build` (`tsc -b && vite build`).

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (eventos y job requeridos; checkout y Node antes de instalar; cinco comandos en orden sin ignorar errores). Verificado también en local con el parser `yaml` y la misma prueba.
- Ejecución roja intencional (commit `61e82b9`, una expectativa cambiada en `tests/normalizarIds.test.ts`): `verificar` falla en `npm test -- --run` y `npm run build` no llega a ejecutarse — https://github.com/KeyCrazy/Nexo/actions/runs/48493423283 (captura `docs/capturas/paso27-rojo.jpg`).
- Ejecución verde (commit `44e05ef`): los 3 jobs en verde — https://github.com/KeyCrazy/Nexo/actions/runs/48494821576 (captura `docs/capturas/paso27-verde.jpg`).
- La CI encontró un fallo real que en local no se veía: `next build` fallaba en el job `web` porque `packages/dominio/esquemas.ts` y `tipos.ts` importan `zod`, que desde esa carpeta solo se resuelve en el `node_modules` de la raíz. En local funcionaba porque la raíz ya estaba instalada; se corrigió instalando las dependencias de la raíz en ese job.

**Decisión propia:**

- Tres jobs en paralelo en vez de uno: cada proyecto tiene su propio `package-lock.json`, y así un fallo en `apps/web` se ve aislado de la raíz.
- Versiones explícitas de las acciones (`@v5`) y Node 24, la misma versión que uso en local; v5 evita el aviso de acciones que corren sobre Node 20.
- Permisos de solo lectura: la CI no necesita escribir en el repositorio.
- El fallo intencional se deshizo con `git revert` en lugar de reescribir el historial, para que la ejecución roja siga enlazada a su commit.

**Pendiente:** marcar `verificar`, `web` y `signals` como checks obligatorios en la protección de `main`, y conectar el despliegue a esos checks (paso 28).

Commits `ca6c063`, `61e82b9`, `0bd8392` y `44e05ef`.

---

## Módulo 6 · Despliegue en producción

**Requisito:** implementar `comprobarPublicacion(frontend, api)`, que consulta `GET {frontend}/catalogo` y `GET {api}/salud`, devuelve el status de cada una (`null` si falla por red, sin dejar de comprobar la otra), `lista: true` solo con 200 y 200, y normaliza las barras finales; publicar `apps/web` en Vercel con `NEXT_PUBLIC_NEXO_API`, ejecutar el script contra las URLs reales, comprobar rutas directas, login y CRUD, y guardar URL HTTPS, commit y ensayo de rollback en `docs/despliegue.md`.

**Dónde:**

- `scripts/comprobarPublicacion.ts` → `comprobarPublicacion`: quita las barras finales, hace las dos peticiones a la vez con `Promise.all` y cada una captura su propio fallo de red (`estado()` devuelve `null`), así una no impide la otra.
- `scripts/verificar.ts` + `npm run verificar -- <url>` → ejecuta la prueba con Node (sin depender del CORS del navegador), imprime el resultado y sale con código 0 o 1.
- `tests/comprobarPublicacion.test.ts` → 8 pruebas con `fetch` simulado: URLs sin barras dobles, 200/200, 404/200, 200/503, 301/200 y fallo de red en cada lado.
- `docs/despliegue.md` → URL, commit, configuración de Vercel, resultados de la prueba de humo, comprobación manual y ensayo de rollback.
- `tsconfig.json` → `scripts` entra en el `typecheck`.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (ambas URLs sin duplicar barras; 200/200 da `lista: true`; 404 o red da `lista: false` y conserva la otra respuesta).
- `npm test` → 141 de 141 en verde; `lint`, `format:check` y `typecheck` sin errores.
- Producción: https://nexo-ten-indol.vercel.app (HTTPS con HSTS), desplegado desde `main` (captura `docs/capturas/paso28-vercel.jpg`).
- `npm run verificar -- https://nexo-ten-indol.vercel.app/` → `{"lista":true,"frontend":200,"api":200}` (captura `docs/capturas/paso28-verificar.jpg`); con un dominio inexistente → `{"lista":false,"frontend":null,"api":200}` y código de salida 1.
- Rutas directas: `/formacion/1` abierta directamente en producción (captura `docs/capturas/paso28-rutaDirecta.jpg`); con `curl`, `/`, `/heroes/3`, `/formacion/1`, `/equipos`, `/ingresar` y `/coordinacion` responden 200.
- Rollback ensayado de `c5acbf8` (PR #29) a `7ca5152` (PR #28) con la prueba de humo en verde después (captura `docs/capturas/paso28-rollback.jpg`).

**Decisión propia:**

- `Promise.all` con un `try/catch` dentro de cada petición, en vez de `Promise.allSettled`: el resultado ya es el status o `null`, que es justo lo que devuelve la función.
- La prueba de humo usa `/catalogo` porque es una página que depende de la API en el servidor: si la variable de entorno estuviera mal, fallaría.
- La URL de la API no es secreta y va como variable de entorno; en Vercel no se configura ningún token ni clave.
- El Install Command instala la raíz antes que `apps/web`, por el mismo problema de `zod` que detectó la CI en el paso 27.

**Pendiente:** completar en `docs/despliegue.md` el login y CRUD en producción y el tiempo del rollback; la prueba de recorrido de Playwright contra la URL publicada.

Commits `89d1d44`, `addc55e` (segundo despliegue para el rollback) y los merges `7ca5152` y `c5acbf8`.

---

## Módulo 6 · Profesionalización frontend

**Requisito:** implementar `revisarEntrega(evidencias)`, que verifica los pasos 1–29: cada uno está completo si tiene exactamente una evidencia con ruta, símbolo y prueba no vacíos al recortar espacios; devuelve los faltantes ordenados y `lista: true` solo si no falta ninguno, ignorando números fuera de 1–29 y marcando los duplicados como pendientes; crear el índice de las 29 evidencias reales, usar la función para detectar huecos, pedir que otra persona ejecute el README desde cero, registrar feedback y una mejora y ensayar una defensa de cinco minutos.

**Dónde:**

- `packages/dominio/revisarEntrega.ts` → `revisarEntrega`: agrupa por paso con un `Map`, recorre 1–29 y marca como faltante el paso que no tiene exactamente una fila o que tiene un campo vacío tras `trim()`.
- `docs/evidencias.md` → «Índice de entrega»: tabla de los 29 pasos con ruta, símbolo y prueba reales.
- `scripts/indiceEvidencias.ts` → `leerIndice` (lee la tabla) y `rutasCitadas` (archivos citados en la columna Prueba).
- `scripts/entrega.ts` + `npm run entrega` → pasa el índice por `revisarEntrega` y además comprueba que existan las 29 rutas y los 31 archivos citados.
- `tests/revisarEntrega.test.ts` → 11 pruebas, incluida una que revisa el índice real, así la CI falla si queda un hueco.
- `README.md` → sección «Ejecutar todo desde cero»; `docs/profesionalizacion.md` → guion de la defensa y registro de la revisión externa.

**Cómo se comprueba:**

- Prueba de la guía: los 3 casos en verde (pasos ausentes y campos vacíos; duplicados y faltantes ordenados; 29 completas dan `lista: true`).
- `npm run entrega` → «Evidencias leídas: 29 · Pasos 1–29 completos · Todas las rutas citadas existen · ✔ Índice de entrega correcto».
- `npm test` → 152 de 152 en verde; `lint`, `format:check` y `typecheck` sin errores.

**Decisión propia:**

- Un paso duplicado queda pendiente en vez de elegir una fila: si hay dos, no se sabe cuál es la buena.
- `revisarEntrega` solo revisa la estructura, como pide la guía; la existencia de los archivos se comprueba aparte en `scripts/entrega.ts`, para que la función siga siendo pura y se pueda pegar en el editor.
- El índice vive dentro de `docs/evidencias.md` y lo revisa un test: así no se desincroniza del código sin que la CI lo note.

**Pendiente:** no realicé la ejecución del README desde cero por otra persona, el feedback externo ni el ensayo cronometrado de la defensa, por falta de tiempo. El guion de la defensa está escrito en `docs/profesionalizacion.md`, y la mejora registrada sale de la CI (paso 27).

Commit: el de este paso (`feat: revisarEntrega…`).

---

## Diseño · Tokens primitivos

**Requisito:** completar `packages/estilos/primitivos.css` con los 18 colores y las 2 familias tipográficas de la referencia NEXO, solo dentro de `:root`; son valores en bruto que ningún componente usa directamente.

**Dónde:**

- `packages/estilos/primitivos.css` → `:root` con 20 variables: `--nexo-tinta-*`, `--nexo-pino-*`, `--nexo-salvia-400`, `--nexo-niebla-*`, `--nexo-lima-*`, `--nexo-musgo-950`, `--nexo-oro-*`, `--nexo-coral-*`, `--nexo-fuente-texto` y `--nexo-fuente-titulo`.
- `tests/estilos.test.ts` → 3 pruebas: el archivo solo tiene `:root` con 20 variables, cada color coincide con la referencia y las tipografías llevan `system-ui, sans-serif` de respaldo.

**Cómo se comprueba:**

- Prueba de la guía en verde (18 colores con el valor de la referencia; tipografías con respaldo; solo la regla `:root`).
- `npx vitest run tests/estilos.test.ts` → 3 de 3; los 20 valores comparados también con la paleta de la guía.
- En la referencia https://frontend-ucaldas-yanethm.fly.dev/ejemplos/nexo/ el botón principal (`.primario`) usa `background: #c9ee85`, el mismo valor que `--nexo-lima-300`. Sin capturas en este paso.

**Decisión propia:**

- Los nombres describen el color (tinta, pino, lima), no el uso: así un cambio de uso (por ejemplo, el acento dorado de formación) se resuelve en los tokens semánticos sin tocar la paleta.
- Las familias llevan comillas porque tienen espacios, y `system-ui` como respaldo para que el texto se vea bien mientras carga la fuente web.

**Pendiente:** tokens semánticos (paso 31), escalas (32), estilos base (33) y conectar los tokens a `apps/web` (35).

Commit `f79901a`.

---

## Diseño · Tokens semánticos

**Requisito:** completar `packages/estilos/semanticos.css` con tokens que nombran el uso (fondo, superficie, borde, texto, acento, foco, peligro, fuentes), cada uno como `var()` hacia su primitivo, sin colores escritos a mano; y un tema `.tema-formacion` que cambia solo acento, hover y foco a dorado.

**Dónde:**

- `packages/estilos/semanticos.css` → `:root` con 18 tokens semánticos (`--color-fondo: var(--nexo-tinta-900)`, `--color-acento: var(--nexo-lima-300)`, `--fuente-texto: var(--nexo-fuente-texto)`…) y `.tema-formacion` con `--color-acento: var(--nexo-oro-300)`, `--color-acento-hover` y `--color-foco: var(--nexo-oro-200)`.
- `apps/web/app/formacion/[id]/page.tsx` → el `<main>` ya lleva la clase `tema-formacion`; el cambio se verá al conectar los tokens en el paso 35.
- `tests/estilos.test.ts` → 3 pruebas nuevas: cada semántico apunta a un primitivo que existe, el tema de formación cambia exactamente 3 variables y no hay colores literales.
- Explicación de por qué separar primitivos y semánticos permite el tema dorado sin duplicar estilos: en «Módulo 4 · Componentes UI modernos».

**Cómo se comprueba:**

- Prueba de la guía en verde (cada token apunta a su primitivo; el tema cambia acento, hover y foco a dorado; sin colores a mano).
- `npx vitest run tests/estilos.test.ts` → 6 de 6; el mapa de los 18 tokens comparado también con la tabla de la guía. Sin capturas en este paso.

**Decisión propia:**

- El tema solo redefine tres variables y hereda el resto de `:root`: cuantas menos variables cambie, menos puede romperse el contraste.
- El test comprueba que cada `var()` apunta a un primitivo que existe, porque un nombre mal escrito en CSS no da error: la propiedad simplemente se queda sin valor.

**Pendiente:** escalas (32), estilos base (33), contraste (34) y conectar los tokens a `apps/web` (35).

Commit: el de este paso.

---

## Diseño · Escalas

**Requisito:** completar `packages/estilos/escalas.css` con las escalas de texto, espacio, radios, sombras, ancho de página y movimiento de NEXO: texto y espacios en rem (px / 16), títulos fluidos con `clamp()`, radios en px y duraciones en ms.

**Dónde:**

- `packages/estilos/escalas.css` → `:root` con 31 variables agrupadas: `--texto-xs` a `--texto-display`, alturas de línea e interletra (en `em`), `--espacio-1` a `--espacio-9`, `--radio-*`, `--sombra-*`, `--ancho-maximo`, `--margen-pagina`, `--duracion-*` y `--curva-nexo`.
- `tests/estilos.test.ts` → 4 pruebas nuevas: solo `:root` con 31 variables; texto y espacios sin `px` y con la conversión correcta (`--espacio-1…9` = 4, 8, 12, 16, 24, 32, 48, 64 y 80 px); títulos con `clamp()`; radios, sombras, ancho y movimiento.

**Cómo se comprueba:**

- Prueba de la guía en verde (texto y espacios en rem; títulos con `clamp()`; radios, sombras, ancho y movimiento).
- `npx vitest run tests/estilos.test.ts` → 10 de 10; los 31 valores comparados también con la tabla de la guía. Sin capturas en este paso.
- La prueba de subir el tamaño de letra del navegador a 20px se hace en el paso 33, cuando los estilos base usen estas variables.

**Decisión propia:**

- rem para texto y espacios: si la persona sube el tamaño de letra del navegador, el texto y los márgenes crecen juntos y la proporción se mantiene. Los radios y las sombras van en px porque no deben crecer con el texto.
- `clamp(mínimo, preferido, máximo)` en los títulos: crecen con el ancho de la ventana (`vw`) sin bajar de un mínimo legible ni pasar de un máximo; el mínimo y el máximo en rem siguen respetando el tamaño de letra.
- La interletra va en `em` para que sea proporcional al tamaño de cada texto.

**Pendiente:** estilos base (33), contraste (34) y conectar los tokens a `apps/web` (35).

Commit: el de este paso.

---

## Diseño · Estilos base

**Requisito:** completar `packages/estilos/base.css` solo con `var()`: `body`, títulos, foco visible, `.kicker`, `.boton-primario` (con `:hover`), `.superficie` y el bloque de movimiento reducido; importar en el laboratorio Vite los cuatro archivos en orden (primitivos, escalas, semánticos y base), borrar los colores y tamaños que `style.css` repetía y usar las clases en la app.

**Dónde:**

- `packages/estilos/base.css` → `body` (fondo, texto, fuente, tamaño y altura de línea), `h1`–`h3` (fuente de título, peso 500, interletra), `h1` con `--texto-display` y `h2` con `--texto-titulo`, `:focus-visible` (`2px solid var(--color-foco)`), `.kicker`, `.boton-primario` con transición `var(--duracion-rapida) var(--curva-nexo)`, `.superficie` y `@media (prefers-reduced-motion: reduce)`.
- `labs/vite/src/main.tsx` → importa `primitivos.css`, `escalas.css`, `semanticos.css` y `base.css` en ese orden, y después `style.css`.
- `labs/vite/src/style.css` → reescrito: solo layout (contenedor, rejilla, tarjeta, panel del equipo) y siempre con tokens; se borraron los colores (`#0c181a`, `#c9ee85`, `#172c2e`…), los tamaños en px y el foco blanco propio.
- `labs/vite/src/App.tsx` → `kicker` en el antetítulo, `superficie` en el panel «Mi equipo» y `boton-primario` en «Vaciar equipo»; `labs/vite/src/TarjetaHeroe.tsx` → la tarjeta es `superficie` y «Reclutar» es `boton-primario`.
- `labs/vite/index.html` → carga DM Sans y Space Grotesk (con `system-ui` de respaldo si no cargan).
- `tests/estilos.test.ts` → 4 pruebas nuevas de `base.css`.

**Cómo se comprueba:**

- Prueba de la guía en verde (body, títulos y foco con tokens; kicker, botón primario y superficie; movimiento reducido y nada escrito a mano).
- `npm test` → 166 de 166; `npm run build` del laboratorio, `lint`, `typecheck` y `format:check` sin errores.
- Comprobación visual con `npm run dev` (sin capturas en este paso): el laboratorio debe tomar el fondo, la tipografía y el botón lima de la referencia https://frontend-ucaldas-yanethm.fly.dev/ejemplos/nexo/; con el tamaño de letra del navegador en 20px, el texto y los espacios crecen juntos (escalas en rem); con «reducir movimiento» activado en el sistema, la tarjeta deja de animarse.

**Decisión propia:**

- El orden de los imports importa: los semánticos usan los primitivos y la base usa los semánticos; `style.css` va al final para que el layout del lab pueda ajustar (por ejemplo, el tamaño del título de la tarjeta con `--texto-lg`).
- La animación de la tarjeta usa `--duracion-media` y `--sombra-elevada`, así que el bloque de movimiento reducido de `base.css` la desactiva sin reglas propias.
- La tarjeta usa `h2` para el nombre del héroe; como la base da a `h2` el tamaño de título de sección, `style.css` lo reduce a `--texto-lg` dentro de `.tarjeta`.

**Pendiente:** contraste (34), conectar los tokens a `apps/web` (35) y `TarjetaHeroe` con CSS Modules (36).

Commit: el de este paso.

---

## Diseño · Contraste de tokens

**Requisito:** implementar `luminancia`, `contraste` y `cumpleAA` con la definición de WCAG 2.2, sin librerías, aceptando solo `#rrggbb`; crear `tests/contraste.test.ts` que compruebe los pares de la paleta y anotar por qué los campos usan `--color-borde-fuerte`.

**Dónde:**

- `packages/estilos/contraste.ts` → `luminancia(hex)`: valida `#rrggbb` (mayúsculas o minúsculas) o lanza `Error`; linealiza cada canal (`c / 12.92` si `c <= 0.04045`, si no `((c + 0.055) / 1.055) ** 2.4`) y suma `0.2126 R + 0.7152 G + 0.0722 B`. `contraste(a, b)`: `(L mayor + 0.05) / (L menor + 0.05)` redondeado a dos decimales, en cualquier orden. `cumpleAA(texto, fondo, grande)`: 4.5 para texto normal, 3 para texto grande.
- `tests/contraste.test.ts` → 18 pruebas: casos de la definición (21, 4.48, 13.82, 12.43), texto normal y grande, 5 hexadecimales inválidos y la paleta NEXO leída de `primitivos.css`, así que si alguien cambia un token y rompe el AA, `npm test` falla.

**Cómo se comprueba:**

- Prueba de la guía en verde (negro sobre blanco da 21 en cualquier orden; pares de la paleta y `#777777` sobre blanco; inválidos rechazados y texto grande).
- Resultados de la paleta (todos AA para texto normal, mínimo 4.5):

| Par                                  | Contraste |
| ------------------------------------ | --------- |
| Texto sobre superficie               | 14.03     |
| Texto suave sobre superficie         | 9.98      |
| Texto tenue sobre superficie         | 7.51      |
| Acento lima sobre fondo              | 13.82     |
| Acento oro (formación) sobre fondo   | 10.68     |
| Texto sobre acento lima              | 12.43     |
| Texto sobre acento oro               | 9.61      |
| Texto de error sobre superficie      | 9.49      |
| Borde (`#304243`) sobre fondo        | 1.71      |
| Borde fuerte (`#6d897a`) sobre fondo | 4.74      |
| Borde fuerte sobre superficie        | 4.21      |

**Por qué los campos usan `--color-borde-fuerte`:** el borde de un campo de formulario es lo único que muestra dónde se escribe, así que es un componente de interfaz y WCAG 1.4.11 le exige al menos 3:1 contra lo que tiene alrededor. `--color-borde` (`#304243`) da 1.71 sobre el fondo: sirve para separar tarjetas de forma decorativa, pero un campo con ese borde casi no se distingue. `--color-borde-fuerte` (`#6d897a`) da 4.74 sobre el fondo y 4.21 sobre la superficie, así que el campo se ve en los dos contextos.

**Decisión propia:**

- La prueba lee los colores de `primitivos.css` en vez de copiarlos: protege la paleta real, no una copia que podría quedarse desactualizada.
- `cumpleAA` compara el valor redondeado, igual que lo informan las herramientas: `#777777` sobre blanco da 4.48 y no cumple para texto normal.

**Pendiente:** conectar los tokens a `apps/web` (35), donde los campos usarán `--color-borde-fuerte`, y `TarjetaHeroe` con CSS Modules (36).

Commit: el de este paso.

---

## Diseño · Tokens en Next.js

**Requisito:** que `apps/web/app/globals.css` importe los cuatro archivos de `packages/estilos` en orden (primitivos, escalas, semánticos y base), que las fuentes usen las variables de `next/font` con respaldo y que no redefina colores; cargar DM Sans y Space Grotesk con `next/font` en `layout.tsx` y comprobar que la app se parece a la referencia.

**Dónde:**

- `apps/web/app/globals.css` → los cuatro `@import "../../../packages/estilos/…"` antes de cualquier regla; `:root` con `--nexo-fuente-texto: var(--fuente-dm-sans), system-ui, sans-serif` y `--nexo-fuente-titulo: var(--fuente-space-grotesk), system-ui, sans-serif`. Reemplaza la hoja de la plantilla de Next (blanco y negro, Arial, reset de márgenes). Añade solo reglas de la app con tokens: campos con `--color-borde-fuerte` (4.74:1, paso 34), campo inválido con `--color-peligro`, `role="alert"` con `--color-texto-peligro`, botones deshabilitados y el pie.
- `apps/web/app/layout.tsx` → `DM_Sans` y `Space_Grotesk` de `next/font/google` con `variable: "--fuente-dm-sans"` y `"--fuente-space-grotesk"`, y sus clases en `<html>`.
- `apps/web/next.config.ts` → ya tenía `turbopack.root` en la raíz del taller, necesario para importar `packages/estilos` desde `apps/web`.
- `tests/estilos.test.ts` → 2 pruebas nuevas: orden de los `@import` antes de cualquier regla, y fuentes con respaldo sin redefinir colores.

**Cómo se comprueba:**

- Prueba de la guía en verde (cuatro archivos en orden; fuentes de `next/font` con respaldo; no redefine colores).
- `npm run build` en `apps/web` sin errores; el CSS generado contiene `--nexo-lima-300: #c9ee85`, la familia `"DM Sans"` y `.tema-formacion`. Con `next start`, `<html>` lleva las dos clases de variables de fuente y `/catalogo` responde 200.
- `npm test` → 16 de 16 en `tests/estilos.test.ts`; `lint` y `typecheck` sin errores. Sin capturas en este paso.

**Decisión propia:**

- `next/font` en vez del `<link>` a Google Fonts que usé en el laboratorio Vite: Next descarga las fuentes al construir y las sirve desde la app, así el navegador no hace peticiones a Google y no hay salto de tipografía.
- `globals.css` no define ningún color: si la marca cambia, se cambia en `packages/estilos` y se actualizan a la vez la app Next y el laboratorio Vite.
- Mantengo `esqueleto.css` (layout de la cabecera, columnas y avisos «pendiente»), que ya usaba los tokens con valores de respaldo.

**Pendiente:** `TarjetaHeroe` con CSS Modules (paso 36).

Commit: el de este paso.

---

## Diseño · Componentes con tokens

**Requisito:** escribir `apps/web/components/TarjetaHeroe.module.css` solo con tokens (superficie, borde, radio y transición; hover con borde fuerte, elevación de 3px y sombra; `.seleccionada` con el acento; cuerpo, rol y nombre con espacio y escala tipográfica; movimiento reducido), usarlo en `TarjetaHeroe.tsx` con la clase global `boton-primario` para «Reclutar», y sustituir las listas de héroes por la tarjeta.

**Dónde:**

- `apps/web/components/TarjetaHeroe.module.css` → `.tarjeta`, `.tarjeta:hover`, `.seleccionada`, `.cuerpo`, `.rol`, `.nombre`, más `.retrato` (recorte del atlas), `.datos` (coste y estadísticas) y `.rejilla` (lista en cuadrícula); `@media (prefers-reduced-motion: reduce)` quita el desplazamiento.
- `apps/web/components/TarjetaHeroe.tsx` → ``className={`${styles.tarjeta} ${marcada ? styles.seleccionada : ""}`}``; retrato del atlas de la API, rol, nombre con `EnlaceHeroe` (paso 15), coste y estadísticas, y «Reclutar» con `boton-primario` que despacha `{ tipo: "añadir", id }` al `EquipoContext`. La tarjeta se marca como seleccionada cuando el héroe ya está en el equipo; el botón pasa a «Reclutado» y se desactiva con 4 héroes. `ListaTarjetas` pinta la rejilla.
- `apps/web/components/FiltrosCatalogo.tsx` (`/catalogo`) y `apps/web/components/HeroesPaginados.tsx` (`/formacion/[id]`) → las listas de texto se sustituyeron por `TarjetaHeroe`; se quitaron los avisos «Pendiente» del paso 36.
- `tests/estilos.test.ts` → 3 pruebas nuevas del módulo: tokens de tarjeta, hover y selección; sin colores, tamaños de letra ni espacios a mano; movimiento reducido.

**Cómo se comprueba:**

- Prueba de la guía en verde (tarjeta, hover y selección con tokens; texto con fuentes y escala; sin colores ni espacios en px y con movimiento reducido).
- `grep -rnE "#[0-9a-fA-F]{3,8}" apps/web/components --include=*.module.css` → «Sin colores escritos a mano».
- `npm run build` en `apps/web` sin errores; con `next start`, `/catalogo` sirve las 18 tarjetas con su botón «Reclutar» y ningún aviso pendiente.
- `npm test` → 189 de 189; `lint`, `typecheck` y `format:check` sin errores. Sin capturas en este paso.
- Comprobación visual con `npm run dev`: las tarjetas deben verse como las de la referencia https://frontend-ucaldas-yanethm.fly.dev/ejemplos/nexo/ y, en `/formacion/1`, la tarjeta de un héroe reclutado se marca en dorado (por `.tema-formacion`) sin ninguna regla extra.

**Decisión propia:**

- `.seleccionada` usa `var(--color-acento)`: en la campaña es lima y dentro de `.tema-formacion` es dorado, así que la misma clase sirve para los dos temas.
- La tarjeta es un componente de cliente porque recluta a través del `EquipoContext`; las dos listas ya eran de cliente, así que no cambia qué se renderiza en el servidor.
- El retrato sale del atlas que devuelve la API (`arte.columna`, `arte.fila`), con `background-size` y `background-position` calculados en la tarjeta, como en el laboratorio del paso 2.

**Pendiente:** aplicar el mismo criterio de módulos CSS al resto de componentes (cabecera, panel del equipo, formularios), que hoy usan las clases globales de `esqueleto.css` y `globals.css` con tokens.

Commit: el de este paso.

---

## Diseño · Interfaz final como la referencia

**Requisito:** que la app se vea como la referencia https://frontend-ucaldas-yanethm.fly.dev/ejemplos/nexo/ y no quede ningún marcador `<Pendiente>` de los pasos anteriores, con las imágenes de la portada y de las misiones.

**Dónde:**

- `apps/web/public/imagenes/nexo/` → `guardianes.png` (portada), `ciudad-misiones.png` (misiones, briefing y cuartel), y las hojas de sprites `agentes.png` y `cuerpos-completos.png` que usa la referencia.
- `apps/web/app/nexo.css` → la hoja de la referencia cargada después de `globals.css`. Los 18 colores de la paleta pasan a `var(--nexo-...)` y las fuentes a `var(--fuente-...)` de `next/font`; se quita el `@import` de Google Fonts. Al final, una sección solo con tokens para lo que no existe en la referencia (sesión, caché, formularios, inteligencia de campo).
- Portada (`app/page.tsx`, `components/ImagenPortada.tsx`) → `next/image` con `preload` (sustituye a `priority` en Next 16) y `sizes`, paralaje que respeta «reducir movimiento», cinta y misiones en `Suspense` con el esqueleto «Preparando la central» (`components/CargaCentral.tsx`).
- Paso 12: `components/BriefingDialogo.tsx` → briefing en `<dialog>` con `showModal()`; el Tab da la vuelta dentro, Escape (evento `cancel`) cierra y el foco vuelve al botón que lo abrió. Se abre desde las misiones (`components/TableroMisiones.tsx`) y desde la sala de mando, donde incluye el detalle por GraphQL (`BriefingMision`).
- Sala de mando (`app/formacion/[id]/page.tsx`, `components/SalaDeMando.tsx`, `components/CuartelEquipo.tsx`) → cabecera de formación, cuartel con las 4 plazas de cuerpo completo, arsenal paginado y planificador; una misión inexistente da 404.
- Paso 5: `components/PanelEquipo.tsx` → plazas, presupuesto, potencia y roles con `resumirEquipo`, comparados con la misión; conserva guardar, asignar e importar.
- Paso 5: `app/heroes/[id]/page.tsx` → expediente con figura, poder y barras recorriendo `Object.entries` de las estadísticas; `components/BotonReclutar.tsx`.
- `components/TarjetaHeroe.tsx` y su módulo → tarjeta de la referencia (figura, rol, poder, coste, barras y «+ Reclutar agente» / «✓ En equipo · retirar»), solo con tokens.
- `context/equipo.tsx` → guarda también la misión en planificación (enlace «Sala de mando» y marca «En planificación»).
- Se borraron `components/Pendiente.tsx` y `app/esqueleto.css`, y se quitó el último aviso de `/equipos`.
- `tests/interfaz.test.ts` → 4 pruebas: sin `<Pendiente>`, imágenes PNG presentes, orden de `nexo.css` sin fuentes externas, y `next/image` con `preload` más el `<dialog>` modal.

**Cómo se comprueba:**

- Capturas con Playwright a 1440 px de la referencia y de la app (campaña, sala de mando con 2 héroes, briefing, expediente y catálogo), comparadas una al lado de la otra. El briefing es idéntico.
- `npm test` → 193 de 193; `lint`, `typecheck`, `format:check` y `next build` sin errores.

**Decisión propia:**

- El arsenal de la sala de mando sigue paginado con la API (6 por página, pasos 16 y 25) en lugar de los 18 con filtros de la referencia. Los filtros completos están en `/catalogo`.
- La simulación táctica de la referencia no se incluye. La acción principal del planificador es guardar el equipo en la API y asignarlo por GraphQL.

**Pendiente:** nada en este paso.

Commit: el de este paso.
