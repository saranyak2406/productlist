// Navbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        backgroundColor: "#667eea",
        padding: "10px 20px",
        color: "white",
      }}
    >
      <div>
        <Link to="/products" style={{ color: "white", marginRight: "15px" }}>
          Products
        </Link>
        <Link to="/cart" style={{ color: "white" }}>
          Cart
        </Link>
      </div>
      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#764ba2",
          border: "none",
          color: "white",
          cursor: "pointer",
          borderRadius: "4px",
          padding: "6px 12px",
        }}
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
