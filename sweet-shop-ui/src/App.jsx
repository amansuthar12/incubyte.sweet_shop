import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [sweets, setSweets] = useState([])
  
  // Requirement: API URL (Port 8081)
  const API_URL = 'http://localhost:8081/api/sweets';

  const fetchSweets = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setSweets(data))
      .catch(err => console.error("Error fetching sweets:", err))
  }

  useEffect(() => {
    fetchSweets()
  }, [])

  const handlePurchase = (id) => {
    fetch(`${API_URL}/${id}/purchase`, { method: 'POST' })
      .then(res => {
        if (res.ok) {
          // Refresh list to show new stock
          fetchSweets(); 
        } else {
          alert("Purchase failed! Might be out of stock.");
        }
      })
  }

  return (
    <div className="container">
      <header>
        <h1>🍬 Incubyte Sweet Shop</h1>
      </header>

      <div className="grid">
        {sweets.length === 0 ? (
          <p style={{color: 'white'}}>Loading sweets...</p>
        ) : (
          sweets.map(sweet => (
            <div key={sweet.id} className="card">
              <h2>{sweet.name}</h2>
              <p className="category">{sweet.category}</p>
              <p className="price">₹{sweet.price}</p>
              
              {/* Logic: Change color if low stock */}
              <p style={{color: sweet.quantity < 3 ? 'orange' : 'white'}}>
                Stock: {sweet.quantity}
              </p>

              <button 
                onClick={() => handlePurchase(sweet.id)}
                disabled={sweet.quantity === 0}
                style={{
                  backgroundColor: sweet.quantity === 0 ? '#555' : '#646cff',
                  cursor: sweet.quantity === 0 ? 'not-allowed' : 'pointer'
                }}
              >
                {sweet.quantity === 0 ? 'Out of Stock' : 'Buy Now'}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default App