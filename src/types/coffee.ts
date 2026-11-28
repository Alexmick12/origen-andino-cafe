export type RoastLevel = "Media" | "Media-Alta";

export type GrindType =
  | "Grano entero"
  | "V60 / Filtro"
  | "Espresso"
  | "Prensa Francesa";

export type WeightOption = 250 | 500;

export type RoastFilter = "Todos" | RoastLevel;

export type GrindFilter = "Todos" | GrindType;

export type RequestType = "Pedido Directo" | "Consulta / Mayorista";

export interface CoffeeImage {
  src: string;
  alt: string;
}

export interface CoffeeProduct {
  id: string;
  name: string;
  image: CoffeeImage;
  origin: string;
  department: string;
  altitude: number;
  notes: string[];
  roastLevel: RoastLevel;
  availableGrinds: GrindType[];
  price250g: number;
  price500g: number;
  description: string;
  producer: string;
  harvest: string;
}

export interface CartItem {
  id: string;
  coffeeId: string;
  grind: GrindType;
  weight: WeightOption;
  quantity: number;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  requestType: RequestType;
  notes?: string;
}
