import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SingleProduct.css";
import productImg from "../../Assets/pepper.png";
import veget from "../../Assets/bg_1.png";
import pepper from "../../Assets/pepper.png";
import strawbery from "../../Assets/strawbery.png";
import beans from "../../Assets/beans.png";
import cabbage from "../../Assets/cabbage.png";
import Email from "../Email/Email";
import { FiMenu, FiShoppingCart, FiHeart } from "react-icons/fi";

const SingleProduct = () => {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false); 

  const handleAddToCart = () => {
    navigate("/Cart");
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="single-product-page">
      <div className="product-header">
        <img src={veget} alt="Header" className="header-img" />
        <div className="overlay-text">
          <p>Home Product Product Single</p>
          <h1>Product Single</h1>
        </div>
      </div>

      {/* Product Section */}
      <div className="single-product-container">
        <div className="product-image">
          <img
            src={productImg}
            alt="Bell Pepper"
            onClick={() => setIsZoomed(true)}
            className="clickable-img"
          />
        </div>

        <div className="product-details">
          <h2>Bell Pepper</h2>
          <div className="product-meta">
            <span className="rating">
              5.0
              <span className="stars">&#9734; &#9734; &#9734; &#9734; &#9734;</span>
            </span>
            <span>100</span>
            <span className="ratings"> Rating</span>
            <span>500</span>
            <span className="sold"> Sold</span>
          </div>

          <h3 className="price">$120.00</h3>

          <p className="description">
            A small river named Duden flows by their place and supplies it with
            the necessary regelialia. It is a paradisematic country, in which roasted
            parts of sentences fly into your mouth. Text should turn around and return
            to its own, safe country. But nothing the copy said could convince her and
            so it didn't take long until.
          </p>

          <div className="size-box">
            <p>Small</p>
          </div>

          <div className="quantity-box">
            <button onClick={decreaseQuantity}>-</button>
            <input type="text" value={quantity} readOnly />
            <button onClick={increaseQuantity}>+</button>
          </div>

          <p className="stock-info">600 kg available</p>
          <button className="add-to-cart" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      <div className="related-products">
  <p className="section-subtitle">Products</p>
  <h4 className="section-title">Related Products</h4>
  <p className="section-description">
    Far far away, behind the word mountains, far from the countries Vokalia and Consonantia
  </p>
</div>

       <div className="product-grid">
        <div className="row">
          <div className="product-card">
            <span className="discount">30%</span>
            <div className="img-wrapper">
              <img src={pepper} alt="Bell Pepper" />
            </div>
            <h3>Bell Pepper</h3>
            <p className="price">
              <span className="old">$120.00</span> $80.00
            </p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={strawbery} alt="Strawberry" />
            </div>
            <h3>Strawberry</h3>
            <p className="price">$120.00</p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={beans} alt="Green Beans" />
            </div>
            <h3>Green Beans</h3>
            <p className="price">$120.00</p>
            <div className="actions">
             <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={cabbage} alt="Purple Cabbage" />
            </div>
            <h3>Purple Cabbage</h3>
            <p className="price">$120.00</p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>
        </div>
        </div>
        <Email/>

      {/*  Zoom Modal */}
      {isZoomed && (
        <div className="zoom-modal">
          <span className="close-btn" onClick={() => setIsZoomed(false)}>
            &times;
          </span>
          <img src={productImg} alt="Zoomed Bell Pepper" className="zoomed-img" />
        </div>
      )}
    </div>
  );
};

export default SingleProduct;
