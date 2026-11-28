"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createCartItemId, getCartLineTotal } from "@/lib/coffee";
import type { CartItem, GrindType, WeightOption } from "@/types/coffee";

interface AddItemInput {
  coffeeId: string;
  grind: GrindType;
  weight: WeightOption;
  quantity?: number;
}

interface OrderContextValue {
  items: CartItem[];
  itemCount: number;
  total: number;
  addItem: (input: AddItemInput) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback(
    ({ coffeeId, grind, weight, quantity = 1 }: AddItemInput) => {
      if (quantity <= 0) return;

      const id = createCartItemId(coffeeId, grind, weight);

      setItems((current) => {
        const existing = current.find((item) => item.id === id);

        if (existing) {
          return current.map((item) =>
            item.id === id
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }

        return [...current, { id, coffeeId, grind, weight, quantity }];
      });
    },
    [],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((current) => {
      if (quantity <= 0) {
        return current.filter((item) => item.id !== id);
      }

      return current.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      );
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const total = useMemo(
    () => items.reduce((sum, item) => sum + getCartLineTotal(item), 0),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      itemCount,
      total,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, itemCount, total, addItem, updateQuantity, removeItem, clearCart],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder(): OrderContextValue {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrder debe usarse dentro de OrderProvider.");
  }

  return context;
}
