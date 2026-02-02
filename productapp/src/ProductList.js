// ProductList.js
import React from "react";
import { useCart } from "./CartContext";
import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import products from "./products";

const ProductList = () => {
  const { addToCart } = useCart();

  return (
    <div>
      <Navbar />
      <h2>Product List</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => addToCart(product)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
