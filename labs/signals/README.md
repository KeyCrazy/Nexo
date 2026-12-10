# Laboratorio · Reactividad con signals (paso 23)

Presupuesto de misión con `@preact/signals-core` y `@preact/signals-react`.

- `src/presupuesto.ts` → `crearPresupuesto(limite)`: `costes` (signal), `disponible` (computed), `añadir` y `retirar` sin mutar arrays.
- `src/App.tsx` → muestra `disponible.value` con botones Reclutar y Retirar; `useSignals()` vuelve a pintar el componente cuando cambian las signals que lee.

```bash
cd labs/signals
npm install
npm run dev
```
