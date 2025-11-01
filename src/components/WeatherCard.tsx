import { Card } from "@/components/ui/card";
import { WeatherData } from "@/types/weather";
import { Cloud, CloudRain, Sun, CloudDrizzle, CloudLightning, Wind, Droplets, Navigation } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface WeatherCardProps {
  weather: WeatherData;
  onClick?: () => void;
  temperatureUnit?: 'celsius' | 'fahrenheit';
}

const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return "bg-green-500/80";
  if (aqi <= 100) return "bg-yellow-500/80";
  if (aqi <= 150) return "bg-orange-500/80";
  return "bg-red-500/80";
};

const getWeatherIcon = (condition: string) => {
  const iconClass = "w-12 h-12";
  switch (condition.toLowerCase()) {
    case "clear":
      return <Sun className={iconClass} />;
    case "clouds":
      return <Cloud className={iconClass} />;
    case "rain":
      return <CloudRain className={iconClass} />;
    case "drizzle":
      return <CloudDrizzle className={iconClass} />;
    case "thunderstorm":
      return <CloudLightning className={iconClass} />;
    default:
      return <Cloud className={iconClass} />;
  }
};

const getWeatherGradient = (condition: string) => {
  switch (condition.toLowerCase()) {
    case "clear":
      return "from-orange-400/20 to-yellow-400/20 hover:from-orange-400/30 hover:to-yellow-400/30";
    case "rain":
    case "drizzle":
      return "from-blue-500/20 to-blue-700/20 hover:from-blue-500/30 hover:to-blue-700/30";
    case "thunderstorm":
      return "from-purple-500/20 to-blue-800/20 hover:from-purple-500/30 hover:to-blue-800/30";
    default:
      return "from-gray-400/20 to-gray-600/20 hover:from-gray-400/30 hover:to-gray-600/30";
  }
};

export const WeatherCard = ({ weather, onClick, temperatureUnit = 'celsius' }: WeatherCardProps) => {
  const convertTemp = (temp: number) => {
    return temperatureUnit === 'fahrenheit' ? Math.round((temp * 9/5) + 32) : temp;
  };
  const tempSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';
  return (
    <Card
      onClick={onClick}
      className={`
        relative overflow-hidden cursor-pointer
        backdrop-blur-lg bg-gradient-to-br ${getWeatherGradient(weather.condition)}
        border border-white/20 shadow-lg
        transition-all duration-300 hover:scale-105 hover:shadow-xl
        animate-fade-in-up
      `}
    >
      <div className="p-6">
        {/* Header with AQI Badge */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-foreground">
              {weather.district}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              {weather.condition}
            </p>
            <Badge className={`mt-2 ${getAqiColor(weather.aqi)} text-white border-0`}>
              AQI: {weather.aqi} - {weather.aqiLevel}
            </Badge>
          </div>
          <div className="text-primary">
            {getWeatherIcon(weather.condition)}
          </div>
        </div>

        {/* Temperature */}
        <div className="mb-4">
          <div className="text-5xl font-bold text-foreground">
            {convertTemp(weather.temp)}{tempSymbol}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Feels like {convertTemp(weather.feelsLike)}{tempSymbol}
          </p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Droplets className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Wind className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{weather.windSpeed} km/h</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Navigation className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{weather.windDirection}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <CloudRain className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">{weather.rainChance}%</span>
          </div>
        </div>
      </div>

      {/* Glass effect overlay */}
      <div className="absolute inset-0 bg-white/5 pointer-events-none" />
    </Card>
  );
};
