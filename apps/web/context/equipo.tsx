"use client";

import { createContext, useContext, useReducer, useState, type ReactNode } from "react";
import { equipoReducer, type Accion } from "../../../packages/dominio/equipoReducer";

type ValorEquipo = {
  ids: number[];
  despachar: (accion: Accion) => void;
  // Misión que se está planificando: la marca la sala de mando y la usan la cabecera
  // («Sala de mando») y la campaña («En planificación»).
  misionId: number | null;
  elegirMision: (id: number) => void;
};

const EquipoContext = createContext<ValorEquipo | null>(null);

// Estado del equipo en formación, compartido por el escenario, las tarjetas y el panel.
// Usa el equipoReducer del paso 10: guarda solo los IDs; los datos de cada héroe vienen
// del catálogo.
export function EquipoProveedor({ children }: { children: ReactNode }) {
  const [ids, despachar] = useReducer(equipoReducer, []);
  const [misionId, elegirMision] = useState<number | null>(null);
  return (
    <EquipoContext.Provider value={{ ids, despachar, misionId, elegirMision }}>
      {children}
    </EquipoContext.Provider>
  );
}

export function useEquipo() {
  const valor = useContext(EquipoContext);
  if (!valor) throw new Error("useEquipo se usa dentro de <EquipoProveedor>.");
  return valor;
}
