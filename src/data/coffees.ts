import type {
  CoffeeProduct,
  GrindFilter,
  GrindType,
  RequestType,
  RoastFilter,
  WeightOption,
} from "@/types/coffee";

interface FilterOption<T extends string | number> {
  value: T;
  label: string;
}

export const coffees: CoffeeProduct[] = [
  {
    id: "geisha-jardin",
    name: "Geisha",
    image: {
      src: "/coffees/geisha-jardin.svg",
      alt: "Ilustración floral del café Geisha de Jardín con jazmín y durazno",
    },
    origin: "Jardín, Antioquia",
    department: "Antioquia",
    altitude: 1950,
    notes: ["Jazmín", "Durazno", "Panela"],
    roastLevel: "Media",
    availableGrinds: ["Grano entero", "V60 / Filtro"],
    price250g: 42000,
    price500g: 78000,
    description:
      "Floral y sedoso, con una dulzura limpia que se abre en cada sorbo. Nuestro lote más delicado.",
    producer: "Finca La Serranía",
    harvest: "Cosecha selectiva de enero a marzo",
  },
  {
    id: "pink-bourbon-palestina",
    name: "Pink Bourbon",
    image: {
      src: "/coffees/pink-bourbon-palestina.svg",
      alt: "Ilustración del café Pink Bourbon de Palestina con toronja rosada y miel",
    },
    origin: "Palestina, Huila",
    department: "Huila",
    altitude: 1850,
    notes: ["Toronja rosada", "Miel", "Caña"],
    roastLevel: "Media",
    availableGrinds: ["Grano entero", "V60 / Filtro", "Espresso"],
    price250g: 38000,
    price500g: 70000,
    description:
      "Acidez cítrica vibrante y final azucarado. Un cafetal de ladera cultivado a sombra.",
    producer: "Finca El Cedral",
    harvest: "Cosecha selectiva de abril a junio",
  },
  {
    id: "caturra-salento",
    name: "Caturra",
    image: {
      src: "/coffees/caturra-salento.svg",
      alt: "Ilustración del café Caturra de Salento con chocolate oscuro y caramelo",
    },
    origin: "Salento, Quindío",
    department: "Quindío",
    altitude: 1780,
    notes: ["Chocolate oscuro", "Caramelo", "Nuez"],
    roastLevel: "Media-Alta",
    availableGrinds: [
      "Grano entero",
      "V60 / Filtro",
      "Espresso",
      "Prensa Francesa",
    ],
    price250g: 29000,
    price500g: 54000,
    description:
      "Cuerpo redondo y reconfortante, ideal para espresso con leche o prensa francesa.",
    producer: "Finca El Ocaso",
    harvest: "Cosecha selectiva de mayo a agosto",
  },
  {
    id: "tabi-fredonia",
    name: "Tabi",
    image: {
      src: "/coffees/tabi-fredonia.svg",
      alt: "Ilustración del café Tabi de Fredonia con frutos rojos y limoncillo",
    },
    origin: "Fredonia, Antioquia",
    department: "Antioquia",
    altitude: 1800,
    notes: ["Frutos rojos", "Cacao", "Limoncillo"],
    roastLevel: "Media",
    availableGrinds: ["Grano entero", "Espresso", "Prensa Francesa"],
    price250g: 34000,
    price500g: 63000,
    description:
      "Jugosidad de frutos rojos con un final limpio y cítrico. Variedad resistente y aromática.",
    producer: "Finca La Esperanza",
    harvest: "Cosecha selectiva de marzo a mayo",
  },
];

export const roastFilters: FilterOption<RoastFilter>[] = [
  { value: "Todos", label: "Todos" },
  { value: "Media", label: "Media" },
  { value: "Media-Alta", label: "Media-Alta" },
];

export const grindFilters: FilterOption<GrindFilter>[] = [
  { value: "Todos", label: "Todas" },
  { value: "Grano entero", label: "Grano entero" },
  { value: "V60 / Filtro", label: "V60 / Filtro" },
  { value: "Espresso", label: "Espresso" },
  { value: "Prensa Francesa", label: "Prensa Francesa" },
];

export const weightOptions: FilterOption<WeightOption>[] = [
  { value: 250, label: "250 g" },
  { value: 500, label: "500 g" },
];

export const requestTypes: RequestType[] = [
  "Pedido Directo",
  "Consulta / Mayorista",
];

export function getCoffeeById(id: string): CoffeeProduct | undefined {
  return coffees.find((coffee) => coffee.id === id);
}
