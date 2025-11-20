import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, registerUser, currentUser } from '../utils/auth'

export default function Login() {
  const navigate = useNavigate()
  const [isRegister, setIsRegister] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [err, setErr] = useState('')

  React.useEffect(()=>{
    if (currentUser()) navigate('/')
  },[])

  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }

  function handleSubmit(e){
    e.preventDefault()
    setErr('')
    try {
      if (isRegister){
        if(!form.name) throw new Error('Enter name')
        const newUser = registerUser({ name: form.name, email: form.email, password: form.password })
        login({ email: newUser.email, password: newUser.password })
        navigate('/')
      } else {
        const tok = login({ email: form.email, password: form.password })
        navigate(tok.role === 'admin' ? '/admin' : '/')
      }
    } catch (error) {
      setErr(error.message || 'Error')
    }
  }

  return (
    <>
      {/* Background hero with centered login */}
      <div className="login-bg">
        <div className="login-inner">
          <div className="login-card container" style={{maxWidth: 'unset'}}>
            <div className="header">
              <div>
                <h2>{isRegister ? 'Create an account' : 'Welcome back'}</h2>
                <div className="small">{isRegister ? 'Create an account to start shopping fresh!' : 'Login to continue shopping fresh!'}</div>
              </div>
            </div>

            <form className="form" onSubmit={handleSubmit}>
              {isRegister && (
                <input className="input" name="name" placeholder="Full name" value={form.name} onChange={handleChange} />
              )}
              <input className="input" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
              <input className="input" type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />

              <div className="actions">
                <button className="btn" type="submit">{isRegister ? 'Register & Enter' : 'Login'}</button>
                <button type="button" className="btn secondary" onClick={()=>setIsRegister(s=>!s)}>
                  {isRegister ? 'Have an account? Login' : 'No account? Register'}
                </button>
              </div>

              {err && <div style={{color:'var(--danger)', marginTop:8}}>{err}</div>}

              <div className="small" style={{marginTop:10}}>
                Demo admin: admin@instagreen.com / admin123
                <br/>
                Demo user: user@instagreen.com / user123
              </div>
            </form>
          </div>
        </div>
      </div>

    <section className="about-section">
  <div className="about-container">
    <h2 className="about-title">Why Choose InstaGreen? 🌿</h2>
    <p className="about-sub">
      We deliver the freshest vegetables and fruits directly from local farms to your home.
      Healthy living starts with eating fresh — and we're here to make that easy.
    </p>

    <div className="about-features">

  <div className="feature-card">
    <div className="feature-img-wrapper">
      <img
        src="https://media.istockphoto.com/id/1644584475/photo/fresh-farm-harvested-vegetables-in-wicker-basket.jpg?s=612x612&w=0&k=20&c=C_ceDrToPJQJ2pJDYCFxwmmrp2BmjO3Or42lEVUrE-E="
        alt="Farm Fresh Produce"
        className="feature-img"
      />
    </div>
    <div className="feature-title">Farm Fresh Produce</div>
    <p className="feature-text">
      Sourced daily from trusted local farmers for maximum freshness & nutrition.
    </p>
  </div>

  <div className="feature-card">
    <div className="feature-img-wrapper">
      <img
        src="https://m.economictimes.com/thumb/msid-121635403,width-1200,height-900,resizemode-4,imgsize-58588/story-thumb-template-fast-delivery.jpg"
        alt="Fast Delivery"
        className="feature-img"
      />
    </div>
    <div className="feature-title">Fast Delivery</div>
    <p className="feature-text">
      Same-day delivery ensures you always get crisp, healthy produce.
    </p>
  </div>

  <div className="feature-card">
    <div className="feature-img-wrapper">
      <img
        src="https://lussopack.com/wp-content/uploads/2025/10/9SustainablePackaging02.webp"
        alt="Eco Friendly"
        className="feature-img"
      />
    </div>
    <div className="feature-title">Eco-Friendly</div>
    <p className="feature-text">
      Sustainable packaging and processes that protect our environment.
    </p>
  </div>

</div>

  </div>
</section>

    </>
  )
}
