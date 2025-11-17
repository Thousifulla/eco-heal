import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import Trends from './pages/Trends'
import GlobalMap from './pages/GlobalMap'
import Alerts from './pages/Alerts'
import { AppProvider } from './context/AppContext'
import './styles/global.css'

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/trends" element={<Trends />} />
            <Route path="/map" element={<GlobalMap />} />
            <Route path="/alerts" element={<Alerts />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  )
}

export default App