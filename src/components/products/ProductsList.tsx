import React from "react";
import { useCartContext } from "../../contexts/cartContext/CartContext";

const products = [
  { id: "1", title: "Apple", price: 1 },
  { id: "2", title: "Banana", price: 2 },
  { id: "3", title: "Orange", price: 3 },
];

const ProductsList: React.FC = () => {
  const { addItem } = useCartContext();
  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id} style={{ marginBottom: "1rem"}}>
            <span>{product.title} - {product.price}</span>
            <button onClick={() => addItem(product)} style={{ marginLeft: "1rem" }}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductsList;
