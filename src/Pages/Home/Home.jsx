import React, { useState, useEffect } from 'react';
import Slider from "react-slick";
import fresh_fruit from '../../Assets/fresh_fruit.png';
import shop from '../../Assets/shop.png';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./Home.css";
import { FiMenu, FiShoppingCart, FiHeart } from "react-icons/fi";
import strawbery from '../../Assets/strawbery.png';
import dried from '../../Assets/dried.png';
import juics from '../../Assets/juics.png';
import pepper from '../../Assets/pepper.png';
import beans from '../../Assets/beans.png';
import cabbage from '../../Assets/cabbage.png';
import brocolli from '../../Assets/brocolli.png';
import carrot from '../../Assets/carrot.png';
import juices from '../../Assets/juices.png';
import tomato from '../../Assets/tomato.png';
import spinach from '../../Assets/spinach.png'; 
import Features from '../Features/Features';
import adobe from '../../Assets/adobe.png';
import android from '../../Assets/android.png';
import google from '../../Assets/google.png';
import java from '../../Assets/java.png';
import microsoft from '../../Assets/microsoft.png';
import Email from '../Email/Email';
import Customer from '../Customer/Customer';
import bg1 from '../../Assets/bg_1.png';
const Home = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: true
  };

  const [timeLeft, setTimeLeft] = useState({
    days: 1,
    hours: 12,
    minutes: 30,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div className="slide">
          <img src={fresh_fruit} alt="Fresh Fruits" className="slide-img" />
          <div className="slide-text">
            <h2>we serve Fresh Vegetables and Fruits</h2>
            <p>we Deliver Organic Vegetables and Fruits </p>
            <button className="slide-btn">View Detail</button>
          </div>
        </div>

        <div className="slide">
          <img src={bg1} alt="Vegetables" className="slide-img" />
          <div className="slide-text">
            <h2>100% Fresh and Organic Foods</h2>
            <p>we Deliver Organic Vegetables and Fruits </p>
            <button className="slide-btn">View Detail</button>
          </div>
        </div>
      </Slider>
      <Features/>
      <div className="image-grid">
        
        <div className="row">
          <div className="item">
            <div className="img-box">
              <img src={bg1} alt="Vegetables" />
              <span className="caption">Vegetables</span>
            </div>
          </div>

          <div className="item text-box">
            <h6>Vegetables</h6>
            <p>Protect the health of every home</p>
            <a href="#" className="shop-btn">Shop now</a>
          </div>

          <div className="item">
            <div className="img-box">
              <img src={juics} alt="Juices" />
              <span className="caption">Juices</span>
            </div>
          </div>
        </div>

       
        <div className="row">
          <div className="item">
            <div className="img-box">
              <img src={strawbery} alt="Strawberry" />
              <span className="caption">Strawberry</span>
            </div>
          </div>
          <div className="item">
            <div className="img-box">
              <img src={shop} alt="Vegetables" />
            </div>
          </div>
          <div className="item">
            <div className="img-box">
              <img src={dried} alt="Dried" />
              <span className="caption">Dried</span>
            </div>
          </div>
        </div>
      </div> 

      
      <div className="featured-products">
        <h2 className="section-title">Featured Products</h2>
        <h3 className="section-subtitle">Our Products</h3>
        <p className="section-desc">
          Far far away, behind the word mountains, far from the countries
          Vokalia and Consonantia
        </p>

        <div className="product-grid">
          <div className="row">
            <div className="product-card">
              <span className="discount">30%</span>
              <div className="img-wrapper">
                <img src={pepper} alt="Bell Pepper" />
              </div>
              <p>Bell Pepper</p>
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
              <p>Strawberry</p>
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
              <p>Green Beans</p>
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
              <p>Purple Cabbage</p>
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
              <p>Tomato</p>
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
              <p>Brocolli</p>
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
              <p>Carrot</p>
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
              <p>Juices</p>
              <p className="price">$150.00</p>
              <div className="actions">
               <a href="#"><FiMenu/></a>
              <a href="#"><FiShoppingCart/></a>
              <a href="#"><FiHeart/></a>
              </div>
            </div>
          </div>
        </div>
      </div>

     
       <div className="deal-section">
      <div className="deal-container">
        <div className="deal-image">
          <img src={spinach} alt="Deal of the day" />
        </div>
        <div className="deal-content">
          <p className="deal-subtitle">Best Price For You</p>
          <h2 className="deal-title">Deal of the day</h2>
          <p className="deal-desc">
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia
          </p>
          <h3 className="deal-product">Spinach</h3>
          <p className="deal-price">
            <span className="old-price">$10</span> now <span>$5</span> only
          </p>

          <div className="deal-timer">
            <div>
              <h4>{timeLeft.days}</h4>
              <span>Days</span>
            </div>
            <div>
              <h4>{timeLeft.hours}</h4>
              <span>Hours</span>
            </div>
            <div>
              <h4>{timeLeft.minutes}</h4>
              <span>Minutes</span>
            </div>
            <div>
              <h4>{timeLeft.seconds}</h4>
              <span>Seconds</span>
            </div>
          </div>
        </div>
      </div>
    </div>
          <div className="brands-container">
      <div className="brands-row">
        <img src={microsoft} alt="Microsoft" />
        <img src={android} alt="Android" />
        <img src={java} alt="Java" />
        <img src={google} alt="Google" />
        <img src={adobe} alt="Adobe" />
      </div>
    </div>
    <Customer/>
       <Email/>
    </div> 
  );
};

export default Home;
