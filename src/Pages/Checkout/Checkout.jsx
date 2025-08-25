import React from "react";
import vegeta from "../../Assets/bg_1.png";
import "./Checkout.css";
import Email from "../Email/Email";
const Checkout = () => {
  return (
    <div className="checkout-container">
    
      <div className="contact-header-image">
        <img src={vegeta} alt="Checkout Header" />
        <div className="overlay-text">
          <p>Home  Checkout</p>
          <h1>Checkout</h1>
        </div>
      </div>

     
      <div className="checkout-content">
       
        <div className="billing-details">
          <h2>Billing Details</h2>
          <form>
           
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input type="text"  />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text"  />
              </div>
            </div>

            {/* Street Address */}
            <div className="form-row">
              <div className="form-group">
                <label>Street Address</label>
                <input type="text" placeholder="House number and street name" />
              </div>
              <div className="form-group">
                <label></label>
                <input
                  type="text"
                  placeholder="Apartment, suite, unit etc: (optional)"
                />
              </div>
            </div>

          
            <div className="form-row">
              <div className="form-group">
                <label>Town / City</label>
                <input type="text"  />
              </div>
              <div className="form-group">
                <label>Postcode / ZIP *</label>
                <input type="text" />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="text" />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" />
              </div>
            </div>

            <div className="form-check1">
              <input type="checkbox" /> Create an Account?
            </div>

            <div className="form-check1">
              <input type="checkbox" /> Ship to different address
            </div>
          </form>
        </div>

    
        <div className="checkout-right">
          <div className="cart-summary box">
            <h2>Cart Total</h2>
            <ul>
              <li>
                Subtotal <span>$20.60</span>
              </li>
              <li>
                Delivery <span>$0.00</span>
              </li>
              <li>
                Discount <span>-$3.00</span>
              </li>
              <li className="total">
                Total <span>$17.60</span>
              </li>
            </ul>
          </div>

          <div className="payment-method box">
            <h2>Payment Method</h2>
            <div className="form-check">
              <input type="radio" name="payment" /> Direct Bank Transfer
            </div>
            <div className="form-check">
              <input type="radio" name="payment" /> Check Payment
            </div>
            <div className="form-check">
              <input type="radio" name="payment" /> Paypal
            </div>
            <div className="form-check">
              <input type="checkbox" /> I have read and accept the terms and
              conditions
            </div>

            <button className="place-order-btn">Place Order</button>
          </div>
        </div>
      </div>
      <Email/>
    </div>
  );
};

export default Checkout;
