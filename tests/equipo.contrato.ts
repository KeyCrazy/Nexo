type Reducer = (estado: number[], accion: { tipo: string; id?: number }) => number[];

function iguales(a: number[], b: number[]): boolean {
  return a.length === b.length && a.every((valor, i) => valor === b[i]);
}

// Llama al reducer con una copia del estado guardada antes y comprueba
// que devuelve lo esperado y que el array original no ha cambiado.
function cumple(
  reducer: Reducer,
  estado: number[],
  accion: { tipo: string; id?: number },
  esperado: number[],
): boolean {
  const copia = [...estado];
  const resultado = reducer(estado, accion);
  return iguales(estado, copia) && iguales(resultado, esperado);
}

export function probarReducer(reducer: Reducer): boolean {
  try {
    return (
      cumple(reducer, [], { tipo: "añadir", id: 1 }, [1]) &&
      cumple(reducer, [1, 2], { tipo: "añadir", id: 3 }, [1, 2, 3]) &&
      cumple(reducer, [1, 2], { tipo: "añadir", id: 2 }, [1, 2]) &&
      cumple(reducer, [1, 2, 3, 4], { tipo: "añadir", id: 5 }, [1, 2, 3, 4]) &&
      cumple(reducer, [1, 2, 3], { tipo: "retirar", id: 2 }, [1, 3]) &&
      cumple(reducer, [1, 2, 3], { tipo: "retirar", id: 9 }, [1, 2, 3]) &&
      cumple(reducer, [1, 2, 3], { tipo: "vaciar" }, [])
    );
  } catch {
    return false;
  }
}
