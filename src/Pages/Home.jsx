import { useState, useEffect } from 'react'

function Home() {
  const [product, setproduct] = useState([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)
  const [notification, setNotification] = useState('')

  const BACKEND_API = import.meta.env.VITE_BACKEND_API

  useEffect(() => {
    async function apicall() {
      try {
        setLoading(true)
        let response = await fetch(`${BACKEND_API}/products`)
        let result = await response.json()
        setproduct(result)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }
    apicall()
  }, [BACKEND_API])

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(i => i._id === item._id)
      if (exists) {
        return prev.map(i => i._id === item._id ? {...i, qty: i.qty + 1} : i)
      }
      return [...prev, {...item, qty: 1}]
    })
    setNotification(`✓ ${item.title.slice(0, 20)}... added to cart!`)
    setTimeout(() => setNotification(''), 2000)
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i._id !== id))
  }

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => {
      if (i._id === id) {
        const newQty = i.qty + delta
        return newQty > 0 ? {...i, qty: newQty} : i
      }
      return i
    }))
  }

  const cartTotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0)

  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating || 4)
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i}>{i < fullStars ? '★' : '☆'}</span>
      )
    }
    return stars
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading amazing products...</p>
      </div>
    )
  }

  return (
    <div className="page-container">
      {/* Notification */}
      {notification && (
        <div className="notification">{notification}</div>
      )}

      {/* Cart Button */}
      <button className="cart-float-btn" onClick={() => setShowCart(!showCart)}>
        🛒 <span className="cart-count">{cart.reduce((s, i) => s + i.qty, 0)}</span>
      </button>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-sidebar" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Cart</h2>
              <button className="cart-close" onClick={() => setShowCart(false)}>×</button>
            </div>
            
            {cart.length === 0 ? (
              <p className="cart-empty">Your cart is empty 🛒</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item._id} className="cart-item">
                      <img src={item.image} alt={item.title} className="cart-item-img" />
                      <div className="cart-item-info">
                        <p className="cart-item-title">{item.title.slice(0, 25)}...</p>
                        <p className="cart-item-price">${item.price}</p>
                        <div className="cart-item-qty">
                          <button onClick={() => updateQty(item._id, -1)}>-</button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateQty(item._id, 1)}>+</button>
                        </div>
                      </div>
                      <button className="cart-item-remove" onClick={() => removeFromCart(item._id)}>🗑️</button>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="cart-total">
                    <span>Total:</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <button className="checkout-btn">Checkout</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <section className="hero-banner">
        <h1 className="hero-title">✨ Discover Amazing Deals</h1>
        <p className="hero-subtitle">Shop the latest trends with up to 50% off on selected items</p>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <h2 className="section-title">Featured Products</h2>
        
        <div className="products-grid">
          {product.map((p, index) => (
            <article className="product-card" key={p._id || index}>
              <div className="product-image-container">
                {index < 3 && <span className="product-badge">🔥 Hot</span>}
                <button className="wishlist-btn" title="Add to wishlist">♡</button>
                <img 
                  className="product-image" 
                  src={p.image} 
                  alt={p.title} 
                />
              </div>
              
              <div className="product-info">
                <span className="product-category">{p.category || 'Fashion'}</span>
                <h3 className="product-title">{p.title}</h3>
                
                <div className="product-rating">
                  <span className="stars">{renderStars(p.rating?.rate)}</span>
                  <span className="rating-count">({p.rating?.count || 120})</span>
                </div>
                
                <div className="product-footer">
                  <span className="product-price">${p.price}</span>
                  <button className="add-to-cart-btn" onClick={() => addToCart(p)}>Add to Cart</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
