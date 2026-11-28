import { coffees, getCoffeeById } from "@/data/coffees";
import type {
  CartItem,
  CoffeeProduct,
  GrindType,
  WeightOption,
} from "@/types/coffee";

const copFormatter = new Intl.NumberFormat("es-CO", {
  maximumFractionDigits: 0,
});

const altitudeFormatter = new Intl.NumberFormat("es-CO", {
  maximumFractionDigits: 0,
});

export function formatCOP(value: number): string {
  return `$${copFormatter.format(value)} COP`;
}

export function formatAltitude(meters: number): string {
  return `${altitudeFormatter.format(meters)} m.s.n.m.`;
}

export function getCoffeePrice(
  coffee: CoffeeProduct,
  weight: WeightOption,
): number {
  return weight === 250 ? coffee.price250g : coffee.price500g;
}

export function createCartItemId(
  coffeeId: string,
  grind: GrindType,
  weight: WeightOption,
): string {
  return `${coffeeId}::${grind}::${weight}g`;
}

export function getCartLineTotal(item: CartItem): number {
  const coffee = getCoffeeById(item.coffeeId);
  if (!coffee) return 0;
  return getCoffeePrice(coffee, item.weight) * item.quantity;
}

export function getCatalogCount(): number {
  return coffees.length;
}
