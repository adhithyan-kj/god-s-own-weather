import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { WeatherData } from "@/types/weather";
import { Cloud, CloudRain, Sun, CloudDrizzle, CloudLightning, Wind, Droplets, Thermometer, Navigation, Sunrise, Sunset, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface WeatherDetailProps {
  weather: WeatherData | null;
  open: boolean;
  onClose: () => void;
  temperatureUnit?: 'celsius' | 'fahrenheit';
}

const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return "bg-green-500";
  if (aqi <= 100) return "bg-yellow-500";
  if (aqi <= 150) return "bg-orange-500";
  return "bg-red-500";
};

const getUvLevel = (uv: number) => {
  if (uv <= 2) return "Low";
  if (uv <= 5) return "Moderate";
  if (uv <= 7) return "High";
  if (uv <= 10) return "Very High";
  return "Extreme";
};

const getWeatherIcon = (condition: string, className: string = "w-6 h-6") => {
  switch (condition.toLowerCase()) {
    case "clear":
      return <Sun className={className} />;
    case "clouds":
      return <Cloud className={className} />;
    case "rain":
      return <CloudRain className={className} />;
    case "drizzle":
      return <CloudDrizzle className={className} />;
    case "thunderstorm":
      return <CloudLightning className={className} />;
    default:
      return <Cloud className={className} />;
  }
};

export const WeatherDetail = ({ weather, open, onClose, temperatureUnit = 'celsius' }: WeatherDetailProps) => {
  if (!weather) return null;

  const convertTemp = (temp: number) => {
    return temperatureUnit === 'fahrenheit' ? Math.round((temp * 9/5) + 32) : temp;
  };
  const tempSymbol = temperatureUnit === 'celsius' ? '°C' : '°F';

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">{weather.district}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Weather */}
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Current Weather</p>
                <p className="text-6xl font-bold">{convertTemp(weather.temp)}{tempSymbol}</p>
                <p className="text-lg text-muted-foreground mt-2">
                  Feels like {convertTemp(weather.feelsLike)}{tempSymbol}
                </p>
                <Badge className={`mt-3 ${getAqiColor(weather.aqi)} text-white border-0`}>
                  AQI: {weather.aqi} - {weather.aqiLevel}
                </Badge>
              </div>
              <div className="text-primary">
                {getWeatherIcon(weather.condition, "w-24 h-24")}
              </div>
            </div>
            <p className="text-xl font-semibold text-foreground">{weather.condition}</p>
            <p className="text-sm text-muted-foreground mt-2">Rain chance: {weather.rainChance}%</p>
          </Card>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Card className="p-4 backdrop-blur-sm bg-card/50">
              <div className="flex items-center gap-3 mb-2">
                <Droplets className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Humidity</span>
              </div>
              <p className="text-2xl font-bold">{weather.humidity}%</p>
            </Card>

            <Card className="p-4 backdrop-blur-sm bg-card/50">
              <div className="flex items-center gap-3 mb-2">
                <Wind className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Wind</span>
              </div>
              <p className="text-2xl font-bold">{weather.windSpeed} km/h</p>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <Navigation className="w-3 h-3" /> {weather.windDirection}
              </p>
            </Card>

            <Card className="p-4 backdrop-blur-sm bg-card/50">
              <div className="flex items-center gap-3 mb-2">
                <Eye className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">UV Index</span>
              </div>
              <p className="text-2xl font-bold">{weather.uvIndex}</p>
              <p className="text-sm text-muted-foreground mt-1">{getUvLevel(weather.uvIndex)}</p>
            </Card>

            <Card className="p-4 backdrop-blur-sm bg-card/50">
              <div className="flex items-center gap-3 mb-2">
                <Sunrise className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Sunrise</span>
              </div>
              <p className="text-xl font-bold">{weather.sunrise}</p>
            </Card>

            <Card className="p-4 backdrop-blur-sm bg-card/50">
              <div className="flex items-center gap-3 mb-2">
                <Sunset className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Sunset</span>
              </div>
              <p className="text-xl font-bold">{weather.sunset}</p>
            </Card>

            <Card className="p-4 backdrop-blur-sm bg-card/50">
              <div className="flex items-center gap-3 mb-2">
                <CloudRain className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium text-muted-foreground">Rain Chance</span>
              </div>
              <p className="text-2xl font-bold">{weather.rainChance}%</p>
              <Progress value={weather.rainChance} className="mt-2" />
            </Card>
          </div>

          {/* 5-Day Forecast */}
          {weather.forecast && weather.forecast.length > 0 && (
            <div>
              <h3 className="text-xl font-bold mb-4">5-Day Forecast</h3>
              <div className="grid grid-cols-5 gap-2">
                {weather.forecast.map((day, index) => (
                  <Card
                    key={index}
                    className="p-3 text-center backdrop-blur-sm bg-card/50 hover:bg-card/70 transition-colors"
                  >
                    <p className="text-sm font-medium text-muted-foreground mb-2">
                      {day.date}
                    </p>
                    <div className="flex justify-center mb-2 text-primary">
                      {getWeatherIcon(day.condition, "w-8 h-8")}
                    </div>
                    <p className="text-lg font-bold">{convertTemp(day.temp)}{tempSymbol}</p>
                    <p className="text-xs text-muted-foreground mt-1">{day.condition}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
