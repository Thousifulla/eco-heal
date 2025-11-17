import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  userLocation: null,
  aqiData: null,
  currentCity: '',
  sessionId: 'demo-session',
  alerts: [],
  isLoading: false,
  error: null
}

// Move the mock data function INSIDE the component or at top level
const generateMockAQIData = (city = 'Current Location') => {
  const mockAqi = Math.floor(Math.random() * 200) + 20;
  
  return {
    aqi: mockAqi,
    dominantPollutant: ['PM2.5', 'PM10', 'NO2', 'O3'][Math.floor(Math.random() * 4)],
    temperature: Math.floor(Math.random() * 35) + 10,
    humidity: Math.floor(Math.random() * 80) + 20,
    location: { city },
    isMockData: true,
    healthAdvice: {
      shortTerm: ['Air quality is satisfactory', 'No health impacts expected'],
      longTerm: ['Ideal for outdoor activities', 'Minimal long-term risk'],
      precautions: ['None required']
    },
    riskLevel: mockAqi <= 50 ? 'Good' : 
               mockAqi <= 100 ? 'Moderate' : 
               mockAqi <= 150 ? 'Unhealthy for Sensitive Groups' : 'Unhealthy'
  };
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_AQI_DATA':
      return { ...state, aqiData: action.payload, isLoading: false }
    case 'SET_CURRENT_CITY':
      return { ...state, currentCity: action.payload }
    case 'SET_USER_LOCATION':
      return { ...state, userLocation: action.payload }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Define fetch functions that use the mock data generator
  const fetchAQIByCity = (city = 'Demo City') => {
    dispatch({ type: 'SET_LOADING', payload: true })
    dispatch({ type: 'SET_CURRENT_CITY', payload: city })
    
    setTimeout(() => {
      const mockData = generateMockAQIData(city)
      dispatch({ type: 'SET_AQI_DATA', payload: mockData })
    }, 1000)
  }

  const fetchAQIByCoords = (lat, lon) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    
    setTimeout(() => {
      const mockData = generateMockAQIData('Current Location')
      mockData.location.lat = lat
      mockData.location.lon = lon
      dispatch({ type: 'SET_AQI_DATA', payload: mockData })
    }, 1000)
  }

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lon: position.coords.longitude
          }
          dispatch({ type: 'SET_USER_LOCATION', payload: location })
          fetchAQIByCoords(location.lat, location.lon)
        },
        (error) => {
          console.error('Error getting location:', error)
          // Default to a demo city if location fails
          fetchAQIByCity('New York')
        }
      )
    } else {
      console.error('Geolocation is not supported by this browser.')
      fetchAQIByCity('New York')
    }
  }

  const value = {
    ...state,
    fetchAQIByCity,
    fetchAQIByCoords,
    getUserLocation,
    fetchAlerts: () => {} // Add empty function for alerts to prevent errors
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
// ... your existing AppContext.jsx code ...

// ADD THIS LINE AT THE VERY END (after all your existing code)
export default AppProvider