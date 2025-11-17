import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import AQIGauge from '../components/AQIGauge'
import InfoCard from '../components/InfoCard'
import SafetyTips from '../components/SafetyTips'
import HealthAdvisor from '../components/HealthAdvisor'
import CitySearch from '../components/CitySearch'
import PollutionBreakdown from '../components/PollutionBreakdown'
import '../styles/Dashboard.css'

const Dashboard = () => {
  const { aqiData, userLocation, fetchAQIByCoords, fetchAQIByCity, isLoading, error } = useApp()
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    if (!aqiData && userLocation) {
      fetchAQIByCoords(userLocation.lat, userLocation.lon)
    }
  }, [aqiData, userLocation, fetchAQIByCoords])

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#00b894'
    if (aqi <= 100) return '#fdcb6e'
    if (aqi <= 150) return '#e17055'
    if (aqi <= 200) return '#d63031'
    if (aqi <= 300) return '#6c5ce7'
    return '#2d3436'
  }

  const getAQILevel = (aqi) => {
    if (aqi <= 50) return 'Good'
    if (aqi <= 100) return 'Moderate'
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups'
    if (aqi <= 200) return 'Unhealthy'
    if (aqi <= 300) return 'Very Unhealthy'
    return 'Hazardous'
  }

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-animation">
          <div className="pulse-circle"></div>
          <div className="loading-text">Analyzing Air Quality...</div>
        </div>
      </div>
    )
  }

  if (error && !aqiData) {
    return (
      <div className="dashboard-error">
        <div className="error-animation">🌫️</div>
        <h3>Unable to Load Data</h3>
        <p>{error}</p>
        <button className="retry-btn" onClick={() => userLocation && fetchAQIByCoords(userLocation.lat, userLocation.lon)}>
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-background"></div>
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">🌿</div>
            <div>
              <h1 className="logo">Eco-Heal Monitor</h1>
              <p className="slogan">Clean Air, Healthy Future</p>
            </div>
          </div>
          <CitySearch onSearch={fetchAQIByCity} />
          <div className="header-actions">
            <button className="location-btn" onClick={() => userLocation && fetchAQIByCoords(userLocation.lat, userLocation.lon)}>
              📍 My Location
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {aqiData ? (
          <>
            {/* AQI Gauge Section */}
            <section className="gauge-section">
              <div className="gauge-container">
                <AQIGauge 
                  aqi={aqiData.aqi} 
                  level={getAQILevel(aqiData.aqi)}
                  color={getAQIColor(aqiData.aqi)}
                  city={aqiData.location?.city || 'Current Location'}
                />
              </div>
            </section>

            {/* Navigation Tabs */}
            <nav className="dashboard-nav">
              <button 
                className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                📊 Overview
              </button>
              <button 
                className={`nav-tab ${activeTab === 'health' ? 'active' : ''}`}
                onClick={() => setActiveTab('health')}
              >
                🏥 Health Advice
              </button>
              <button 
                className={`nav-tab ${activeTab === 'pollution' ? 'active' : ''}`}
                onClick={() => setActiveTab('pollution')}
              >
                🔍 Pollution Details
              </button>
            </nav>

            {/* Tab Content */}
            <div className="tab-content">
              {activeTab === 'overview' && (
                <div className="overview-tab">
                  {/* Info Cards Grid */}
                  <div className="info-cards-grid">
                    <InfoCard
                      title="Air Quality Index"
                      value={aqiData.aqi}
                      subtitle={getAQILevel(aqiData.aqi)}
                      color={getAQIColor(aqiData.aqi)}
                      icon="🌡️"
                      trend="current"
                    />
                    <InfoCard
                      title="Dominant Pollutant"
                      value={aqiData.dominantPollutant}
                      subtitle="Primary contaminant"
                      color="#636e72"
                      icon="💨"
                      trend="pollutant"
                    />
                    <InfoCard
                      title="Temperature"
                      value={`${aqiData.temperature}°C`}
                      subtitle="Feels like"
                      color="#00cec9"
                      icon="🌡️"
                      trend="weather"
                    />
                    <InfoCard
                      title="Humidity"
                      value={`${aqiData.humidity}%`}
                      subtitle="Relative humidity"
                      color="#74b9ff"
                      icon="💧"
                      trend="weather"
                    />
                  </div>

                  {/* Safety Tips */}
                  <div className="safety-tips-section">
                    <SafetyTips aqi={aqiData.aqi} />
                  </div>
                </div>
              )}

              {activeTab === 'health' && (
                <div className="health-tab">
                  <HealthAdvisor aqiData={aqiData} />
                </div>
              )}

              {activeTab === 'pollution' && (
                <div className="pollution-tab">
                  <PollutionBreakdown components={aqiData.components} />
                </div>
              )}
            </div>

            {/* Demo Data Indicator */}
            {aqiData.isMockData && (
              <div className="demo-indicator">
                <span className="demo-badge">Demo Mode</span>
                <p>Showing simulated data for demonstration purposes</p>
              </div>
            )}
          </>
        ) : (
          <div className="welcome-section">
            <div className="welcome-animation">🌍</div>
            <h2>Welcome to Eco-Heal Monitor</h2>
            <p>Get started by searching for a city or using your current location</p>
            <button className="cta-button" onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  (position) => {
                    fetchAQIByCoords(position.coords.latitude, position.coords.longitude)
                  }
                )
              }
            }}>
              🌟 Get Started with My Location
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard