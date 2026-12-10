# Uso de IA en NEXO

Registro de los fragmentos propuestos por IA, qué fallaba, cómo se corrigió y con qué pruebas se
comprobó. Ningún fragmento se aceptó sin una prueba que lo respalde.

## normalizarIds (paso 26)

**Contrato:** `normalizarIds(valor: unknown): number[]`. Si no es array devuelve `[]`; conserva
solo números enteros positivos; elimina duplicados conservando el orden de la primera aparición;
no modifica la entrada.

**Fragmento propuesto por la IA:**

```ts
valor.map(Number).filter(Boolean);
```

**Fallos detectados:**

| Requisito              | Qué hace la propuesta                                          | Ejemplo                       |
| ---------------------- | -------------------------------------------------------------- | ----------------------------- |
| No array → `[]`        | Lanza `TypeError`: `null.map` no existe                        | `null` → excepción            |
| No convertir strings   | `Number("2")` da `2`: un texto se convierte en ID              | `"2"` → `2` (duplicado extra) |
| No convertir booleanos | `Number(true)` da `1`: inventa el héroe 1                      | `true` → `1`                  |
| Solo enteros positivos | `Boolean` solo descarta `0` y `NaN`; pasan negativos/decimales | `-3`, `1.5` se conservan      |
| Sin duplicados         | No deduplica                                                   | `[2, 2]` → `[2, 2]`           |
| No mutar               | Cumple (`map` crea otro array)                                 | —                             |

Con `[2, "2", 0, -3, 1.5, true, NaN, 2, 9]` la propuesta devuelve `[2, 2, -3, 1.5, 1, 2, 9]`; el
resultado correcto es `[2, 9]`.

**Corrección** (`packages/dominio/normalizarIds.ts`):

```ts
export function normalizarIds(valor: unknown): number[] {
  if (!Array.isArray(valor)) return [];
  const vistos = new Set<number>();
  for (const elemento of valor) {
    if (typeof elemento === "number" && Number.isInteger(elemento) && elemento > 0) {
      vistos.add(elemento);
    }
  }
  return [...vistos];
}
```

**Decisiones:**

- `Array.isArray` antes de recorrer: la entrada es `unknown` y puede venir de un JSON importado.
- `typeof elemento === "number"` en vez de `Number(elemento)`: convertir `"2"` cambiaría el
  contrato y aceptaría datos mal formados como si fueran correctos.
- `Number.isInteger` descarta decimales, `NaN` e `Infinity` en una sola comprobación; `> 0`
  descarta cero y negativos (los IDs de la API empiezan en 1).
- `Set` mantiene el orden de inserción, así que deduplicar conserva la primera aparición.
- Se construye un array nuevo: la entrada (aunque esté congelada) no se toca.

**Pruebas** (`tests/normalizarIds.test.ts`): el caso mixto con `Object.freeze`, entradas que no
son array (`null`, `undefined`, `{}`, string), duplicados `[7,3,7,4] → [7,3,4]`, strings y
booleanos, `Infinity` y objetos, no mutación, y una prueba que demuestra que la propuesta de IA
devuelve `[2, 2, -3, 1.5, 1, 2, 9]` y lanza con `null`.

**Uso en la aplicación:** `importarSeleccion(texto)` y el componente `ImportarSeleccion` del panel
de formación (`/formacion/[id]`). Sirve para limpiar una selección importada como JSON, no para
ocultar errores: un JSON roto o algo que no sea array se muestra como error, se informa cuántos
elementos se descartaron, y el equipo se sigue validando con `equipoSchema` al guardar.

## Otros usos de IA en el proyecto

- **Implementación guiada de los pasos:** se usó un asistente de código (Claude Code) para
  escribir y refactorizar código de los pasos del reto. Cada cambio se verificó con `npm test`,
  `npm run lint`, `npm run typecheck`, `npm run format:check` y el build de `apps/web`, además de
  las pruebas del editor de la guía.
- **Revisión de contratos HTTP:** se contrastaron con `curl` contra la API real las respuestas que
  la IA suponía (CORS, `204` sin cuerpo, GraphQL con `errors` y `extensions.status` en HTTP 200)
  antes de escribir los clientes de `apps/web/lib`.
- **Errores corregidos tras la sugerencia de IA:** validaciones demasiado estrictas que rompían
  las pruebas con respuestas mínimas (paso 17), imports relativos no admitidos en el editor de la
  guía, y una sesión que se perdía al recargar la página (se documentó la navegación con enlaces y
  el parámetro `?siguiente=`).
- **Límites:** la IA no recibe tokens, claves ni datos personales; los tokens de sesión se guardan
  solo en memoria.
