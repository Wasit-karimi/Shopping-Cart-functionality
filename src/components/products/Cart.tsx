import React from "react";
import { useCartContext } from "../../contexts/cartContext/CartContext";

const Cart = () => {
  const {
    removeItem,
    clearCart,
    items,
    totalItems,
    totalPrice,
    increase,
    decrease,
  } = useCartContext();

  return (
    <div>
      <h2>Cart ({totalItems} items)</h2>
      {items.map((item) => (
        <div key={item.id} style={{ marginBottom: "1rem" }}>
          <span>
            {item.title} - ${item.price}
          </span>
          <button onClick={() => decrease(item.id)}>-</button>
          <span style={{ margin: "0 0.5rem" }}>{item.quantity}</span>
          <button onClick={() => increase(item.id)}>+</button>
          <button
            onClick={() => removeItem(item.id)}
            style={{ marginLeft: "1rem" }}
          >
            Remove
          </button>
        </div>
      ))}
      <h3>Total: ${totalPrice}</h3>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
};

export default Cart;
