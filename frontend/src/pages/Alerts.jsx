import React, { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import '../styles/Alerts.css'

const Alerts = () => {
  const { aqiData, userLocation } = useApp()
  const [alerts, setAlerts] = useState([])
  const [notificationEnabled, setNotificationEnabled] = useState(false)
  const [alertThreshold, setAlertThreshold] = useState(100)

  // Generate mock alerts based on AQI data
  useEffect(() => {
    const generateAlerts = () => {
      const mockAlerts = [
        {
          id: 1,
          type: 'warning',
          title: 'High AQI Alert',
          message: 'Air quality index has reached unhealthy levels in your area',
          location: 'Current Location',
          aqi: 156,
          timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
          read: false
        },
        {
          id: 2,
          type: 'info',
          title: 'Pollution Advisory',
          message: 'PM2.5 levels are elevated. Consider reducing outdoor activities',
          location: 'New York',
          aqi: 89,
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          read: true
        },
        {
          id: 3,
          type: 'severe',
          title: 'Severe Air Quality Warning',
          message: 'AQI exceeding 200. Stay indoors and use air purifiers',
          location: 'Delhi',
          aqi: 234,
          timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
          read: false
        }
      ]
      setAlerts(mockAlerts)
    }

    generateAlerts()
  }, [aqiData])

  const markAsRead = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ))
  }

  const deleteAlert = (alertId) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId))
  }

  const markAllAsRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, read: true })))
  }

  const clearAllAlerts = () => {
    setAlerts([])
  }

  const toggleNotifications = async () => {
    if (!notificationEnabled) {
      // Request notification permission
      const permission = await Notification.requestPermission()
      if (permission === 'granted') {
        setNotificationEnabled(true)
      }
    } else {
      setNotificationEnabled(false)
    }
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'severe': return '🔴'
      case 'warning': return '🟠'
      case 'info': return '🔵'
      default: return '⚪'
    }
  }

  const getAlertColor = (type) => {
    switch (type) {
      case 'severe': return '#d63031'
      case 'warning': return '#e17055'
      case 'info': return '#74b9ff'
      default: return '#636e72'
    }
  }

  const formatTime = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const unreadCount = alerts.filter(alert => !alert.read).length

  return (
    <div className="alerts-page">
      {/* Animated Background */}
      <div className="alerts-background">
        <div className="pulsing-waves">
          <div className="wave"></div>
          <div className="wave wave-2"></div>
          <div className="wave wave-3"></div>
        </div>
      </div>

      {/* Header */}
      <header className="alerts-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">⚠️</div>
            <div>
              <h1 className="animate-pulse">Air Quality Alerts</h1>
              <p>Stay informed about environmental conditions</p>
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-badge">
              <span className="stat-number">{unreadCount}</span>
              <span className="stat-label">Unread</span>
            </div>
            <div className="stat-badge">
              <span className="stat-number">{alerts.length}</span>
              <span className="stat-label">Total</span>
            </div>
          </div>
        </div>
      </header>

      <div className="alerts-container">
        {/* Controls Section */}
        <section className="alerts-controls">
          <div className="controls-grid">
            <div className="control-group">
              <label>Alert Threshold</label>
              <select 
                value={alertThreshold} 
                onChange={(e) => setAlertThreshold(Number(e.target.value))}
                className="control-select"
              >
                <option value={50}>AQI 50+ (Moderate)</option>
                <option value={100}>AQI 100+ (Unhealthy for Sensitive)</option>
                <option value={150}>AQI 150+ (Unhealthy)</option>
                <option value={200}>AQI 200+ (Very Unhealthy)</option>
              </select>
            </div>

            <div className="control-group">
              <label>Notifications</label>
              <button 
                className={`toggle-btn ${notificationEnabled ? 'enabled' : 'disabled'}`}
                onClick={toggleNotifications}
              >
                <span className="toggle-slider"></span>
                <span className="toggle-text">
                  {notificationEnabled ? 'Enabled' : 'Disabled'}
                </span>
              </button>
            </div>

            <div className="control-group">
              <label>Quick Actions</label>
              <div className="action-buttons">
                <button 
                  className="action-btn secondary"
                  onClick={markAllAsRead}
                  disabled={unreadCount === 0}
                >
                  Mark All Read
                </button>
                <button 
                  className="action-btn danger"
                  onClick={clearAllAlerts}
                  disabled={alerts.length === 0}
                >
                  Clear All
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Alerts List */}
        <section className="alerts-list-section">
          <div className="section-header">
            <h2>Recent Alerts</h2>
            <div className="filter-tabs">
              <button className="filter-tab active">All</button>
              <button className="filter-tab">Unread</button>
              <button className="filter-tab">Severe</button>
            </div>
          </div>

          {alerts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🎉</div>
              <h3>No Active Alerts</h3>
              <p>Your air quality is currently within safe limits</p>
            </div>
          ) : (
            <div className="alerts-list">
              {alerts.map((alert, index) => (
                <div 
                  key={alert.id}
                  className={`alert-card ${alert.read ? 'read' : 'unread'} animate-slide-in`}
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className="alert-indicator" style={{backgroundColor: getAlertColor(alert.type)}}>
                    {getAlertIcon(alert.type)}
                  </div>
                  
                  <div className="alert-content">
                    <div className="alert-header">
                      <h3 className="alert-title">{alert.title}</h3>
                      <span className="alert-time">{formatTime(alert.timestamp)}</span>
                    </div>
                    
                    <p className="alert-message">{alert.message}</p>
                    
                    <div className="alert-meta">
                      <span className="alert-location">📍 {alert.location}</span>
                      <span className="alert-aqi">AQI: {alert.aqi}</span>
                    </div>
                  </div>

                  <div className="alert-actions">
                    {!alert.read && (
                      <button 
                        className="action-btn read-btn"
                        onClick={() => markAsRead(alert.id)}
                        title="Mark as read"
                      >
                        ✓
                      </button>
                    )}
                    <button 
                      className="action-btn delete-btn"
                      onClick={() => deleteAlert(alert.id)}
                      title="Delete alert"
                    >
                      ×
                    </button>
                  </div>

                  {!alert.read && <div className="unread-dot"></div>}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Alert Statistics */}
        <section className="stats-section">
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-icon severe">🔴</div>
              <div className="stat-content">
                <h3>Severe Alerts</h3>
                <div className="stat-number">
                  {alerts.filter(a => a.type === 'severe').length}
                </div>
                <p>Requires immediate action</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon warning">🟠</div>
              <div className="stat-content">
                <h3>Warnings</h3>
                <div className="stat-number">
                  {alerts.filter(a => a.type === 'warning').length}
                </div>
                <p>Take precautions</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon info">🔵</div>
              <div className="stat-content">
                <h3>Advisories</h3>
                <div className="stat-number">
                  {alerts.filter(a => a.type === 'info').length}
                </div>
                <p>Stay informed</p>
              </div>
            </div>
          </div>
        </section>

        {/* Prevention Tips */}
        <section className="prevention-section">
          <h2>💡 Safety Recommendations</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <div className="tip-icon">😷</div>
              <h4>Wear Masks</h4>
              <p>Use N95 masks when AQI exceeds 150</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">🏠</div>
              <h4>Stay Indoors</h4>
              <p>Limit outdoor activities during high pollution</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">💨</div>
              <h4>Use Air Purifiers</h4>
              <p>Keep indoor air clean with HEPA filters</p>
            </div>
            <div className="tip-card">
              <div className="tip-icon">💧</div>
              <h4>Stay Hydrated</h4>
              <p>Drink plenty of water to help your body cope</p>
            </div>
          </div>
        </section>
      </div>

      <div className="demo-notice">
        <p>🔔 Alert System - Demo Version with Simulated Data</p>
      </div>
    </div>
  )
}

export default Alerts