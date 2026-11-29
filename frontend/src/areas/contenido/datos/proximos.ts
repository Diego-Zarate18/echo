/**
 * Módulos que se anuncian como «Próximamente» en SCR-06 y en el catálogo de insignias de SCR-14 (DEC-121). Solo es
 * texto fijo del frontend: no tienen enlace, avance ni insignia que se pueda obtener, y no cuentan en el avance general.
 * Se muestran solo los órdenes que la API no trae, así que la tarjeta desaparece sola el día que se publique el módulo.
 * Datos de Figma: tarjetas 85:748 y 85:772.
 */
export type ModuloProximo = { orden: number; titulo: string; descripcion: string };

const MODULOS_PROXIMOS: readonly ModuloProximo[] = [
  { orden: 4, titulo: "Seguridad y ética de los datos", descripcion: "Protección de la información y decisiones ante incidentes." },
  { orden: 5, titulo: "Tecnología, sociedad y accesibilidad", descripcion: "Impacto social del software, inclusión y accesibilidad digital." },
];

/** Los módulos próximos cuyo orden no está entre los publicados. */
export function modulosProximos(ordenesPublicados: number[]): ModuloProximo[] {
  return MODULOS_PROXIMOS.filter((modulo) => !ordenesPublicados.includes(modulo.orden));
}
