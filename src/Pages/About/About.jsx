import React, { useState } from 'react';
import './About.css';
import bg1 from '../../Assets/bg_1.png';
import spinach from '../../Assets/spinach.png';
import about from '../../Assets/about.png';
import CountUp from 'react-countup';
import Email from '../Email/Email';
import Customer from '../Customer/Customer';
import Features from '../Features/Features';

const About = () => {
  const [playVideo, setPlayVideo] = useState(false);

  return (
    <div className="about-container">
      <div className="shop-header-image">
        <img src={bg1} alt="Shop Header" />
        <div className="overlay-text">
          <p>Home About Us</p>
          <h1>About Us</h1>
        </div>
      </div>

      <div className="video-text-section">
        <div className="video-left">
          <div className="video-placeholder" onClick={() => setPlayVideo(true)}>
            <img src={about} alt="Video Thumbnail" />
            <div className="play-button">&#9658;</div>
          </div>
        </div>
        <div className="text-right">
          <h2>Welcome to Vegefoods an eCommerce website</h2>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
            Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.
          </p>
          <p>
            But nothing the copy said could convince her and so it didn't take long until a few insidious Copy Writers ambushed her,
            made her drunk with Longe and Parole and dragged her into their agency, where they abused her for their.
          </p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
      </div>

      
      <Email />

      
      <div className="counter-image-container">
        <img src={spinach} alt="Spinach" className="spinach-img" />
        <div className="counter-overlay">
          <div className="counter">
            <h2><CountUp start={0} end={10000} duration={3} separator="," /></h2>
            <p>Happy Customers</p>
          </div>
          <div className="counter">
            <h2><CountUp start={0} end={100} duration={3} /></h2>
            <p>Branches</p>
          </div>
          <div className="counter">
            <h2><CountUp start={0} end={1000} duration={3} separator="," /></h2>
            <p>Partners</p>
          </div>
          <div className="counter">
            <h2><CountUp start={0} end={100} duration={3} /></h2>
            <p>Awards</p>
          </div>
        </div>
      </div>
      <Customer/>
      <div className='feature'><Features/></div>
      


      {playVideo && (
        <div className="video-modal" onClick={() => setPlayVideo(false)}>
          <iframe
            src="https://player.vimeo.com/video/45830194?autoplay=1"
           
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title="Vegefoods Video"
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default About;
