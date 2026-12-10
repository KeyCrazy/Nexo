import { useState } from "react";
import { useSignals } from "@preact/signals-react/runtime";
import { crearPresupuesto } from "./presupuesto";
import "./App.css";

// Héroes de la primera página del catálogo docente (nombre, rol y coste reales).
const HEROES = [
  { id: 1, nombre: "Voltaria", rol: "Vanguardia", coste: 18 },
  { id: 2, nombre: "Órbita", rol: "Control", coste: 25 },
  { id: 3, nombre: "Cobalto", rol: "Soporte", coste: 32 },
  { id: 4, nombre: "Bruma", rol: "Vanguardia", coste: 39 },
  { id: 5, nombre: "Prisma", rol: "Control", coste: 23 },
  { id: 6, nombre: "Raíz", rol: "Soporte", coste: 30 },
];

const LIMITE = 100;

// Laboratorio de signals: el saldo disponible es un computed y se actualiza solo al
// reclutar o retirar. No hay useState para el saldo ni useEffect que lo sincronice.
export default function App() {
  // useSignals hace que este componente se vuelva a pintar cuando cambia una signal
  // leída durante el render (costes.value o disponible.value).
  useSignals();
  // Un presupuesto por montaje del componente (useState con inicializador perezoso).
  const [presupuesto] = useState(() => crearPresupuesto(LIMITE));
  const { costes, disponible, añadir, retirar } = presupuesto;
  const excedido = disponible.value < 0;

  return (
    <main className="lab">
      <p className="kicker">Laboratorio · Reactividad con signals</p>
      <h1>Presupuesto de la misión</h1>

      <p className={excedido ? "saldo saldo-excedido" : "saldo"} role="status" aria-live="polite">
        Disponible: <strong>{disponible.value}</strong> de {LIMITE}
        {excedido && " · presupuesto superado"}
      </p>

      <section aria-labelledby="titulo-heroes">
        <h2 id="titulo-heroes">Reclutar</h2>
        <ul className="lista">
          {HEROES.map((heroe) => (
            <li key={heroe.id}>
              <span>
                {heroe.nombre} · {heroe.rol} · coste {heroe.coste}
              </span>
              <button type="button" onClick={() => añadir(heroe.coste)}>
                Reclutar
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titulo-costes">
        <h2 id="titulo-costes">Costes añadidos ({costes.value.length})</h2>
        {costes.value.length === 0 && <p>Todavía no has reclutado a nadie.</p>}
        <ol className="lista">
          {costes.value.map((coste, indice) => (
            <li key={indice}>
              <span>
                #{indice + 1} · coste {coste}
              </span>
              <button type="button" onClick={() => retirar(indice)}>
                Retirar
              </button>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="titulo-comparacion" className="comparacion">
        <h2 id="titulo-comparacion">Signals frente al Context del proyecto</h2>
        <ul>
          <li>
            Aquí <code>disponible</code> es un <code>computed</code>: se deriva de{" "}
            <code>costes</code> y solo se recalcula cuando cambia; no hace falta{" "}
            <code>useEffect</code> para mantenerlo sincronizado.
          </li>
          <li>
            En <code>apps/web</code>, el equipo vive en un Context con <code>useReducer</code>: cada
            cambio vuelve a pintar a todos los consumidores del Context.
          </li>
          <li>
            Con signals, solo se actualiza lo que lee la signal, y el estado puede crearse fuera de
            React (aquí, con <code>crearPresupuesto</code>) y probarse sin componentes.
          </li>
        </ul>
      </section>
    </main>
  );
}
