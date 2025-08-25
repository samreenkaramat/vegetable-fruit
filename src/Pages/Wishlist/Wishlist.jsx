import React from 'react';
import headerImg from '../../Assets/bg_1.png';
import pepper from '../../Assets/pepper.png';
import strawbery from '../../Assets/strawbery.png';
import beans from '../../Assets/beans.png';
import cabbage from '../../Assets/cabbage.png';
import tomato from '../../Assets/tomato.png';
import brocolli from '../../Assets/brocolli.png';
import './Wishlist.css'; 
import Email from "../Email/Email";

const Wishlist = () => {
  const products = [
    { name: 'Bell Pepper', img: pepper, price: 4.9, quantity: 1 },
    { name: 'Strawberry', img: strawbery, price: 5.5, quantity: 2 },
    { name: 'Green Beans', img: beans, price: 3.5, quantity: 3 },
    { name: 'Purple Cabbage', img: cabbage, price: 2.8, quantity: 1 },
    { name: 'Tomato', img: tomato, price: 4.2, quantity: 2 },
    { name: 'Brocolli', img: brocolli, price: 6.0, quantity: 1 },
  ];

  return (
    <div className="shop-container">
      
      <div className="shop-header-image">
        <img src={headerImg} alt="Shop Header" />
        <div className="overlay-text">
          <p>Home Whishlist</p>
          <h1>My Whishlist</h1>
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
      <Email/>
    </div>
  );
};

export default Wishlist;
