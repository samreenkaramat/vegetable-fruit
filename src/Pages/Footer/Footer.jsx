import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaArrowUp,FaHeart } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="back-to-top-wrapper">
      <a href="#top" className="back-to-top"><FaArrowUp/></a>
      </div>
      <div className="footer-top">
        <div className="footer-column">
          <h1>Vegefoods</h1>
          <p>
            Far far away, behind the word<br></br> mountains, 
            far from the <br></br>countries Vokalia and <br></br> Consonantia.
          </p>
          <div className="social-media">
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
        <div className="footer-column">
          <h1>Menu</h1>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Journal</a>
          <a href="#">Contact Us</a>
        </div>

        <div className="footer-column">
          <h1>Help</h1>
          <a href="#">Shipping Information</a>
          <a href="#">Returns & Exchange</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Privacy Policy</a>
          <a href="#">FAQs</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-column">
          <h1>Have a Questions?</h1>
          <p><FaMapMarkerAlt /> 203 Fake St. Mountain View, San Francisco, California, USA</p>
          <a href="#"><FaPhoneAlt /> +2 392 3929 210</a>
          <a href="#"><FaEnvelope /> info@yourdomain.com</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Copyright ©2025 All rights reserved | This template is made with <FaHeart/> by <a href="https://colorlib.com/?_gl=1*1tqplow*_ga*MTUyMzcwNDkxOS4xNzU0MjgzMDIx*_ga_SEKJ4E9T4H*czE3NTYwOTYxNzEkbzUzJGcxJHQxNzU2MDk3ODQwJGo1NSRsMCRoMA.." className="colorlib">Colorlib</a>
        </p>
      </div>
    </div>
  )
}

export default Footer;
