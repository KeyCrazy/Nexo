import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from "react";
import { equipoReducer, type Accion } from "../../../packages/dominio/equipoReducer";

type ValorEquipo = { ids: number[]; dispatch: Dispatch<Accion> };

const EquipoContext = createContext<ValorEquipo | null>(null);

export function EquipoProvider({ children }: { children: ReactNode }) {
  const [ids, dispatch] = useReducer(equipoReducer, []);
  return <EquipoContext.Provider value={{ ids, dispatch }}>{children}</EquipoContext.Provider>;
}

// El hook vive junto a su Provider a propósito: solo pierde el Fast Refresh de este archivo.
// eslint-disable-next-line react-refresh/only-export-components
export function useEquipo() {
  const valor = useContext(EquipoContext);
  if (!valor) throw new Error("useEquipo debe usarse dentro de EquipoProvider");
  return valor;
}
