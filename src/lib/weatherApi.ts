import { WeatherData, ForecastDay, KERALA_DISTRICTS } from "@/types/weather";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || ""; // Add your API key to .env.local file
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Mock data for demonstration - replace with real API calls when API key is added
const generateMockWeather = (district: string): WeatherData => {
  const conditions = ["Clear", "Clouds", "Rain", "Drizzle", "Thunderstorm"];
  const icons = ["01d", "02d", "03d", "09d", "10d", "11d", "13d"];
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  
  const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
  const randomIcon = icons[Math.floor(Math.random() * icons.length)];
  const randomDirection = directions[Math.floor(Math.random() * directions.length)];
  
  // Mountain districts (Idukki, Wayanad) have better AQI
  const isMountainDistrict = ["Idukki", "Wayanad"].includes(district);
  const isMetroDistrict = ["Ernakulam", "Thiruvananthapuram", "Kozhikode"].includes(district);
  
  let aqi = isMountainDistrict ? Math.floor(Math.random() * 30) + 10 : // 10-40 Good
            isMetroDistrict ? Math.floor(Math.random() * 50) + 50 : // 50-100 Moderate
            Math.floor(Math.random() * 40) + 30; // 30-70 Good to Moderate
  
  const getAqiLevel = (aqi: number) => {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive Groups";
    return "Unhealthy";
  };
  
  return {
    district,
    temp: Math.floor(Math.random() * 15) + 20, // 20-35°C
    feelsLike: Math.floor(Math.random() * 15) + 22,
    condition: randomCondition,
    humidity: Math.floor(Math.random() * 40) + 50, // 50-90%
    windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h
    windDirection: randomDirection,
    icon: randomIcon,
    aqi: aqi,
    aqiLevel: getAqiLevel(aqi),
    uvIndex: Math.floor(Math.random() * 8) + 3, // 3-10
    sunrise: "06:15 AM",
    sunset: "06:30 PM",
    rainChance: randomCondition === "Rain" || randomCondition === "Drizzle" ? 
               Math.floor(Math.random() * 30) + 60 : 
               Math.floor(Math.random() * 40) + 10,
    forecast: generateMockForecast(),
  };
};

const generateMockForecast = (): ForecastDay[] => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  return days.map((day) => ({
    date: day,
    temp: Math.floor(Math.random() * 10) + 25,
    condition: ["Clear", "Clouds", "Rain"][Math.floor(Math.random() * 3)],
    icon: ["01d", "02d", "09d"][Math.floor(Math.random() * 3)],
  }));
};

export const fetchWeatherForDistrict = async (
  district: string,
  lat: number,
  lon: number
): Promise<WeatherData> => {
  console.log('Fetching weather for:', district, 'API Key:', API_KEY ? 'Present' : 'Missing');
  
  // If API key is not set, return mock data
  if (!API_KEY) {
    console.warn('Using mock weather data. Please set a valid OpenWeatherMap API key in .env.local file');
    return new Promise((resolve) => {
      setTimeout(() => resolve(generateMockWeather(district)), 300);
    });
  }

  try {
    // Current weather
    const weatherUrl = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;
    console.log('Fetching from URL:', weatherUrl);
    
    const currentResponse = await fetch(weatherUrl);
    if (!currentResponse.ok) {
      console.error('Weather API Error:', await currentResponse.text());
      throw new Error(`Weather API returned ${currentResponse.status}`);
    }
    const currentData = await currentResponse.json();
    console.log('Weather data received:', currentData);

    // 5-day forecast
    const forecastResponse = await fetch(
      `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const forecastData = await forecastResponse.json();

    // Process forecast (get one per day)
    const forecast: ForecastDay[] = [];
    const seenDates = new Set<string>();

    forecastData.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000).toLocaleDateString("en-US", {
        weekday: "short",
      });
      if (!seenDates.has(date) && forecast.length < 5) {
        seenDates.add(date);
        forecast.push({
          date,
          temp: Math.round(item.main.temp),
          condition: item.weather[0].main,
          icon: item.weather[0].icon,
        });
      }
    });

    // Determine wind direction from degrees
    const windDeg = currentData.wind.deg || 0;
    const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    const windDirection = directions[Math.round(windDeg / 45) % 8];

    // Calculate AQI (would need separate API call in production)
    const isMountainDistrict = ["Idukki", "Wayanad"].includes(district);
    const isMetroDistrict = ["Ernakulam", "Thiruvananthapuram", "Kozhikode"].includes(district);
    const aqi = isMountainDistrict ? 30 : isMetroDistrict ? 75 : 50;
    
    const getAqiLevel = (aqi: number) => {
      if (aqi <= 50) return "Good";
      if (aqi <= 100) return "Moderate";
      if (aqi <= 150) return "Unhealthy for Sensitive Groups";
      return "Unhealthy";
    };

    return {
      district,
      temp: Math.round(currentData.main.temp),
      feelsLike: Math.round(currentData.main.feels_like),
      condition: currentData.weather[0].main,
      humidity: currentData.main.humidity,
      windSpeed: Math.round(currentData.wind.speed * 3.6), // m/s to km/h
      windDirection: windDirection,
      icon: currentData.weather[0].icon,
      aqi: aqi,
      aqiLevel: getAqiLevel(aqi),
      uvIndex: 6, // Would need separate API call
      sunrise: new Date((currentData.sys.sunrise || 0) * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      sunset: new Date((currentData.sys.sunset || 0) * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      rainChance: currentData.rain ? Math.min(Math.round((currentData.rain['1h'] || 0) * 10), 100) : (currentData.clouds?.all || 30),
      forecast,
    };
  } catch (error) {
    console.error(`Error fetching weather for ${district}:`, error);
    return generateMockWeather(district);
  }
};

export const fetchAllDistrictsWeather = async (): Promise<WeatherData[]> => {
  const promises = KERALA_DISTRICTS.map((district) =>
    fetchWeatherForDistrict(district.name, district.lat, district.lon)
  );
  return Promise.all(promises);
};
