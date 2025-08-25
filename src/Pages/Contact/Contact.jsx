import React from 'react';
import './Contact.css';
import { MdErrorOutline } from 'react-icons/md';
import bg1 from '../../Assets/bg_1.png';

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="shop-header-image">
        <img src={bg1} alt="Shop Header" />
        <div className="overlay-text">
          <p>Home Contact </p>
          <h1>Contact</h1>
        </div>
      </div>


      <div className="info-boxes">
        <div className="info-box">
          <h3>
            Address: 198 West 21th<br />
            Street, Suite 721 New York<br />
            NY 10016
          </h3>
        </div>
        <div className="info-box">
          <h3>Phone:</h3><p>+1235 2355 98</p>
        </div>
        <div className="info-box">
          <h3>Email:</h3><p>info@yoursite.com</p>
        </div>
        <div className="info-box">
          <h3>Website:</h3><p>yoursite.com</p>
        </div>
      </div>

      
      <div className="form-map-container">
       
        <div className="map-box">
          <div className="map-error">
             <MdErrorOutline className="map-error-icon" />
            Oops! Something went wrong.<br />
            This page didn't load Google Maps correctly. See the JavaScript console for technical details.
          </div>
        </div>

        
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>

    </div>
  )
}

export default Contact;
