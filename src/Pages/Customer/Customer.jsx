import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "./Customer.css";

import person1 from "../../Assets/person1.png";
import person2 from "../../Assets/person2.png";
import person3 from "../../Assets/person3.png";
import person4 from "../../Assets/person4.png";

const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 800,
    slidesToShow: 3,   
    slidesToScroll: 1, 
    arrows: false
  };

  return (
    <section className="testimonials">
      <div className="container">
        
      
        <div className="testimonials-header">
          <p className="subtitle">Testimony</p>
          <h2 className="section-title">Our satisfied customer says</h2>
          <p className="section-desc">
            Far far away, behind the word mountains, far from the countries Vokalia 
            and Consonantia, there live the blind texts. Separated they live in 
            Bookmarksgrove right at the coast of the Semantics.
          </p>
        </div>

       
        <Slider {...settings}>
          
          <div className="testimonial-item">
            <img src={person1} alt="Customer 1" className="customer-img" />
            <p className="review">
              "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia."
            </p>
            <h4 className="customer-name">Garreth Smith</h4>
            <span className="customer-role">Customer</span>
          </div>

          <div className="testimonial-item">
            <img src={person2} alt="Customer 2" className="customer-img" />
            <p className="review">
              "Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean."
            </p>
            <h4 className="customer-name">John Doe</h4>
            <span className="customer-role">Customer</span>
          </div>

          <div className="testimonial-item">
            <img src={person3} alt="Customer 3" className="customer-img" />
            <p className="review">
              "A small river named Duden flows by their place and supplies it with the necessary regelialia."
            </p>
            <h4 className="customer-name">Jane Smith</h4>
            <span className="customer-role">Customer</span>
          </div>

          <div className="testimonial-item">
            <img src={person4} alt="Customer 4" className="customer-img" />
            <p className="review">
              "Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life."
            </p>
            <h4 className="customer-name">Mary Johnson</h4>
            <span className="customer-role">Customer</span>
          </div>

        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;
