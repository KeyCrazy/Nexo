"use client";

import { useState, type FormEvent } from "react";
import { importarSeleccion } from "../../../packages/dominio/normalizarIds";
import { useEquipo } from "../context/equipo";

type Resultado = { tipo: "error"; mensaje: string } | { tipo: "ok"; mensaje: string } | null;

// Importa una selección de héroes pegada como JSON (por ejemplo, [3, 7, 12]).
// normalizarIds limpia la lista importada; no sustituye la validación del formulario:
// el equipo se sigue validando con equipoSchema al guardar, y un ID que no exista lo
// rechaza la API con su propio mensaje.
export function ImportarSeleccion() {
  const { despachar } = useEquipo();
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState<Resultado>(null);

  function importar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const leida = importarSeleccion(texto);
    if ("error" in leida) {
      setResultado({ tipo: "error", mensaje: leida.error });
      return;
    }
    despachar({ tipo: "vaciar" });
    for (const id of leida.ids) despachar({ tipo: "añadir", id });
    const sobrantes = Math.max(0, leida.ids.length - 4);
    const avisos = [
      leida.descartados > 0 &&
        `${leida.descartados} descartados (no son IDs enteros positivos o están repetidos)`,
      sobrantes > 0 && `${sobrantes} no caben (máximo 4)`,
    ].filter(Boolean);
    setResultado({
      tipo: "ok",
      mensaje: `Importados ${Math.min(leida.ids.length, 4)} héroes${avisos.length ? ` · ${avisos.join(" · ")}` : ""}`,
    });
  }

  return (
    <form onSubmit={importar} className="importar-seleccion">
      <label>
        Importar selección (JSON){" "}
        <textarea
          value={texto}
          rows={2}
          placeholder="[3, 7, 12]"
          onChange={(e) => setTexto(e.target.value)}
        />
      </label>
      <button type="submit">Importar</button>
      {resultado && (
        <p role={resultado.tipo === "error" ? "alert" : "status"}>{resultado.mensaje}</p>
      )}
    </form>
  );
}
