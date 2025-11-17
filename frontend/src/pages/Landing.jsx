import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Landing.css'

const Landing = () => {
  const navigate = useNavigate()

  const navigateTo = (path) => {
    // Add slide transition effect
    document.querySelector('.landing-container').classList.add('slide-out')
    setTimeout(() => navigate(path), 500)
  }

  return (
    <div className="landing-container">
      <div className="landing-background">
        <div className="gradient-bg"></div>
        <div className="floating-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
          <div className="shape shape-4"></div>
        </div>
      </div>
      
      <div className="landing-content">
        <div className="hero-section">
          <h1 className="hero-title fade-in">
            Eco-Heal Monitor
          </h1>
          <p className="hero-subtitle fade-in">
            Breathe Easy, Live Healthy
          </p>
          <p className="hero-description fade-in">
            Real-time air quality monitoring with AI-powered health insights. 
            Protect your health with intelligent pollution tracking and personalized recommendations.
          </p>
        </div>

        <div className="navigation-grid">
          <button 
            className="nav-card dashboard-card"
            onClick={() => navigateTo('/dashboard')}
          >
            <div className="card-icon">📊</div>
            <h3>Dashboard</h3>
            <p>Real-time AQI monitoring and health insights</p>
          </button>

          <button 
            className="nav-card trends-card"
            onClick={() => navigateTo('/trends')}
          >
            <div className="card-icon">📈</div>
            <h3>Trends</h3>
            <p>Historical data and pollution patterns</p>
          </button>

          <button 
            className="nav-card map-card"
            onClick={() => navigateTo('/map')}
          >
            <div className="card-icon">🌍</div>
            <h3>Global Map</h3>
            <p>Worldwide air quality visualization</p>
          </button>

          <button 
            className="nav-card alerts-card"
            onClick={() => navigateTo('/alerts')}
          >
            <div className="card-icon">⚠️</div>
            <h3>Alerts</h3>
            <p>Personalized health notifications</p>
          </button>
        </div>

        <div className="feature-highlights">
          <div className="feature">
            <div className="feature-icon">🤖</div>
            <h4>AI Health Advisor</h4>
            <p>Personalized health recommendations based on current AQI levels</p>
          </div>
          <div className="feature">
            <div className="feature-icon">🔍</div>
            <h4>Smart Detection</h4>
            <p>Advanced pollution analysis and dominant pollutant identification</p>
          </div>
          <div className="feature">
            <div className="feature-icon">📱</div>
            <h4>Live Updates</h4>
            <p>Real-time monitoring with instant alert notifications</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing