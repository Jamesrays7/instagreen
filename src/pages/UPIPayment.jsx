import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './UPIpayment.css' 

export default function UPIPayment() {
  const navigate = useNavigate();
  const total = JSON.parse(localStorage.getItem("instagreen_cart") || "[]")
    .reduce((s, i) => s + i.qty * i.price, 0);

  const [success, setSuccess] = useState(false);

  const merchantUPI = "test@upi";

  const upiURL =
    `upi://pay?pa=${merchantUPI}` +
    `&pn=InstaGreen` +
    `&am=${total}` +
    `&cu=INR` +
    `&tn=Order%20Payment`;

  function openPaymentApp() {
    window.location.href = upiURL;

    // After a small delay, show fake success screen
    setTimeout(() => {
      setSuccess(true);
      localStorage.setItem("instagreen_cart", "[]");
    }, 3000);
  }

  return (
    <div className="upi-page">

      {!success ? (
        <div className="upi-box">

          <h2>UPI Payment</h2>
          <p className="upi-sub">Secure & instant payment through your UPI app.</p>

          <div className="upi-amount">
            <div>Total Amount</div>
            <h1>₹ {total}</h1>
          </div>

          <div className="upi-apps">
            <h3>Select UPI App</h3>

            <div className="upi-app-grid">
              <div className="upi-app-card" onClick={openPaymentApp}>
                <img src="https://play-lh.googleusercontent.com/HArtbyi53u0jnqhnnxkQnMx9dHOERNcprZyKnInd2nrfM7Wd9ivMNTiz7IJP6-mSpwk" />
                <p>Google Pay</p>
              </div>

              <div className="upi-app-card" onClick={openPaymentApp}>
                <img src="https://play-lh.googleusercontent.com/6iyA2zVz5PyyMjK5SIxdUhrb7oh9cYVXJ93q6DZkmx07Er1o90PXYeo6mzL4VC2Gj9s=w240-h480-rw" />
                <p>PhonePe</p>
              </div>

              <div className="upi-app-card" onClick={openPaymentApp}>
                <img src="https://play-lh.googleusercontent.com/WDGsMRuVENnZPEpV4DEaXw12qtMY3em85xpmZqcXzeh0iT_eXFtAU9VUj-Z7xNQQd5DMqrkKSs9D0qbI1rlt=w240-h480-rw" />
                <p>Paytm</p>
              </div>

              <div className="upi-app-card" onClick={openPaymentApp}>
                <img src="https://www.uxdt.nic.in/wp-content/uploads/2020/06/BHIM_Preview.png?x43787" />
                <p>BHIM</p>
              </div>
            </div>
          </div>

          <button className="upi-pay-btn" onClick={openPaymentApp}>
            Pay ₹{total}
          </button>

          <button className="upi-back-btn" onClick={() => navigate("/cart")}>
            ← Back to Cart
          </button>
        </div>

      ) : (
        <div className="upi-success">
          <img src="https://cdn-icons-png.flaticon.com/512/845/845646.png" alt="success"/>
          <h2>Payment Successful</h2>
          <p>Your order has been placed successfully!</p>

          <button className="upi-home-btn" onClick={() => navigate("/")}>
            Go to Store
          </button>
        </div>
      )}
    </div>
  );
}
