import React from "react";

export default function Footer() {
    return (
        <footer className="footer">
          

            <div className="footer-container">

                {/* Column 1 */}
                <div className="footer-col">
                    <h3 className="footer-title">InstaGreen </h3>
                    <p className="footer-text">
                        Fresh fruits and vegetables delivered with care. Straight from local farms to your doorstep.
                    </p>

               
                </div>

                {/* Column 2 */}
                <div className="footer-col">
                    <h4 className="footer-heading">Useful Links</h4>
                    <ul className="footer-list">
                        <li><a href="/">Home</a></li>
                        <li><a href="/cart">Cart</a></li>
                        <li><a href="/login">Login</a></li>
                    </ul>
                </div>

                {/* Column 3 */}
                <div className="footer-col">
                    <h4 className="footer-heading">Contact Us</h4>
                    <ul className="footer-list">
                        <li> +91 98765 43210</li>
                        <li> support@instagreen.com</li>
                       
                    </ul>
                </div>

                {/* Column 4 — Newsletter */}
                <div className="footer-col">
                    <h4 className="footer-heading">Join Our Newsletter</h4>
                    <p className="footer-text small">Stay updated with offers & fresh arrivals!</p>

                    <form className="footer-newsletter">
                        <input type="email" placeholder="Your email address" />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>
            </div>

            {/* Payments section */}
            <div className="payment-strip">

                <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" />
            </div>

            <div className="footer-bottom">
                © {new Date().getFullYear()} InstaGreen. All Rights Reserved.
            </div>
        </footer>
    );
}
