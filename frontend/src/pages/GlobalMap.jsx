import React, { useState, useEffect, useRef } from "react";
import "../styles/global.css";

const GlobalMap = () => {
  const [selectedCountry, setSelectedCountry] = useState("United States");
  const [selectedCity, setSelectedCity] = useState("New York");
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);
  const [mapPosition, setMapPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const mapRef = useRef(null);

  const countriesData = {
    "United States": {
      capital: "Washington D.C.",
      cities: ["New York", "Los Angeles", "Chicago", "Miami", "San Francisco"],
      coordinates: [39.8283, -98.5795],
      color: "#4a90e2",
      aqi: 45,
      population: "331 million",
      area: "9.834 million km²",
      facts: ["World's largest economy", "Diverse climate zones", "Leader in renewable energy research"],
      environmentalScore: 72
    },
    India: {
      capital: "New Delhi",
      cities: ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata"],
      coordinates: [20.5937, 78.9629],
      color: "#ff6b6b",
      aqi: 156,
      population: "1.408 billion",
      area: "3.287 million km²",
      facts: ["Rapidly growing renewable sector", "Himalayan biodiversity", "Ganges river ecosystem"],
      environmentalScore: 58
    },
    "United Kingdom": {
      capital: "London",
      cities: ["London", "Manchester", "Birmingham", "Liverpool", "Edinburgh"],
      coordinates: [55.3781, -3.436],
      color: "#74b9ff",
      aqi: 38,
      population: "67 million",
      area: "243,610 km²",
      facts: ["Pioneer in offshore wind energy", "Strong environmental policies", "Extensive coastal areas"],
      environmentalScore: 81
    },
    "United Arab Emirates": {
      capital: "Abu Dhabi",
      cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman"],
      coordinates: [23.4241, 53.8478],
      color: "#00cec9",
      aqi: 62,
      population: "9.9 million",
      area: "83,600 km²",
      facts: ["Major solar energy investments", "Desert ecosystem", "Coastal development projects"],
      environmentalScore: 65
    },
    Brazil: {
      capital: "Brasília",
      cities: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador", "Fortaleza"],
      coordinates: [-14.235, -51.9253],
      color: "#00b894",
      aqi: 52,
      population: "214 million",
      area: "8.516 million km²",
      facts: ["Amazon rainforest", "World's largest biodiversity", "Hydroelectric power leader"],
      environmentalScore: 69
    },
    China: {
      capital: "Beijing",
      cities: ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu"],
      coordinates: [35.8617, 104.1954],
      color: "#d63031",
      aqi: 89,
      population: "1.425 billion",
      area: "9.597 million km²",
      facts: ["World's largest renewable energy investor", "Yangtze River ecosystem", "Great Green Wall project"],
      environmentalScore: 63
    },
    Australia: {
      capital: "Canberra",
      cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
      coordinates: [-25.2744, 133.7751],
      color: "#e17055",
      aqi: 28,
      population: "25.7 million",
      area: "7.688 million km²",
      facts: ["Great Barrier Reef", "Unique wildlife", "Solar energy potential"],
      environmentalScore: 78
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [selectedCountry, selectedCity]);

  // Map interaction handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastMousePos.x;
    const deltaY = e.clientY - lastMousePos.y;
    
    setMapPosition(prev => ({
      x: prev.x + deltaX,
      y: prev.y + deltaY
    }));
    
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(prev => Math.max(0.5, Math.min(3, prev * zoomFactor)));
  };

  const handleCountryChange = (country) => {
    setSelectedCountry(country);
    setSelectedCity(countriesData[country].cities[0]);
    setLoading(true);
  };

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#00e676';
    if (aqi <= 100) return '#ffeb3b';
    if (aqi <= 150) return '#ff9800';
    return '#f44336';
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#00e676';
    if (score >= 60) return '#ffeb3b';
    return '#ff9800';
  };

  if (loading) {
    return (
      <div className="global-map-loading">
        <div className="loading-animation">
          <div className="pulse-circle"></div>
        </div>
        <p>Loading {selectedCountry} Environmental Data...</p>
      </div>
    );
  }

  const currentData = countriesData[selectedCountry];

  return (
    <div className="global-map-page">
      {/* Header */}
      <header className="global-map-header">
        <div className="header-content">
          <h1>🌍 Global Environmental Monitor</h1>
          <p>Explore Real-time Air Quality & Environmental Data Worldwide</p>
        </div>
      </header>

      <div className="global-map-container">
        {/* Controls Section */}
        <section className="controls-section">
          <div className="controls-grid">
            <div className="control-group">
              <label>Select Country</label>
              <select
                value={selectedCountry}
                onChange={(e) => handleCountryChange(e.target.value)}
                className="control-select"
              >
                {Object.keys(countriesData).map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label>Select City</label>
              <select
                value={selectedCity}
                onChange={(e) => {
                  setSelectedCity(e.target.value);
                  setLoading(true);
                }}
                className="control-select"
              >
                {currentData.cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label>View Type</label>
              <select
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value)}
                className="control-select"
              >
                <option value="overview">Country Overview</option>
                <option value="environment">Environmental Data</option>
                <option value="airquality">Air Quality</option>
                <option value="policies">Climate Policies</option>
              </select>
            </div>
          </div>
        </section>

        {/* Interactive Map Section */}
        <section className="map-visualization-section">
          <div className="map-container">
            <div className="map-controls">
              <button 
                onClick={() => setZoom(prev => Math.min(3, prev * 1.2))}
                className="zoom-btn"
              >
                +
              </button>
              <button 
                onClick={() => setZoom(prev => Math.max(0.5, prev * 0.8))}
                className="zoom-btn"
              >
                -
              </button>
              <button 
                onClick={() => {
                  setMapPosition({ x: 0, y: 0 });
                  setZoom(1);
                }}
                className="reset-btn"
              >
                Reset View
              </button>
            </div>

            <div 
              className="interactive-world-map"
              ref={mapRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onWheel={handleWheel}
              style={{ 
                cursor: isDragging ? 'grabbing' : 'grab',
                transform: `translate(${mapPosition.x}px, ${mapPosition.y}px) scale(${zoom})`
              }}
            >
              {/* Animated World Map Background */}
              <div className="world-map-background">
                <div className="ocean"></div>
                <div className="continents">
                  {/* Animated continent outlines */}
                  <div className="continent north-america"></div>
                  <div className="continent south-america"></div>
                  <div className="continent europe"></div>
                  <div className="continent asia"></div>
                  <div className="continent africa"></div>
                  <div className="continent australia"></div>
                </div>
              </div>

              {/* Country Markers */}
              {Object.entries(countriesData).map(([country, data]) => (
                <div
                  key={country}
                  className={`country-marker ${selectedCountry === country ? 'active' : ''}`}
                  style={{
                    left: `${50 + data.coordinates[1] / 3.6}%`,
                    top: `${50 - data.coordinates[0] / 1.8}%`,
                    backgroundColor: data.color,
                    animation: selectedCountry === country ? 'pulse 2s infinite' : 'none'
                  }}
                  onClick={() => handleCountryChange(country)}
                  title={country}
                >
                  <div className="marker-pulse"></div>
                  <div className="marker-tooltip">
                    {country}
                  </div>
                </div>
              ))}

              {/* Selected Country Highlight */}
              <div 
                className="selected-country-highlight"
                style={{
                  left: `${50 + currentData.coordinates[1] / 3.6}%`,
                  top: `${50 - currentData.coordinates[0] / 1.8}%`,
                  borderColor: currentData.color
                }}
              ></div>
            </div>

            <div className="map-instructions">
              <p>🖱️ Drag to move • 🔍 Scroll to zoom • 📍 Click markers to select countries</p>
            </div>
          </div>
        </section>

        {/* Country Information Section */}
        <section className="country-info-section">
          <div className="info-cards-grid">
            <div className="info-card main-card">
              <h3>{selectedCountry} Overview</h3>
              <div className="country-flag">
                {selectedCountry.split(' ').map(word => word[0]).join('')}
              </div>
              <div className="country-details">
                <p><strong>Capital:</strong> {currentData.capital}</p>
                <p><strong>Population:</strong> {currentData.population}</p>
                <p><strong>Area:</strong> {currentData.area}</p>
                <p><strong>Selected City:</strong> {selectedCity}</p>
              </div>
            </div>

            <div className="info-card aqi-card">
              <h4>🌤️ Air Quality Index</h4>
              <div 
                className="aqi-value"
                style={{ color: getAQIColor(currentData.aqi) }}
              >
                {currentData.aqi}
                <span className="aqi-label">AQI</span>
              </div>
              <div className="aqi-status">
                {currentData.aqi <= 50 ? 'Good' : 
                 currentData.aqi <= 100 ? 'Moderate' : 
                 currentData.aqi <= 150 ? 'Unhealthy for Sensitive Groups' : 'Unhealthy'}
              </div>
            </div>

            <div className="info-card score-card">
              <h4>📊 Environmental Score</h4>
              <div 
                className="score-value"
                style={{ color: getScoreColor(currentData.environmentalScore) }}
              >
                {currentData.environmentalScore}/100
              </div>
              <div className="score-bar">
                <div 
                  className="score-fill"
                  style={{ 
                    width: `${currentData.environmentalScore}%`,
                    backgroundColor: getScoreColor(currentData.environmentalScore)
                  }}
                ></div>
              </div>
            </div>

            <div className="info-card facts-card">
              <h4>🌿 Key Facts</h4>
              <ul>
                {currentData.facts.map((fact, index) => (
                  <li key={index}>{fact}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <div className="demo-notice">
        <p>🌱 Demo Environmental Data - Real-time monitoring simulation</p>
      </div>
    </div>
  );
};

export default GlobalMap;