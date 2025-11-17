import React from 'react'

const InfoCard = ({ title, value, subtitle, color, icon }) => {
  return (
    <div className="info-card">
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <div className="card-value" style={{ color }}>{value}</div>
        <p className="card-subtitle">{subtitle}</p>
      </div>
    </div>
  )
}

export default InfoCard