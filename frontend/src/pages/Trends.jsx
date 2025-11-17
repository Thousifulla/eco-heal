import React, { useState, useEffect, useCallback } from 'react'
import { useApp } from '../context/AppContext'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts'
import '../styles/Trends.css'

// FIXED: Move CustomTooltip outside the component to prevent recreation during render
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="tooltip-item" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toFixed(1)}
          </p>
        ))}
      </div>
    )
  }
  return null
}

const Trends = () => {
  // FIXED: Remove unused fetchAQIByCity or use it
  useApp()

// Then use it somewhere, for example:
  const [timeRange, setTimeRange] = useState('3years')
  const [viewType, setViewType] = useState('monthly')
  const [selectedCity, setSelectedCity] = useState('New York')
  const [loading, setLoading] = useState(false)
  const [trendData, setTrendData] = useState([])

  // FIXED: Use useCallback to memoize the function and include in dependencies
  const generateTrendData = useCallback(() => {
    const data = []
    const now = new Date()
    const baseAQI = 50
    
    if (timeRange === '3years') {
      // Generate 3 years of monthly data (36 months)
      for (let i = 35; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
        const month = date.toLocaleString('default', { month: 'short' })
        const year = date.getFullYear()
        const seasonalVariation = Math.sin((i % 12) * Math.PI / 6) * 20
        const randomVariation = (Math.random() - 0.5) * 30
        const trend = (i / 35) * 10
        
        data.push({
          date: `${month} ${year}`,
          month: month,
          year: year,
          aqi: Math.max(20, Math.min(200, baseAQI + seasonalVariation + randomVariation + trend)),
          pm25: Math.max(5, Math.min(80, (baseAQI + seasonalVariation + randomVariation) * 0.4)),
          pm10: Math.max(10, Math.min(120, (baseAQI + seasonalVariation + randomVariation) * 0.6)),
          no2: Math.max(5, Math.min(60, (baseAQI + seasonalVariation + randomVariation) * 0.3)),
          temperature: Math.max(-5, Math.min(35, 15 + seasonalVariation * 0.8)),
          humidity: Math.max(30, Math.min(90, 60 + Math.sin(i * 0.5) * 20)),
          timestamp: date.getTime()
        })
      }
    } else if (timeRange === '1year') {
      // Generate 1 year of weekly data (52 weeks)
      for (let i = 51; i >= 0; i--) {
        const date = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000)
        const week = `Week ${52 - i}`
        const seasonalVariation = Math.sin((i % 52) * Math.PI / 26) * 25
        const randomVariation = (Math.random() - 0.5) * 40
        
        data.push({
          date: week,
          week: week,
          aqi: Math.max(15, Math.min(180, baseAQI + seasonalVariation + randomVariation)),
          pm25: Math.max(3, Math.min(70, (baseAQI + seasonalVariation + randomVariation) * 0.4)),
          pm10: Math.max(8, Math.min(100, (baseAQI + seasonalVariation + randomVariation) * 0.6)),
          no2: Math.max(4, Math.min(50, (baseAQI + seasonalVariation + randomVariation) * 0.3)),
          temperature: Math.max(-8, Math.min(38, 15 + seasonalVariation * 0.7)),
          humidity: Math.max(25, Math.min(95, 60 + Math.sin(i * 0.2) * 25)),
          timestamp: date.getTime()
        })
      }
    }

    return data
  }, [timeRange])

  // FIXED: Proper useEffect with loading state management
  useEffect(() => {
    let mounted = true
    
    const loadData = async () => {
      // Use requestAnimationFrame to avoid synchronous state updates
      requestAnimationFrame(() => {
        if (mounted) {
          setLoading(true)
        }
      })

      setTimeout(() => {
        if (mounted) {
          const data = generateTrendData()
          setTrendData(data)
          setLoading(false)
        }
      }, 1000)
    }

    loadData()

    return () => {
      mounted = false
    }
  }, [timeRange, viewType, selectedCity, generateTrendData])

  const getAQILevel = (aqi) => {
    if (aqi <= 50) return { level: 'Good', color: '#00b894' }
    if (aqi <= 100) return { level: 'Moderate', color: '#fdcb6e' }
    if (aqi <= 150) return { level: 'Unhealthy for Sensitive', color: '#e17055' }
    if (aqi <= 200) return { level: 'Unhealthy', color: '#d63031' }
    return { level: 'Very Unhealthy', color: '#6c5ce7' }
  }

  const calculateStats = () => {
    if (trendData.length === 0) return {}
    
    const aqiValues = trendData.map(d => d.aqi)
    const currentAQI = aqiValues[aqiValues.length - 1]
    const averageAQI = aqiValues.reduce((a, b) => a + b, 0) / aqiValues.length
    const maxAQI = Math.max(...aqiValues)
    const minAQI = Math.min(...aqiValues)
    const trend = currentAQI - aqiValues[0]
    
    return {
      current: currentAQI,
      average: averageAQI,
      max: maxAQI,
      min: minAQI,
      trend: trend,
      improvement: trend < 0
    }
  }

  const stats = calculateStats()

  const cities = ['New York', 'London', 'Tokyo', 'Delhi', 'Beijing', 'Paris', 'Sydney', 'Los Angeles']

  if (loading) {
    return (
      <div className="trends-loading">
        <div className="loading-animation">
          <div className="chart-pulse"></div>
          <p>Analyzing historical trends...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="trends-page">
      {/* Header */}
      <header className="trends-header">
        <div className="header-background"></div>
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">📈</div>
            <div>
              <h1 className="logo">Air Quality Trends</h1>
              <p className="slogan">Historical Analysis & Patterns</p>
            </div>
          </div>
        </div>
      </header>

      {/* Controls Section */}
      <section className="controls-section">
        <div className="controls-grid">
          <div className="control-group">
            <label>Time Range</label>
            <select 
              value={timeRange} 
              onChange={(e) => setTimeRange(e.target.value)}
              className="control-select"
            >
              <option value="3years">3 Years Overview</option>
              <option value="1year">1 Year Detailed</option>
            </select>
          </div>

          <div className="control-group">
            <label>View Type</label>
            <select 
              value={viewType} 
              onChange={(e) => setViewType(e.target.value)}
              className="control-select"
            >
              <option value="monthly">Monthly Analysis</option>
              <option value="weekly">Weekly Analysis</option>
              <option value="pollutants">Pollutant Breakdown</option>
              <option value="climate">Climate Correlation</option>
            </select>
          </div>

          <div className="control-group">
            <label>City</label>
            <select 
              value={selectedCity} 
              onChange={(e) => setSelectedCity(e.target.value)}
              className="control-select"
            >
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="stats-overview">
        <div className="stats-grid">
          <div className="stat-card current">
            <div className="stat-icon">🌡️</div>
            <div className="stat-content">
              <h3>Current AQI</h3>
              <div className="stat-value" style={{ color: getAQILevel(stats.current).color }}>
                {stats.current?.toFixed(0)}
              </div>
              <p className="stat-level">{getAQILevel(stats.current).level}</p>
            </div>
          </div>

          <div className="stat-card average">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>Average AQI</h3>
              <div className="stat-value">{stats.average?.toFixed(0)}</div>
              <p className="stat-trend">
                {stats.improvement ? '📉 Improving' : '📈 Worsening'} 
                ({Math.abs(stats.trend).toFixed(1)})
              </p>
            </div>
          </div>

          <div className="stat-card range">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <h3>AQI Range</h3>
              <div className="stat-value">{stats.min?.toFixed(0)} - {stats.max?.toFixed(0)}</div>
              <p className="stat-subtitle">Min - Max</p>
            </div>
          </div>

          <div className="stat-card period">
            <div className="stat-icon">📅</div>
            <div className="stat-content">
              <h3>Analysis Period</h3>
              <div className="stat-value">{timeRange === '3years' ? '36 Months' : '52 Weeks'}</div>
              <p className="stat-subtitle">{viewType} view</p>
            </div>
          </div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="charts-section">
        {/* Main AQI Trend Chart */}
        <div className="chart-container main-chart">
          <div className="chart-header">
            <h3>AQI Trend Analysis - {selectedCity}</h3>
            <p>{timeRange === '3years' ? '3-Year Monthly Overview' : '1-Year Weekly Analysis'}</p>
          </div>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                angle={-45}
                textAnchor="end"
                height={80}
                interval={timeRange === '3years' ? 5 : 7}
              />
              <YAxis />
              {/* FIXED: Using the properly defined CustomTooltip (now outside component) */}
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="aqi" 
                stroke="#667eea" 
                fill="url(#colorAqi)" 
                fillOpacity={0.6}
                name="AQI Index"
                strokeWidth={3}
              />
              <defs>
                <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Additional Charts based on view type */}
        <div className="secondary-charts">
          {viewType === 'pollutants' && (
            <div className="chart-container">
              <div className="chart-header">
                <h3>Pollutant Concentration Trends</h3>
                <p>PM2.5, PM10, and NO2 levels over time</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" angle={-45} textAnchor="end" height={60} />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line type="monotone" dataKey="pm25" stroke="#e17055" strokeWidth={2} name="PM2.5 (μg/m³)" />
                  <Line type="monotone" dataKey="pm10" stroke="#fdcb6e" strokeWidth={2} name="PM10 (μg/m³)" />
                  <Line type="monotone" dataKey="no2" stroke="#00b894" strokeWidth={2} name="NO2 (μg/m³)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {viewType === 'climate' && (
            <div className="chart-container">
              <div className="chart-header">
                <h3>Climate Correlation</h3>
                <p>Temperature and Humidity vs AQI</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="date" angle={-45} textAnchor="end" height={60} />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#ff7675" strokeWidth={2} name="Temperature (°C)" />
                  <Line yAxisId="right" type="monotone" dataKey="humidity" stroke="#74b9ff" strokeWidth={2} name="Humidity (%)" />
                  <Line yAxisId="left" type="monotone" dataKey="aqi" stroke="#667eea" strokeWidth={2} name="AQI" strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {viewType === 'monthly' && timeRange === '3years' && (
            <div className="chart-container">
              <div className="chart-header">
                <h3>Seasonal Pattern Analysis</h3>
                <p>Monthly AQI distribution over 3 years</p>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={trendData.slice(-12)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="aqi" fill="#667eea" name="AQI Index" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>

      {/* Demo Indicator */}
      <div className="demo-indicator">
        <span className="demo-badge">Analytical Demo</span>
        <p>Showing simulated trend data for demonstration purposes</p>
      </div>
    </div>
  )
}

export default Trends