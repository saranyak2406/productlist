// ProductCard.js
import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        width: "200px",
        borderRadius: "6px",
      }}
    >
      <img src={product.image} alt={product.title} width="100%" />
      <h4>{product.title}</h4>
      <p>₹ {product.price}</p>
      <button onClick={() => navigate(`/products/${product.id}`)}>
        View Details
      </button>
      <button
        onClick={onAddToCart}
        style={{ marginTop: "10px", backgroundColor: "#667eea", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
