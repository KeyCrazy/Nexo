// Contraste de color según WCAG 2.2 (luminancia relativa y razón de contraste).

const HEX = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i;

// Linealiza un canal sRGB (0–255): deshace la curva gamma.
function canalLineal(valor: number): number {
  const c = valor / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

// Luminancia relativa de un color #rrggbb: 0 para el negro, 1 para el blanco.
export function luminancia(hex: string): number {
  const partes = HEX.exec(hex);
  if (!partes) throw new Error(`«${hex}» no es un color #rrggbb`);
  const [r, g, b] = partes.slice(1).map((p) => canalLineal(parseInt(p, 16)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Razón de contraste entre dos colores (1 a 21), en cualquier orden, con dos decimales.
export function contraste(a: string, b: string): number {
  const [mayor, menor] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return Math.round(((mayor + 0.05) / (menor + 0.05)) * 100) / 100;
}

// Nivel AA: 4.5 para texto normal y 3 para texto grande (24px, o 18.66px en negrita).
export function cumpleAA(texto: string, fondo: string, grande = false): boolean {
  return contraste(texto, fondo) >= (grande ? 3 : 4.5);
}
