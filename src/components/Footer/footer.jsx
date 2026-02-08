import React from 'react'
import './footer.css'

const footer = () => {
  return (
    <footer className="footer">
        <div className="footer-top">
            <div className="footer-col brand">
                <h2 className="footerlogo">FreshBay</h2>
                <p>
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Veritatis ad nemo blanditiis nesciunt libero rem
                </p>
                <div className="contact">
                    <p>+92 306 9089531</p>
                    <p>support@muddasirmanzir.com</p>
                </div>
            </div>

            <div className="footer-col">
                <h3 className='space'>CATEGORIES</h3>
                <ul>
                    <li>Vegetable</li>
                    <li>Fruit</li>
                    <li>Food</li>
                    <li>Grocery</li>
                    <li>Daryfruit</li>
                </ul>
            </div>

            <div className="footer-col">
                <h3 className='space'>INFORMATION</h3>
                <ul>
                    <li>Special</li>
                    <li>New Product</li>
                    <li>Best Sellers</li>
                    <li>Our Stores</li>
                    <li>Contact</li>
                </ul>
            </div>

            <div className="footer-col newsletter">
                <h3>NEWSLETTER</h3>
                <p>sign up for our newsletter & promotions</p>
                <div className="subscribe">
                    <input type="email" placeholder="Email Here..." />
                    <button>SUBSCRIBE</button>
                </div>
            </div>
        </div>

        <hr />

        <div className="footer-bottom">
            <p>©2025 Designed by M.Tahir</p>

            <div className="social">
                <span><i className="fa-brands fa-facebook-f"></i></span>
                <span><i className="fa-brands fa-twitter"></i></span>
                <span><i className="fa-brands fa-instagram"></i></span>
                <span><i className="fa-brands fa-pinterest"></i></span>
            </div>

            <div className="links">
                <a href="#">About Us</a>
                <a href="#">Customer Service</a>
                <a href="#">Term & Condition</a>
            </div>
        </div>
    </footer>

  )
}

export default footer
