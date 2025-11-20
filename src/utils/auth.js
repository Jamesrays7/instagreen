// simple mock auth using localStorage
const LS_KEY = 'instagreen_auth'
const USERS_KEY = 'instagreen_users'
const PRODUCTS_KEY = 'instagreen_products'

// seed admin & demo user
function seed() {
  if (!localStorage.getItem(USERS_KEY)) {
    const users = [
      { id: 'u-admin', name: 'Admin', email: 'admin@instagreen.com', password: 'admin123', role: 'admin' },
      { id: 'u-demo', name: 'Demo User', email: 'user@instagreen.com', password: 'user123', role: 'user' }
    ]
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }
}

export function initApp(seedProducts) {
  seed()
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(seedProducts || []))
  }
}

export function getUsers(){
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

export function registerUser({name,email,password}){
  const users = getUsers()
  if (users.find(u=>u.email===email)) {
    throw new Error('Email already registered')
  }
  const newUser = { id: 'u-' + Date.now(), name, email, password, role: 'user' }
  users.push(newUser)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  return newUser
}

export function login({email,password}) {
  const users = getUsers()
  const u = users.find(user => user.email === email && user.password === password)
  if (!u) throw new Error('Invalid credentials')
  const token = { id: u.id, name: u.name, email: u.email, role: u.role }
  localStorage.setItem(LS_KEY, JSON.stringify(token))
  return token
}

export function logout(){
  localStorage.removeItem(LS_KEY)
}

export function currentUser(){
  return JSON.parse(localStorage.getItem(LS_KEY) || 'null')
}

/* Products API (mock) */
export function getProducts(){
  return JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]')
}

export function getProductById(id){
  return getProducts().find(p=>p.id===id) || null
}

export function saveProduct(product){
  const ps = getProducts()
  if (!product.id) {
    product.id = 'p-' + Date.now()
    ps.push(product)
  } else {
    const idx = ps.findIndex(p=>p.id===product.id)
    if (idx === -1) throw new Error('Product not found')
    ps[idx] = product
  }
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(ps))
  return product
}

export function deleteProduct(id){
  let ps = getProducts()
  ps = ps.filter(p=>p.id!==id)
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(ps))
}
