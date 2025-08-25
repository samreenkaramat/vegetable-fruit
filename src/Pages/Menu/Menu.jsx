import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaChevronDown } from "react-icons/fa";
import "./Menu.css";

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="menu">
      {/* Logo */}
      <div className="logo">
        <p>VEGEFOODS</p>
      </div>

     
      <nav className="navbar">
        <ul>
          <li><Link to="/">Home</Link></li>
          <li className={`dropdown ${isOpen ? "open" : ""}`}>
            <button className="dropdown-toggle" onClick={toggleDropdown}>
              Shop <FaChevronDown />
            </button>

            {isOpen && (
              <ul className="dropdown-menu">
                <li><Link to="/Shop">Shop</Link></li>
                <li><Link to="/Wishlist">Wishlist</Link></li>
                <li><Link to="/SingleProduct">Single Product</Link></li>
                <li><Link to="/Cart">Cart</Link></li>
                <li><Link to="/Checkout">Checkout</Link></li>
              </ul>
            )}
          </li>

          <li><Link to="/About">About</Link></li>
          <li><Link to="/Blog">Blog</Link></li>
          <li><Link to="/Contact">Contact</Link></li>
          <li>
            <Link to="/Cart">
              <FaShoppingCart /> [0]
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Menu;
