import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [token, setToken] = useState(null) // Stores Auth Token
  const [isRegistering, setIsRegistering] = useState(false)
  
  // Login Form States
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // Shop States
  const [sweets, setSweets] = useState([])
  const [isAdmin, setIsAdmin] = useState(false)

  const API_URL = 'http://localhost:8081';

  // --- AUTH FUNCTIONS ---
  const handleAuth = (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? '/api/auth/register' : '/api/auth/login';
    
    fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
      if (isRegistering) {
        alert("Registration successful! Please login.");
        setIsRegistering(false);
      } else {
        if (data.token) {
          setToken(data.token); // Login Success!
        } else {
          alert("Login failed. Check credentials.");
        }
      }
    })
    .catch(err => alert("Error: " + err));
  }

  // --- SHOP FUNCTIONS (Only called if token exists) ---
  const fetchSweets = () => {
    fetch(`${API_URL}/api/sweets`)
      .then(res => res.json())
      .then(data => setSweets(data))
  }

  useEffect(() => {
    if (token) fetchSweets();
  }, [token])

  const handlePurchase = (id) => {
    fetch(`${API_URL}/api/sweets/${id}/purchase`, { method: 'POST' }).then(fetchSweets)
  }

  // --- RENDER ---
  if (!token) {
    return (
      <div className="container">
        <h1>🍬 Welcome to Sweet Shop</h1>
        <div className="card login-card">
          <h2>{isRegistering ? 'Register' : 'Login'}</h2>
          <form onSubmit={handleAuth}>
            <input 
              type="text" placeholder="Username" 
              value={username} onChange={e => setUsername(e.target.value)} required 
              style={{display: 'block', margin: '10px auto', padding: '8px'}}
            />
            <input 
              type="password" placeholder="Password" 
              value={password} onChange={e => setPassword(e.target.value)} required 
              style={{display: 'block', margin: '10px auto', padding: '8px'}}
            />
            <button type="submit">{isRegistering ? 'Sign Up' : 'Login'}</button>
          </form>
          <p onClick={() => setIsRegistering(!isRegistering)} style={{cursor: 'pointer', textDecoration: 'underline'}}>
            {isRegistering ? 'Already have an account? Login' : 'Need an account? Register'}
          </p>
        </div>
      </div>
    )
  }

  // If Token exists, show the Shop
  return (
    <div className="container">
      <header>
        <h1>🍬 Incubyte Sweet Shop</h1>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <label>
            <input type="checkbox" checked={isAdmin} onChange={e => setIsAdmin(e.target.checked)} /> Admin Mode
          </label>
          <button onClick={() => setToken(null)} style={{background:'#555'}}>Logout</button>
        </div>
      </header>

      <div className="grid">
        {sweets.map(sweet => (
          <div key={sweet.id} className="card">
            <h2>{sweet.name}</h2>
            <p className="price">₹{sweet.price}</p>
            <p>Stock: {sweet.quantity}</p>
            <button onClick={() => handlePurchase(sweet.id)} disabled={sweet.quantity === 0}>
              {sweet.quantity === 0 ? 'Out of Stock' : 'Buy Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App