import React from 'react'
import './Header.css';
import {FaPhoneAlt,FaEnvelope} from "react-icons/fa"; 
const Header = () => {
  return (
    <div className='header'>
        <div className='header-top'>
            <a href="#"><FaPhoneAlt/>+ 1235 2355 98</a>
        </div>
         <div className='header-top'>
            <a href="#"><FaEnvelope/>youremail@email.com</a>
        </div>
         <div className='header-top'>
          <p>3-5 Business days delivery & Free Returns</p>
        </div>
    </div>
  )
}

export default Header