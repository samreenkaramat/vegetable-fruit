import React from "react";
import bg1 from "../../Assets/bg_1.png";   // ✅ naam bg1 rakho
import cabbage from "../../Assets/cabbage.png"; 
import beans from "../../Assets/beans.png"; 
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const navigate = useNavigate();

  const products = [
    { name: "Fresh Tomato", price: 5.2, quantity: 1, img: cabbage },
    { name: "Green Pepper", price: 3.1, quantity: 1, img: beans },
  ];

  return (
    <div>
      <div className="shop-header-image">
        <img src={bg1} alt="Shop Header" />
        <div className="overlay-text">
          <p>Home  Cart</p>
          <h1>Shopping Cart</h1>
        </div>
      </div>

      <div className="wishlist-table">
        <table>
          <thead>
            <tr>
              <th>Product List</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item, index) => (
              <tr key={index}>
                <td>
                  <div className="product-info">
                    <img src={item.img} alt={item.name} />
                    <div>
                      <p className="product-name">{item.name}</p>
                      <p className="product-desc">
                        Far far away, behind the word mountains, far from the countries
                      </p>
                    </div>
                  </div>
                </td>
                <td>${item.price.toFixed(2)}</td>
                <td>{item.quantity}</td>
                <td>${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="cart-bottom">
        <div className="cart-box">
          <h3>Coupon Code</h3>
          <p>Enter your coupon code if you have one</p>
          <input type="text" placeholder="Coupon code" />
          <button onClick={() => navigate("/Checkout")}>Apply Coupon</button>
        </div>

        <div className="cart-box">
          <h3>Estimate Shipping and Tax</h3>
          <p>Enter your destination to get a shipping estimate</p>
          <input type="text" placeholder="Country" />
          <input type="text" placeholder="State/Province" />
          <input type="text" placeholder="Zip/Postal Code" />
          <button onClick={() => navigate("/Checkout")}>Estimate</button>
        </div>

        <div className="cart-box">
          <h3>Cart Totals</h3>
          <p>Subtotal: $20.60</p>
          <p>Delivery: $0.00</p>
          <p>Discount: $3.00</p>
          <h4>Total: $17.60</h4>
          <button onClick={() => navigate("/Checkout")}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
