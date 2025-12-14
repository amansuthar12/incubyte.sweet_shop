import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [token, setToken] = useState(null)
  const [role, setRole] = useState('') // Stores 'ADMIN' or 'USER'
  const [isRegistering, setIsRegistering] = useState(false)
  
  // Form States
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('USER') // Default register role

  // Shop Data
  const [sweets, setSweets] = useState([])
  const API_URL = 'http://localhost:8081';

  // --- AUTH LOGIC ---
  const handleAuth = (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? '/api/auth/register' : '/api/auth/login';
    
    // If registering, send the role. If logging in, just send credentials.
    const payload = isRegistering 
      ? { username, password, role: selectedRole }
      : { username, password };

    fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
      if (isRegistering) {
        alert("Registration successful! Please login.");
        setIsRegistering(false);
      } else {
        if (data.token) {
          setToken(data.token);
          setRole(data.role || 'USER'); // Save the role from backend
        } else {
          alert("Login failed. Check credentials.");
        }
      }
    })
    .catch(err => alert("Error: " + err));
  }

  // --- SHOP LOGIC ---
  const fetchSweets = () => {
    fetch(`${API_URL}/api/sweets`).then(res => res.json()).then(setSweets)
  }

  useEffect(() => { if (token) fetchSweets(); }, [token])

  const handlePurchase = (id) => {
    fetch(`${API_URL}/api/sweets/${id}/purchase`, { method: 'POST' }).then(fetchSweets)
  }

  const handleRestock = (id) => {
    const amount = prompt("Amount to restock:", "10");
    if (amount) fetch(`${API_URL}/api/sweets/${id}/restock`, {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: amount
    }).then(fetchSweets)
  }

  const handleDelete = (id) => {
    if (confirm("Delete this sweet?")) {
      fetch(`${API_URL}/api/sweets/${id}`, { method: 'DELETE' }).then(fetchSweets)
    }
  }

  // --- RENDER: LOGIN SCREEN ---
  if (!token) {
    return (
      <div className="container">
        <h1>🍬 Sweet Shop Auth</h1>
        <div className="card login-card" style={{maxWidth:'400px', margin:'0 auto'}}>
          <h2>{isRegistering ? 'Register New User' : 'Login'}</h2>
          
          <form onSubmit={handleAuth}>
            <input type="text" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required style={{display:'block', width:'90%', margin:'10px auto', padding:'10px'}}/>
            <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required style={{display:'block', width:'90%', margin:'10px auto', padding:'10px'}}/>
            
            {/* Role Selection (Only visible during Registration) */}
            {isRegistering && (
              <div style={{margin: '15px 0', textAlign: 'center'}}>
                <label style={{marginRight: '15px'}}>
                  <input type="radio" name="role" value="USER" checked={selectedRole === 'USER'} onChange={e => setSelectedRole(e.target.value)} /> User
                </label>
                <label>
                  <input type="radio" name="role" value="ADMIN" checked={selectedRole === 'ADMIN'} onChange={e => setSelectedRole(e.target.value)} /> Admin
                </label>
              </div>
            )}

            <button type="submit" style={{width:'100%', padding:'10px'}}>{isRegistering ? 'Register' : 'Login'}</button>
          </form>
          
          <p onClick={() => setIsRegistering(!isRegistering)} style={{cursor:'pointer', textDecoration:'underline', marginTop:'15px'}}>
            {isRegistering ? 'Have an account? Login' : 'Create an account'}
          </p>
        </div>
      </div>
    )
  }

  // --- RENDER: DASHBOARD ---
  return (
    <div className="container">
      <header>
        <h1>🍬 Sweet Shop Dashboard</h1>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', background:'#333', padding:'10px', borderRadius:'8px'}}>
          <span style={{color:'white'}}>Logged in as: <strong>{role}</strong></span>
          <button onClick={() => {setToken(null); setRole('')}} style={{background:'#555', padding:'5px 15px'}}>Logout</button>
        </div>
      </header>

      <div className="grid">
        {sweets.map(sweet => (
          <div key={sweet.id} className="card">
            <h2>{sweet.name}</h2>
            <p className="price">₹{sweet.price}</p>
            <p>Stock: {sweet.quantity}</p>
            
            {/* Standard User Button */}
            <button onClick={() => handlePurchase(sweet.id)} disabled={sweet.quantity===0} style={{width:'100%', marginBottom:'10px'}}>
              {sweet.quantity===0 ? 'Out of Stock' : 'Buy Now'}
            </button>

            {/* Admin Controls (Only if logged in as ADMIN) */}
            {role === 'ADMIN' && (
              <div style={{display:'flex', gap:'5px'}}>
                <button onClick={() => handleRestock(sweet.id)} style={{backgroundColor:'#ff9800', flex:1}}>Restock</button>
                <button onClick={() => handleDelete(sweet.id)} style={{backgroundColor:'#f44336', flex:1}}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App