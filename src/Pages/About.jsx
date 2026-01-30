import React from 'react'

function About() {
  return (
    <div className="page-container">
      <section className="hero-banner">
        <h1 className="hero-title">🏪 About AZONMART</h1>
        <p className="hero-subtitle">Your trusted destination for quality products</p>
      </section>

      <div className="about-content">
        <div className="about-card">
          <div className="about-icon">🚀</div>
          <h3>Our Mission</h3>
          <p>To provide the best shopping experience with quality products at competitive prices.</p>
        </div>

        <div className="about-card">
          <div className="about-icon">💎</div>
          <h3>Quality First</h3>
          <p>We carefully curate our products to ensure you only get the best.</p>
        </div>

        <div className="about-card">
          <div className="about-icon">🌍</div>
          <h3>Global Reach</h3>
          <p>Delivering happiness to customers worldwide with fast shipping.</p>
        </div>

        <div className="about-card">
          <div className="about-icon">💬</div>
          <h3>24/7 Support</h3>
          <p>Our team is always here to help you with any questions.</p>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-item">
          <span className="stat-number">10K+</span>
          <span className="stat-label">Happy Customers</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">5K+</span>
          <span className="stat-label">Products</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">100+</span>
          <span className="stat-label">Sellers</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">50+</span>
          <span className="stat-label">Countries</span>
        </div>
      </div>
    </div>
  )
}

export default About
