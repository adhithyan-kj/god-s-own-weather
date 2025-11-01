import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { WeatherData } from "@/types/weather";
import { CloudRain, AlertTriangle, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

interface RainAlertsProps {
  weatherData: WeatherData[];
  threshold: number;
  homeDistrict?: string;
  onSetHomeDistrict: (district: string) => void;
}

export const RainAlerts = ({ weatherData, threshold, homeDistrict, onSetHomeDistrict }: RainAlertsProps) => {
  const [showDistrictDialog, setShowDistrictDialog] = useState(false);
  
  const rainyDistricts = weatherData.filter(
    (weather) => weather.rainChance >= threshold
  );

  const homeDistrictWeather = homeDistrict 
    ? weatherData.find(w => w.district === homeDistrict)
    : null;

  const showHomeDistrictAlert = homeDistrictWeather && homeDistrictWeather.rainChance >= threshold;

  if (rainyDistricts.length === 0 && !showHomeDistrictAlert) return null;

  return (
    <>
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="mb-6"
        >
          <Alert className="bg-gradient-to-r from-blue-500/20 to-blue-700/20 border-blue-500/30 backdrop-blur-sm">
            <CloudRain className="h-5 w-5 text-blue-500" />
            <AlertTitle className="text-lg font-bold flex items-center gap-2 justify-between">
              <span className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                Rain Alert
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDistrictDialog(true)}
                className="text-xs gap-1"
              >
                <MapPin className="w-3 h-3" />
                {homeDistrict ? `${homeDistrict}` : 'Set my district'}
              </Button>
            </AlertTitle>
            <AlertDescription className="mt-2">
              {showHomeDistrictAlert && (
                <div className="mb-3 p-3 bg-blue-600/30 rounded-lg border border-blue-400/30">
                  <p className="font-bold text-blue-100 mb-1">⚠️ Your District Alert</p>
                  <p className="text-sm">
                    High chance of rain in <span className="font-bold">{homeDistrict}</span> ({homeDistrictWeather?.rainChance}%)
                  </p>
                </div>
              )}
              <p className="font-medium mb-2">
                High chance of rain in {rainyDistricts.length} district{rainyDistricts.length > 1 ? 's' : ''}:
              </p>
              <div className="flex flex-wrap gap-2">
                {rainyDistricts.map((weather) => (
                  <span
                    key={weather.district}
                    className="px-3 py-1 bg-blue-500/30 rounded-full text-sm font-medium"
                  >
                    {weather.district} ({weather.rainChance}%)
                  </span>
                ))}
              </div>
            </AlertDescription>
          </Alert>
        </motion.div>
      </AnimatePresence>

      <Dialog open={showDistrictDialog} onOpenChange={setShowDistrictDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Select Your District</DialogTitle>
            <DialogDescription>
              Choose your district to receive personalized rain alerts
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {weatherData.map((weather) => (
              <Button
                key={weather.district}
                variant={homeDistrict === weather.district ? "default" : "outline"}
                className="justify-start"
                onClick={() => {
                  onSetHomeDistrict(weather.district);
                  setShowDistrictDialog(false);
                }}
              >
                <MapPin className="w-4 h-4 mr-2" />
                {weather.district}
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
