import React from 'react'

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <div style={{fontWeight:700}}>{product.name}</div>
          <div className="small">{product.category}</div>
        </div>
        <div className="price">₹ {product.price}</div>
      </div>
      <div className="small">{product.desc}</div>
      <div style={{display:'flex', justifyContent:'space-between', marginTop:6}}>
        <button className="btn" onClick={()=>onAdd(product)}>Add</button>
      </div>
    </div>
  )
}
