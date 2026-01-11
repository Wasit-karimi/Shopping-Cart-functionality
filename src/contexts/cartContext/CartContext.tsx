import { createContext, useContext } from "react";
import type { CartItem } from "../../types/cart";

export type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  increase: (id: string) => void;
  decrease: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export const useCartContext = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("no context exist");

  return ctx;
};
