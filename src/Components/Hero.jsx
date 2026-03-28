import React from 'react'

export const Hero = () => {
  return (
    <>
    <div className="hero">
                <div className="left">
                    <div className="hero-text">
                        <h1>YOUR FEET DESERVE THE BEST</h1>
                    </div>
                    <div className="hero-description">
                        <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES</p>
                    </div>

                    <div className="hero-btn">
                        <button className="shop-now">Shop Now</button>
                        <button className="category">Category</button>
                    </div>

                    <div className="avail">
                        <p className="text">Also available on</p>
                    </div>
                    <div className="shoping-logos">
                        <img src="images/flipkart.png" alt="" className="flipcart" />
                        <img src="images/amazon.png" alt="" className="amazon" />
                    </div>
                </div>
                <div className="right">
                    <img src="images/shoe_image.png" alt="" className="hero-image" />
                </div>
            </div></>
  )
}

export default Hero