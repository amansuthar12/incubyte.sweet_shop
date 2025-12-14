import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [sweets, setSweets] = useState([])
  const [isAdmin, setIsAdmin] = useState(false) // Admin Toggle
  const API_URL = 'http://localhost:8081/api/sweets';

  const fetchSweets = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setSweets(data))
      .catch(err => console.error("Error fetching sweets:", err))
  }

  useEffect(() => { fetchSweets() }, [])

  // Purchase Logic
  const handlePurchase = (id) => {
    fetch(`${API_URL}/${id}/purchase`, { method: 'POST' })
      .then(() => fetchSweets())
  }

  // Admin: Restock Logic 
  const handleRestock = (id) => {
    const amount = prompt("How many to add?", "10");
    if (amount) {
      fetch(`${API_URL}/${id}/restock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: amount
      }).then(() => fetchSweets())
    }
  }

  // Admin: Delete Logic 
  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this sweet?")) {
      fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(() => fetchSweets())
    }
  }

  return (
    <div className="container">
      <header>
        <h1>🍬 Incubyte Sweet Shop</h1>
        <label className="admin-toggle">
          <input 
            type="checkbox" 
            checked={isAdmin} 
            onChange={e => setIsAdmin(e.target.checked)} 
          />
          Enable Admin Mode
        </label>
      </header>

      <div className="grid">
        {sweets.map(sweet => (
          <div key={sweet.id} className="card">
            <h2>{sweet.name}</h2>
            <p className="price">₹{sweet.price}</p>
            <p style={{color: sweet.quantity < 3 ? 'orange' : 'white'}}>
              Stock: {sweet.quantity}
            </p>

            {/* Standard User Button */}
            <button 
              onClick={() => handlePurchase(sweet.id)}
              disabled={sweet.quantity === 0}
              className="btn-buy"
            >
              {sweet.quantity === 0 ? 'Out of Stock' : 'Buy Now'}
            </button>

            {/* Admin Buttons (Only visible if Admin Mode is enabled) */}
            {isAdmin && (
              <div className="admin-actions">
                <button onClick={() => handleRestock(sweet.id)} className="btn-restock">
                  Restock
                </button>
                <button onClick={() => handleDelete(sweet.id)} className="btn-delete">
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App