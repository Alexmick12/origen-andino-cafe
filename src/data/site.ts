export const brand = {
  logo: "/brand/origen-andino-logo.svg",
  shortName: "Origen Andino",
  shortDescriptor: "Café de Colombia",
  fullName: "Origen Andino Café",
  fullDescriptor: "Café de especialidad colombiano",
} as const;

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Cafés", href: "#cafes" },
  { label: "Origen", href: "#origen" },
  { label: "Pedido", href: "#pedido" },
] as const;

export const heroContent = {
  eyebrow: "Café de especialidad · Colombia",
  title: "Del origen andino a tu taza, sin perder el cuento.",
  description:
    "Seleccionamos lotes de pequeños productores de Antioquia, Huila y el Eje Cafetero. Tostamos en lotes cortos para que cada bolsa llegue fresca y con su historia intacta.",
  primaryCta: { label: "Explorar los cafés", href: "#cafes" },
  secondaryCta: { label: "Conocer el origen", href: "#origen" },
  highlights: [
    "Compra directa al productor",
    "Tostión artesanal en lotes cortos",
    "Despacho en Colombia",
  ],
  metrics: [
    {
      value: "1.950",
      unit: "m.s.n.m.",
      label: "Altura máxima de nuestros orígenes",
      icon: "mountain" as const,
    },
    {
      value: "15",
      unit: "días",
      label: "Máximo entre tostión y despacho",
      icon: "clock" as const,
    },
    {
      value: "3",
      unit: "regiones",
      label: "Antioquia, Huila y Eje Cafetero",
      icon: "map" as const,
    },
  ],
} as const;

export type OriginIconName = "cosecha" | "beneficio" | "tostion";

export interface OriginStep {
  number: string;
  title: string;
  description: string;
  detail: string;
  icon: OriginIconName;
}

export const originSteps: OriginStep[] = [
  {
    number: "01",
    title: "Cosecha selectiva",
    description:
      "Recogemos solo el fruto maduro en pasadas sucesivas, respetando el ritmo de cada finca.",
    detail: "Manual · madurez óptima",
    icon: "cosecha",
  },
  {
    number: "02",
    title: "Beneficio y secado",
    description:
      "Despulpamos, fermentamos y secamos en camas elevadas para preservar los azúcares del grano.",
    detail: "Secado lento · trazabilidad por lote",
    icon: "beneficio",
  },
  {
    number: "03",
    title: "Tostión artesanal",
    description:
      "Perfilamos cada origen en pequeñas tandas y empacamos cerca de la fecha de envío.",
    detail: "Lotes cortos · frescura verificable",
    icon: "tostion",
  },
];

export const fairTradeFacts = [
  { value: "85%", label: "del precio de venta vuelve a la finca" },
  { value: "4", label: "productores aliados con compra directa" },
  { value: "0", label: "intermediarios en la cadena de origen" },
] as const;
