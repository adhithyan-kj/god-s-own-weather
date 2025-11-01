import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { WeatherCard } from "@/components/WeatherCard";
import { WeatherDetail } from "@/components/WeatherDetail";
import { SearchBar } from "@/components/SearchBar";
import { SettingsPanel } from "@/components/SettingsPanel";
import { RainAlerts } from "@/components/RainAlerts";
import { Button } from "@/components/ui/button";
import { WeatherData, UserSettings } from "@/types/weather";
import { fetchAllDistrictsWeather } from "@/lib/weatherApi";
import { loadSettings, saveSettings } from "@/lib/userSettings";
import { RefreshCw, Palmtree, Settings } from "lucide-react";
import { toast } from "sonner";

const Index = () => {
  const [selectedWeather, setSelectedWeather] = useState<WeatherData | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [settings, setSettings] = useState<UserSettings>(loadSettings());
  const [showSettings, setShowSettings] = useState(false);

  const {
    data: weatherData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["weather"],
    queryFn: fetchAllDistrictsWeather,
    refetchInterval: 600000, // Refresh every 10 minutes
  });

  useEffect(() => {
    if (weatherData) {
      toast.success("Weather data updated!");

      // Auto-open last viewed district
      if (settings.lastViewedDistrict && !selectedWeather) {
        const district = weatherData.find(
          (w) => w.district === settings.lastViewedDistrict
        );
        if (district) {
          setSelectedWeather(district);
        }
      }
    }
  }, [weatherData]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const handleSetHomeDistrict = (districtName: string) => {
    setSettings({ ...settings, homeDistrict: districtName });
    toast.success(`${districtName} set as your home district!`);
  };

  const getBackgroundClass = () => {
    if (!selectedWeather)
      return "bg-gradient-to-br from-background via-primary/5 to-secondary/10";

    switch (selectedWeather.condition.toLowerCase()) {
      case "clear":
        return "bg-gradient-to-br from-orange-100 via-yellow-50 to-blue-50 dark:from-orange-950/30 dark:via-yellow-950/20 dark:to-blue-950/20";
      case "rain":
      case "drizzle":
        return "bg-gradient-to-br from-blue-200 via-blue-100 to-gray-100 dark:from-blue-950/40 dark:via-blue-900/30 dark:to-gray-900/30";
      case "thunderstorm":
        return "bg-gradient-to-br from-purple-200 via-blue-200 to-gray-200 dark:from-purple-950/40 dark:via-blue-950/30 dark:to-gray-900/30";
      case "clouds":
        return "bg-gradient-to-br from-gray-200 via-gray-100 to-blue-50 dark:from-gray-900/40 dark:via-gray-800/30 dark:to-blue-950/20";
      default:
        return "bg-gradient-to-br from-background via-primary/5 to-secondary/10";
    }
  };

  const filteredWeather = weatherData?.filter((weather) =>
    weather.district.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRefresh = () => {
    refetch();
    toast.info("Refreshing weather data...");
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-700 ${getBackgroundClass()}`}
    >
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-sky opacity-20" />
        <div className="container mx-auto px-4 py-12 relative z-10">
          <div className="text-center animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Palmtree className="w-10 h-10 text-primary animate-pulse" />
              <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                God's Own Weather
              </h1>
              <Palmtree className="w-10 h-10 text-primary animate-pulse" />
            </div>
            <p className="text-xl text-muted-foreground mb-8">
              Real-time weather updates for Kerala's 14 districts
            </p>

            {/* Search and Refresh */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
              <div className="flex gap-2">
                <Button
                  onClick={handleRefresh}
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm bg-card/50 border-primary/20 hover:bg-primary/10"
                >
                  <RefreshCw className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Refresh</span>
                </Button>
                <Button
                  onClick={() => setShowSettings(true)}
                  variant="outline"
                  size="lg"
                  className="backdrop-blur-sm bg-card/50 border-primary/20 hover:bg-primary/10"
                >
                  <Settings className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">Settings</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Rain Alerts */}
      {weatherData && (
        <div className="container mx-auto px-4 pt-6">
          <RainAlerts
            weatherData={weatherData}
            threshold={settings.rainAlertThreshold}
            homeDistrict={settings.homeDistrict}
            onSetHomeDistrict={handleSetHomeDistrict}
          />
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Stats Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {weatherData && (
            <>
              <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">
                  Average Temperature
                </p>
                <p className="text-3xl font-bold">
                  {Math.round(
                    weatherData.reduce((acc, w) => acc + w.temp, 0) /
                      weatherData.length
                  )}
                  {settings.temperatureUnit === "celsius" ? "°C" : "°F"}
                </p>
              </div>
              <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">
                  Rainy Districts
                </p>
                <p className="text-3xl font-bold">
                  {weatherData.filter((w) => w.rainChance >= 60).length}/14
                </p>
              </div>
              <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Best AQI</p>
                <p className="text-3xl font-bold">
                  {Math.min(...weatherData.map((w) => w.aqi))}
                </p>
              </div>
            </>
          )}
        </div>

        {/* Weather Cards Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(14)].map((_, i) => (
              <div
                key={i}
                className="h-64 rounded-lg bg-card/50 backdrop-blur-sm animate-pulse"
              />
            ))}
          </div>
        ) : filteredWeather && filteredWeather.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
            {filteredWeather.map((weather, index) => (
              <div
                key={weather.district}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <WeatherCard
                  weather={weather}
                  onClick={() => {
                    setSelectedWeather(weather);
                    setSettings({
                      ...settings,
                      lastViewedDistrict: weather.district,
                    });
                  }}
                  temperatureUnit={settings.temperatureUnit}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">
              No districts found matching "{searchQuery}"
            </p>
          </div>
        )}
      </main>

      {/* Detail Modal */}
      <WeatherDetail
        weather={selectedWeather}
        open={!!selectedWeather}
        onClose={() => setSelectedWeather(null)}
        temperatureUnit={settings.temperatureUnit}
      />

      {/* Settings Panel */}
      <SettingsPanel
        open={showSettings}
        onClose={() => setShowSettings(false)}
        settings={settings}
        onSettingsChange={setSettings}
      />

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center">
        <p className="text-sm text-muted-foreground">
          Weather data updates automatically every 10 minutes
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Choose your district to receive personalized rain alerts
          <br />
          Created by Adhithyan K J 2025
        </p>
      </footer>
    </div>
  );
};

export default Index;
