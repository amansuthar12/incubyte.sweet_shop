import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // Auth State
  const [token, setToken] = useState(null)
  const [role, setRole] = useState('')
  const [userId, setUserId] = useState(null)
  
  // View State: 'dashboard' or 'profile'
  const [currentView, setCurrentView] = useState('dashboard')
  const [isRegistering, setIsRegistering] = useState(false)
  
  // Forms
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [selectedRole, setSelectedRole] = useState('USER')

  // Data
  const [sweets, setSweets] = useState([])
  const API_URL = 'http://localhost:8081';

  // --- AUTH ---
  const handleAuth = (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? '/api/auth/register' : '/api/auth/login';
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
        alert("Success! Please login.");
        setIsRegistering(false);
      } else {
        if (data.token) {
          setToken(data.token);
          setRole(data.role || 'USER');
          setUserId(data.userId); // Save ID for profile editing
        } else {
          alert("Login failed.");
        }
      }
    })
    .catch(err => alert("Error: " + err));
  }

  // --- PROFILE UPDATE ---
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    fetch(`${API_URL}/api/auth/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }) // Sending new values
    })
    .then(res => res.json())
    .then(() => {
      alert("Profile Updated Successfully!");
      setCurrentView('dashboard'); // Go back to shop
    })
  }

  // --- SHOP ACTIONS ---
  const fetchSweets = () => fetch(`${API_URL}/api/sweets`).then(res => res.json()).then(setSweets)
  useEffect(() => { if (token) fetchSweets(); }, [token, currentView])

  const handlePurchase = (id) => fetch(`${API_URL}/api/sweets/${id}/purchase`, { method: 'POST' }).then(fetchSweets)
  
  const handleRestock = (id) => {
    const amount = prompt("Add stock:", "10");
    if (amount) fetch(`${API_URL}/api/sweets/${id}/restock`, {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: amount
    }).then(fetchSweets)
  }

  const handleDelete = (id) => {
    if (confirm("Delete?")) fetch(`${API_URL}/api/sweets/${id}`, { method: 'DELETE' }).then(fetchSweets)
  }

  // --- RENDER LOGIN (CENTERED) ---
  if (!token) {
    return (
      <div className="login-container">
        <div className="login-card">
          <h1>{isRegistering ? 'Join Us' : 'Welcome Back'}</h1>
          <form onSubmit={handleAuth}>
            <input type="text" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
            
            {isRegistering && (
              <div className="role-select">
                <label><input type="radio" name="role" value="USER" checked={selectedRole==='USER'} onChange={e=>setSelectedRole(e.target.value)}/> <span>User</span></label>
                <label><input type="radio" name="role" value="ADMIN" checked={selectedRole==='ADMIN'} onChange={e=>setSelectedRole(e.target.value)}/> <span>Admin</span></label>
              </div>
            )}
            
            <button type="submit">{isRegistering ? 'Sign Up' : 'Login'}</button>
          </form>
          <p onClick={() => setIsRegistering(!isRegistering)} style={{cursor:'pointer', color:'var(--secondary)', marginTop:'20px'}}>
            {isRegistering ? 'Already have an account? Login' : 'Create an account'}
          </p>
        </div>
      </div>
    )
  }

  // --- RENDER APP (DASHBOARD OR PROFILE) ---
  return (
    <div className="container">
      <header>
        <h1>🍬 Incubyte Sweet Shop</h1>
        <div style={{display:'flex', gap:'15px', alignItems:'center'}}>
          {/* Minimalist Badge */}
          <span className="role-badge">{role}</span>
          
          {/* Navigation */}
          <button className="nav-btn" onClick={() => setCurrentView('dashboard')}>Shop</button>
          <button className="nav-btn" onClick={() => setCurrentView('profile')}>Profile</button>
          <button className="nav-btn logout" onClick={() => setToken(null)}>Logout</button>
        </div>
      </header>

      {currentView === 'profile' ? (
        <div className="profile-view">
           <h2>Edit Profile</h2>
           <form onSubmit={handleProfileUpdate} className="login-card" style={{margin:'0 auto'}}>
             <label style={{textAlign:'left', display:'block', marginBottom:'5px', color:'#aaa'}}>Update Username</label>
             <input type="text" placeholder="New Username" value={username} onChange={e=>setUsername(e.target.value)} />
             
             <label style={{textAlign:'left', display:'block', marginBottom:'5px', color:'#aaa'}}>Update Password</label>
             <input type="password" placeholder="New Password" value={password} onChange={e=>setPassword(e.target.value)} />
             
             <button type="submit">Save Changes</button>
             <button type="button" onClick={()=>setCurrentView('dashboard')} style={{background:'transparent', border:'1px solid #555', marginTop:'10px'}}>Cancel</button>
           </form>
        </div>
      ) : (
        <div className="grid">
          {sweets.map(sweet => (
            <div key={sweet.id} className="card">
              <h2>{sweet.name}</h2>
              <p className="price">₹{sweet.price}</p>
              <p style={{color: sweet.quantity<3 ? 'var(--error)' : 'var(--text-med)'}}>Stock: {sweet.quantity}</p>
              <button onClick={() => handlePurchase(sweet.id)} disabled={sweet.quantity===0}>{sweet.quantity===0?'Out of Stock':'Buy Now'}</button>
              {role === 'ADMIN' && (
                <div className="admin-actions">
                  <button className="btn-restock" onClick={() => handleRestock(sweet.id)}>Restock</button>
                  <button className="btn-delete" onClick={() => handleDelete(sweet.id)}>Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App