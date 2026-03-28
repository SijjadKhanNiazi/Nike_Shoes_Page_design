import React from 'react'

export const Navbar = () => {
  return (
    <>
    <div className="navbar">
            <div className="logo">
                <img src="images/brand_logo.png" alt="" className="logoImage" />
            </div>
            <div className="nav-btn">
                <ul>
                    <li className="menu">MENU</li>
                    <li className="location">LOCATION</li>
                    <li className="about">ABOUT</li>
                    <li className="contact">CONTACT</li>
                </ul>
            </div>
            <div className="login-btn">
                <button>LOGIN</button>
            </div>
        </div></>
  )
}

export default Navbar