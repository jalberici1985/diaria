// Códigos de descuento para difundir (redes, mails). Se cargan en la base en cada publicación.
// `hasta`: último momento en que vale (hora de Argentina). Para darlo de baja antes, poner `activo: false`.
// Los descuentos no se suman: si el carrito ya tiene uno mayor (10 % desde 3 cursos), se aplica el mayor.

export type Promo = { code: string; rate: number; hasta: string | null; activo?: boolean };

export const PROMOS: Promo[] = [
  // Lanzamiento en redes (23/12/2026)
  { code: "DIARIA30", rate: 0.3, hasta: "2027-01-31T23:59:59-03:00", activo: false }, // apagado el 30/12/2026: rige la rebaja hasta fines de febrero
];
