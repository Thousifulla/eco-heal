import React from 'react'

const AQIGauge = ({ aqi, level, color, city }) => {
  return (
    <div className="aqi-gauge-simple">
      <div className="gauge-value" style={{ color }}>
        {aqi}
      </div>
      <div className="gauge-level">{level}</div>
      <div className="gauge-city">{city}</div>
      <div className="gauge-bar">
        <div 
          className="gauge-fill" 
          style={{ 
            width: `${Math.min(aqi, 300) / 300 * 100}%`,
            background: color
          }}
        ></div>
      </div>
    </div>
  )
}

export default AQIGauge