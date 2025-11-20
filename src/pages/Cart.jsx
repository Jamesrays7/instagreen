import React, { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom";   // <-- IMPORTANT

function readCart(){
  return JSON.parse(localStorage.getItem('instagreen_cart') || '[]')
}
function saveCart(c){ localStorage.setItem('instagreen_cart', JSON.stringify(c)) }

export default function Cart() {
  const navigate = useNavigate();   // <-- IMPORTANT
  const [cart, setCart] = useState(readCart())

  useEffect(()=>{ saveCart(cart) },[cart])

  function inc(item){
    setCart(cart.map(c=>c.id===item.id?{...c, qty:c.qty+1}:c))
  }
  function dec(item){
    setCart(cart.map(c=>c.id===item.id?{...c, qty: Math.max(1, c.qty-1)}:c))
  }
  function removeItem(item){
    setCart(cart.filter(c=>c.id!==item.id))
  }

  const total = cart.reduce((s,i)=>s+i.qty*i.price, 0)

  /* ---------------------------------------------
     UPI PAYMENT — FRONTEND ONLY
     --------------------------------------------- */
  function handleUPIPay() {
    if (total <= 0) {
      alert("Your cart is empty!")
      return
    }

    const merchantUPI = "test@upi"

    const upiURL =
      `upi://pay?pa=${merchantUPI}` +
      `&pn=InstaGreen` +
      `&am=${total}` +
      `&cu=INR` +
      `&tn=Order%20Payment`

    window.location.href = upiURL
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <h2>Your Cart</h2>
          
        </div>
      </div>

      {cart.length===0 ? (
        <div className="card">Your cart is empty — add some fresh produce!</div>
      ) : (
        <>
          <table className="table">
            <thead>
              <tr>
                <th>Item</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map(i=>(
                <tr key={i.id}>
                  <td>
                    <div style={{fontWeight:700}}>{i.name}</div>
                    <div className="small">{i.category}</div>
                  </td>
                  <td>₹ {i.price}</td>
                  <td>
                    <div style={{display:'flex',gap:6,alignItems:'center'}}>
                      <button className="btn secondary" onClick={()=>dec(i)}>-</button>
                      <div style={{minWidth:24,textAlign:'center'}}>{i.qty}</div>
                      <button className="btn" onClick={()=>inc(i)}>+</button>
                    </div>
                  </td>
                  <td>₹ {i.price * i.qty}</td>
                  <td>
                    <button className="btn secondary" onClick={()=>removeItem(i)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{
            display:'flex',
            justifyContent:'space-between',
            marginTop:12,
            alignItems:'center'
          }}>
          
            <div style={{fontWeight:800, fontSize:18}}>Total: ₹ {total}</div>
          </div>

          {/* ------- CHECKOUT BUTTON ------- */}
          <div style={{marginTop: 20, textAlign:'right'}}>
            <button className="btn" onClick={() => navigate("/pay")}>
              Proceed to Payment
            </button>
          </div>
        </>
      )}
    </div>
  )
}
