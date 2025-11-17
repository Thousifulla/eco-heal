import React from 'react'

const SafetyTips = ({ aqi }) => {
  const tips = aqi <= 50 ? [
    'Perfect day for outdoor activities',
    'Keep windows open for fresh air',
    'Great for exercise and sports'
  ] : aqi <= 100 ? [
    'Generally safe for most people',
    'Sensitive groups should take caution',
    'Good ventilation recommended'
  ] : aqi <= 150 ? [
    'Reduce prolonged outdoor exertion',
    'Keep windows closed during peak hours',
    'Use air purifiers if available'
  ] : [
    'Avoid outdoor activities',
    'Wear masks outside',
    'Use high-efficiency air purifiers'
  ]

  return (
    <div className="safety-tips">
      <h3>Safety Tips</h3>
      <ul>
        {tips.map((tip, index) => (
          <li key={index}>{tip}</li>
        ))}
      </ul>
    </div>
  )
}

export default SafetyTips