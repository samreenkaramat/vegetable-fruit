import React from 'react'
import './Email.css'

const Email = () => {
  return (
    <div className="email">
  <div className="email-container">
    <div className="email-text">
      <h2>Subscribe to our Newsletter</h2>
      <p>Get e-mail updates about our latest shops and special offers</p>
    </div>
    <div className="email-input">
      <input type="email" placeholder="Enter your email" />
      <button>Subscribe</button>
    </div>
  </div>
</div>

   
  )
}

export default Email
