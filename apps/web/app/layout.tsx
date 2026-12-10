import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import "./nexo.css";
import { Cabecera } from "../components/Cabecera";
import { Proveedores } from "../components/Proveedores";
import { API_NEXO } from "../lib/config";

// next/font descarga las fuentes al construir y las sirve desde la propia app (sin
// peticiones a Google en el navegador). Cada una crea una variable CSS en <html> que
// globals.css usa en --nexo-fuente-texto y --nexo-fuente-titulo.
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--fuente-dm-sans", display: "swap" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--fuente-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXO · Central de héroes",
  description: "Forma tu escuadrón y asígnalo a una misión.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Proveedores>
          <Cabecera />
          {children}
        </Proveedores>
        <footer className="pie-app">
          <span className="marca">NEXO</span>
          <p>Reto 04 · Frontend Universidad de Caldas · Personajes originales</p>
          <a href={API_NEXO + "/"} target="_blank" rel="noreferrer">
            Explorar API ↗
          </a>
        </footer>
      </body>
    </html>
  );
}
