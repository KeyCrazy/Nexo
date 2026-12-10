"use client";

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { etiquetaMision } from "../../../packages/dominio/etiqueta";
import type { Mision } from "../../../packages/dominio/tipos";

type Props = {
  mision: Mision;
  alCerrar: () => void;
  // Botón o enlace principal del pie (p. ej. «Formar equipo para esta misión»).
  accion: ReactNode;
  conEquipo?: boolean;
  // Contenido extra del cuerpo (en la formación: el detalle por GraphQL).
  children?: ReactNode;
};

const ENFOCABLES =
  'a[href], button:not([disabled]), summary, input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

// Briefing de la misión en un <dialog> modal (paso 12):
// - showModal() deja inerte el resto de la página y el Tab da la vuelta dentro;
// - Escape (evento cancel) y «Cerrar ×» lo cierran;
// - al cerrarse, el foco vuelve al elemento que lo abrió.
export function BriefingDialogo({ mision, alCerrar, accion, conEquipo = false, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { nombre, presupuesto } = etiquetaMision(mision);
  const riesgo = (mision.riesgo ?? "sin evaluar").toLowerCase();

  useEffect(() => {
    const dialogo = ref.current;
    const origen = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (dialogo && !dialogo.open) dialogo.showModal();
    return () => {
      if (dialogo?.open) dialogo.close();
      origen?.focus();
    };
  }, []);

  function atraparFoco(evento: KeyboardEvent<HTMLDialogElement>) {
    if (evento.key !== "Tab" || !ref.current) return;
    const focos = [...ref.current.querySelectorAll<HTMLElement>(ENFOCABLES)];
    if (focos.length === 0) return;
    const primero = focos[0];
    const ultimo = focos[focos.length - 1];
    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  }

  return (
    <dialog
      ref={ref}
      className="briefing"
      aria-labelledby="briefing-titulo"
      onCancel={(evento) => {
        evento.preventDefault();
        alCerrar();
      }}
      onKeyDown={atraparFoco}
    >
      <div className="briefing-portada">
        {/* eslint-disable-next-line @next/next/no-img-element -- fondo decorativo del diálogo */}
        <img
          src="/imagenes/nexo/ciudad-misiones.png"
          alt="Ciudad Nexo, escenario de las operaciones de rescate"
        />
        <button type="button" autoFocus className="briefing-cerrar" onClick={alCerrar}>
          Cerrar ×
        </button>
        <div className="briefing-titular">
          <span>EXPEDIENTE DE MISIÓN / {String(mision.id).padStart(2, "0")}</span>
          <h2 id="briefing-titulo">{nombre}</h2>
          <p>Riesgo {riesgo} · Ciudad Nexo</p>
        </div>
      </div>

      <div className="briefing-cuerpo">
        <div className="briefing-objetivo">
          <span className="etiqueta-briefing">Tu objetivo</span>
          <p>{mision.descripcion ?? "Operación definida por la coordinación de Ciudad Nexo."}</p>
          <p className="explicacion-briefing">
            Tu tarea es preparar un equipo que pueda atender esta operación. La misión queda lista
            cuando cumples <strong>las cuatro condiciones</strong>.
          </p>
        </div>

        <section aria-labelledby="condiciones-titulo">
          <h3 id="condiciones-titulo">Condiciones para completar la misión</h3>
          <div className="condiciones-mision">
            <dl>
              <div>
                <dt>Integrantes</dt>
                <dd>
                  2–4 <span>héroes</span>
                </dd>
                <small>Sin repetir personajes</small>
              </div>
              <div>
                <dt>Presupuesto máximo</dt>
                <dd>
                  {presupuesto} <span>créditos</span>
                </dd>
                <small>Suma del coste del equipo</small>
              </div>
              <div>
                <dt>Potencia mínima</dt>
                <dd>
                  {mision.objetivo} <span>puntos</span>
                </dd>
                <small>Potencia combinada</small>
              </div>
            </dl>
            <div className="roles-requeridos">
              <span>Roles obligatorios</span>
              <div>
                {mision.rolesRequeridos.map((rol) => (
                  <strong key={rol}>{rol}</strong>
                ))}
              </div>
              <p>Incluye al menos un héroe de cada rol.</p>
            </div>
          </div>
        </section>

        <details className="formula-mision">
          <summary>¿Cómo se calcula la potencia?</summary>
          <p>
            Cada héroe aporta el promedio de su fuerza, inteligencia y velocidad. Sumamos los
            promedios del equipo y redondeamos el total al final. No es el precio del héroe.
          </p>
          <code>Potencia = redondear(Σ (fuerza + inteligencia + velocidad) / 3)</code>
        </details>

        {children}

        <div className="pasos-mision">
          <span>
            <b>1</b>Elige de 2 a 4 héroes
          </span>
          <span>
            <b>2</b>Ajusta coste y roles
          </span>
          <span>
            <b>3</b>Valida tu formación
          </span>
        </div>
      </div>

      <div className="briefing-acciones">
        <p>
          {conEquipo
            ? "Conservaremos tu equipo y revisaremos estas nuevas condiciones."
            : "Puedes cambiar los integrantes mientras preparas la misión."}
        </p>
        {accion}
      </div>
    </dialog>
  );
}
