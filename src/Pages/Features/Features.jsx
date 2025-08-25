import React from 'react'
import alwaysfresh from '../../Assets/alwaysfresh.png';
import freeshipping from '../../Assets/freeshipping.png';
import support from '../../Assets/support.png';
import quality from '../../Assets/quality.png';
import './Features.css';

const Features = () => {
  return (
    <div className="features">
      <div className="feature-item">
        <img src={freeshipping} alt="Free Shipping" />
        <h4>Free Shipping</h4>
        <p>On order over $100</p>
      </div>
      <div className="feature-item">
        <img src={alwaysfresh} alt="Always Fresh" />
        <h4>Always Fresh</h4>
        <p>Product well package</p>
      </div>
      <div className="feature-item">
        <img src={quality} alt="Superior Quality" />
        <h4>Superior Quality</h4>
        <p>Quality Products</p>
      </div>
      <div className="feature-item">
        <img src={support} alt="Support" />
        <h4>Support</h4>
        <p>24/7 Support</p>
      </div>
    </div>
  )
}

export default Features
