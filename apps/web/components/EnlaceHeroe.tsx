import React from "react";
export function rutaHeroe(id: number): string {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("El id del héroe debe ser un entero positivo: " + id);
  }
  return "/heroes/" + id;
}

export function EnlaceHeroe({ heroe }: { heroe: { id: number; nombre: string } }) {
  return <a href={rutaHeroe(heroe.id)}>{heroe.nombre}</a>;
}
