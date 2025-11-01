export interface WeatherData {
  district: string;
  temp: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  icon: string;
  aqi: number;
  aqiLevel: string;
  uvIndex: number;
  sunrise: string;
  sunset: string;
  rainChance: number;
  forecast?: ForecastDay[];
}

export interface UserSettings {
  temperatureUnit: 'celsius' | 'fahrenheit';
  rainAlertThreshold: number;
  lastViewedDistrict: string | null;
  homeDistrict?: string;
}

export interface ForecastDay {
  date: string;
  temp: number;
  condition: string;
  icon: string;
}

export const KERALA_DISTRICTS = [
  { name: "Thiruvananthapuram", lat: 8.5241, lon: 76.9366 },
  { name: "Kollam", lat: 8.8932, lon: 76.6141 },
  { name: "Pathanamthitta", lat: 9.2648, lon: 76.7870 },
  { name: "Alappuzha", lat: 9.4981, lon: 76.3388 },
  { name: "Kottayam", lat: 9.5916, lon: 76.5222 },
  { name: "Idukki", lat: 9.9189, lon: 77.1025 },
  { name: "Ernakulam", lat: 9.9312, lon: 76.2673 },
  { name: "Thrissur", lat: 10.5276, lon: 76.2144 },
  { name: "Palakkad", lat: 10.7867, lon: 76.6548 },
  { name: "Malappuram", lat: 11.0510, lon: 76.0711 },
  { name: "Kozhikode", lat: 11.2588, lon: 75.7804 },
  { name: "Wayanad", lat: 11.6854, lon: 76.1320 },
  { name: "Kannur", lat: 11.8745, lon: 75.3704 },
  { name: "Kasaragod", lat: 12.4996, lon: 74.9869 },
];
