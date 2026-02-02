// Cart.js
import React from "react";
import { useCart } from "./CartContext";
import Navbar from "./Navbar";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div>
        <Navbar />
        <h2>Your Cart is Empty</h2>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <h2>Your Cart</h2>
      <button onClick={clearCart} style={{ marginBottom: "20px" }}>
        Clear Cart
      </button>
      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            borderBottom: "1px solid #ccc",
            padding: "10px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <h4>{item.title}</h4>
            <p>₹ {item.price} x {item.quantity}</p>
          </div>
          <div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(item.id, parseInt(e.target.value, 10))
              }
              style={{ width: "50px", marginRight: "10px" }}
            />
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <h3>Total: ₹ {totalPrice.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;
