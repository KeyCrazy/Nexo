"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Imagen de la portada con un paralaje suave: baja hasta 140px en los primeros 800px de
// desplazamiento. Con «reducir movimiento» se queda quieta.
export function ImagenPortada() {
  const [desplazamiento, setDesplazamiento] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let marco = 0;
    const alDesplazar = () => {
      cancelAnimationFrame(marco);
      marco = requestAnimationFrame(() =>
        setDesplazamiento((Math.min(window.scrollY, 800) / 800) * 140),
      );
    };
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => {
      cancelAnimationFrame(marco);
      window.removeEventListener("scroll", alDesplazar);
    };
  }, []);

  return (
    <Image
      src="/imagenes/nexo/guardianes.png"
      alt="Tres guardianes de Ciudad Nexo en una azotea al anochecer"
      width={1536}
      height={1024}
      sizes="(max-width: 1440px) 100vw, 1440px"
      preload
      style={{ transform: `translateY(${desplazamiento}px) scale(1.12)` }}
    />
  );
}
