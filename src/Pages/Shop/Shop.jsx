import React from 'react';
import './Shop.css';
import headerImg from '../../Assets/bg_1.png'; 
import pepper from '../../Assets/pepper.png';
import strawbery from '../../Assets/strawbery.png';
import beans from '../../Assets/beans.png';
import cabbage from '../../Assets/cabbage.png';
import tomato from '../../Assets/tomato.png';
import brocolli from '../../Assets/brocolli.png';
import carrot from '../../Assets/carrot.png';
import juices from '../../Assets/juices.png';
import onion from '../../Assets/onion.png';
import chilli from '../../Assets/chilli.png';
import garlic from '../../Assets/garlic.png';
import apple from '../../Assets/apple.png';
import { FiMenu, FiShoppingCart, FiHeart } from 'react-icons/fi';
import Email from "../Email/Email";

const Shop = () => {
  return (
    <div className="shop-container">
      <div className="shop-header-image">
        <img src={headerImg} alt="Shop Header" />
        <div className="overlay-text">
          <p>Home Product</p>
          <h1>Product</h1>
        </div>
      </div>

      <div className='fruits'>
        <p>All</p>
        <p>Vegetable</p>
        <p>Fruit</p>
        <p>Juices</p>
        <p>Dried</p>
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

      
        <div className="row">
          <div className="product-card">
            <span className="discount">30%</span>
            <div className="img-wrapper">
              <img src={tomato} alt="Tomato" />
            </div>
            <h3>Tomato</h3>
            <p className="price">
              <span className="old">$100.00</span> $70.00
            </p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={brocolli} alt="Brocolli" />
            </div>
            <h3>Brocolli</h3>
            <p className="price">$120.00</p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={carrot} alt="Carrot" />
            </div>
            <h3>Carrot</h3>
            <p className="price">$90.00</p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={juices} alt="Juices" />
            </div>
            <h3>Juices</h3>
            <p className="price">$150.00</p>
            <div className="actions">
             <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>
          </div>
           <div className="row">
          <div className="product-card">
            <span className="discount">30%</span>
            <div className="img-wrapper">
              <img src={onion} alt="onion" />
            </div>
            <h3>Tomato</h3>
            <p className="price">
              <span className="old">$100.00</span> $70.00
            </p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={apple} alt="apple" />
            </div>
            <h3>Brocolli</h3>
            <p className="price">$120.00</p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={garlic} alt="garlic" />
            </div>
            <h3>Carrot</h3>
            <p className="price">$90.00</p>
            <div className="actions">
              <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>

          <div className="product-card">
            <div className="img-wrapper">
              <img src={chilli} alt="chilli" />
            </div>
            <h3>Juices</h3>
            <p className="price">$150.00</p>
            <div className="actions">
             <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
            </div>
          </div>
        </div>
       
<div className="pagination">

  <a href="#" className="page-link">1</a>
  <a href="#" className="page-link">2</a>
  <a href="#" className="page-link">3</a>
  <a href="#" className="page-link">4</a>
  <a href="#" className="page-link">5</a>
</div>

      </div>
      <Email/>
    </div>
  );
};

export default Shop;
