import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo">ShopKart</h2>
      </div>
      <div className="nav-center">
        {/* <input type="text" placeholder="Search for products, brands, and more" /> */}
      </div>
      <div className="nav-right">
        <button className="btn">Login</button>
        <button className="btn">Cart</button>
      </div>
    </nav>
  );
}

export default Navbar;
