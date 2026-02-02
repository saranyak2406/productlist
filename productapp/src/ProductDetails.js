import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import products from "./products";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div>
      <Navbar />
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} />
      <p>₹ {product.price}</p>
      <p>{product.description}</p>
      <button onClick={() => navigate("/products")}>Back</button>
    </div>
  );
};

export default ProductDetails; // ✅ Make sure this exists
