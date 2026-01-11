import { useEffect, useReducer } from "react";
import { CartContext, type CartContextType } from "./CartContext";
import { cartReducer } from "../../../public/cartReducer";
import type { CartState } from "../../types/cart";

type Children = {
  children: React.ReactNode;
};

const initialState: CartState = {
  items: [],
};

export const CartContextProvider = ({ children }: Children) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    const stored = localStorage.getItem("cart");
    if (stored) {
      dispatch({ type: "SET_CART", payload: JSON.parse(stored) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.items));
  }, [state.items]);

  const totalItems = state.items.reduce((sum, item) => (sum + item.quantity), 0)
  
  const totalPrice = state.items.reduce((sum, item) => (sum + item.price * item.quantity), 0)

  const value: CartContextType = {
    items: state.items,
    addItem: (item) => dispatch({type: "ADD_ITEM", payload: item}),
    removeItem: (id) => dispatch({type: "REMOVE_ITEM", payload: id}),
    increase: (id) => dispatch({type: "INCREASE", payload: id}),
    decrease: (id) => dispatch({type: "DECREASE", payload: id}),
    clearCart: () => dispatch({type: "CLEAR_CART"}),
    totalItems,
    totalPrice
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
