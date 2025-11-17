// Mock data for standalone frontend
export const generateMockAQIData = (city = 'Current Location') => {
  const mockAqi = Math.floor(Math.random() * 230) + 20;
  
  const getAQILevel = (aqi) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  };

  const generateHealthAdvice = (aqi) => {
    if (aqi <= 50) {
      return {
        shortTerm: ['Air quality is satisfactory', 'No health impacts expected'],
        longTerm: ['Ideal for outdoor activities', 'Minimal long-term risk'],
        precautions: ['None required']
      };
    } else if (aqi <= 100) {
      return {
        shortTerm: ['Acceptable air quality', 'Minor concern for extremely sensitive individuals'],
        longTerm: ['Generally safe for most activities'],
        precautions: ['Sensitive groups should consider reducing prolonged outdoor exertion']
      };
    } else if (aqi <= 150) {
      return {
        shortTerm: ['Members of sensitive groups may experience health effects', 'General public not likely affected'],
        longTerm: ['Increased risk of respiratory issues for sensitive groups'],
        precautions: ['Sensitive groups should reduce outdoor exertion', 'Consider wearing masks outdoors']
      };
    } else if (aqi <= 200) {
      return {
        shortTerm: ['Everyone may begin to experience health effects', 'Sensitive groups more severely affected'],
        longTerm: ['Increased risk of cardiovascular and respiratory diseases'],
        precautions: ['Avoid prolonged outdoor exertion', 'Use air purifiers indoors', 'Wear N95 masks outdoors']
      };
    } else {
      return {
        shortTerm: ['Health alert: everyone may experience more serious health effects'],
        longTerm: ['Significant increase in respiratory and cardiovascular mortality'],
        precautions: ['Stay indoors with windows closed', 'Use high-efficiency air purifiers', 'Wear masks at all times outdoors']
      };
    }
  };

  const getDominantPollutant = () => {
    const pollutants = ['PM2.5', 'PM10', 'NO2', 'O3', 'SO2', 'CO'];
    return pollutants[Math.floor(Math.random() * pollutants.length)];
  };

  return {
    aqi: mockAqi,
    dominantPollutant: getDominantPollutant(),
    components: {
      co: (Math.random() * 500).toFixed(1),
      no: (Math.random() * 10).toFixed(1),
      no2: (Math.random() * 50).toFixed(1),
      o3: (Math.random() * 100).toFixed(1),
      so2: (Math.random() * 20).toFixed(1),
      pm2_5: (Math.random() * 100).toFixed(1),
      pm10: (Math.random() * 150).toFixed(1),
      nh3: (Math.random() * 5).toFixed(1)
    },
    temperature: Math.floor(Math.random() * 35) + 10,
    humidity: Math.floor(Math.random() * 80) + 20,
    pressure: 1013,
    condition: ['Clear', 'Clouds', 'Rain', 'Snow'][Math.floor(Math.random() * 4)],
    healthAdvice: generateHealthAdvice(mockAqi),
    riskLevel: getAQILevel(mockAqi),
    location: {
      city: city,
      country: 'US',
      lat: 40.7128,
      lon: -74.0060
    },
    isMockData: true
  };
};

export const mockTrendsData = Array.from({ length: 7 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (6 - i));
  return {
    date: date.toISOString().split('T')[0],
    aqi: Math.floor(Math.random() * 150) + 30,
    dominantPollutant: ['PM2.5', 'PM10', 'NO2', 'O3'][Math.floor(Math.random() * 4)]
  };
});

export const mockGlobalData = [
  { city: 'New York', country: 'US', lat: 40.7128, lon: -74.0060, aqi: 45, dominantPollutant: 'PM2.5' },
  { city: 'London', country: 'UK', lat: 51.5074, lon: -0.1278, aqi: 65, dominantPollutant: 'NO2' },
  { city: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503, aqi: 55, dominantPollutant: 'O3' },
  { city: 'Delhi', country: 'IN', lat: 28.6139, lon: 77.2090, aqi: 185, dominantPollutant: 'PM2.5' },
  { city: 'Beijing', country: 'CN', lat: 39.9042, lon: 116.4074, aqi: 165, dominantPollutant: 'PM10' },
  { city: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522, aqi: 35, dominantPollutant: 'O3' },
  { city: 'Sydney', country: 'AU', lat: -33.8688, lon: 151.2093, aqi: 25, dominantPollutant: 'PM2.5' },
  { city: 'São Paulo', country: 'BR', lat: -23.5505, lon: -46.6333, aqi: 75, dominantPollutant: 'NO2' }
];