import React, { useState, useEffect } from 'react'
import { saveProduct } from '../utils/auth'

export default function ProductForm({ product, onSaved, onCancel }) {
  const [form, setForm] = useState({ name:'', category:'Fruits', price:0, image:'', desc:'' })
  useEffect(()=> {
    if (product) setForm(product)
    else setForm({ name:'', category:'Fruits', price:0, image:'', desc:'' })
  }, [product])

  function change(e){ setForm({...form, [e.target.name]: e.target.value}) }
  function submit(e){
    e.preventDefault()
    if(!form.name) return alert('Name required')
    saveProduct({...form, price: Number(form.price)})
    onSaved && onSaved()
  }

  return (
    <form className="form" onSubmit={submit}>
      <input className="input" name="name" placeholder="Name" value={form.name} onChange={change} />
      <select className="input" name="category" value={form.category} onChange={change}>
        <option>Fruits</option>
        <option>Vegetables</option>
        <option>Other</option>
      </select>
      <input className="input" name="price" type="number" placeholder="Price" value={form.price} onChange={change} />
      <input className="input" name="image" placeholder="Image URL" value={form.image} onChange={change} />
      <textarea className="textarea" name="desc" placeholder="Description" value={form.desc} onChange={change} />
      <div className="actions">
        <button className="btn" type="submit">Save</button>
        <button type="button" className="btn secondary" onClick={()=>onCancel && onCancel()}>Cancel</button>
      </div>
    </form>
  )
}
