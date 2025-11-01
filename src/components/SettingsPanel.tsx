import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { UserSettings } from "@/types/weather";
import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
  settings: UserSettings;
  onSettingsChange: (settings: UserSettings) => void;
}

export const SettingsPanel = ({ open, onClose, settings, onSettingsChange }: SettingsPanelProps) => {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Settings
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Temperature Unit */}
          <div className="space-y-2">
            <Label htmlFor="temp-unit" className="text-base font-medium">
              Temperature Unit
            </Label>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <span className="text-sm">Celsius (°C)</span>
              <Switch
                id="temp-unit"
                checked={settings.temperatureUnit === 'fahrenheit'}
                onCheckedChange={(checked) =>
                  onSettingsChange({
                    ...settings,
                    temperatureUnit: checked ? 'fahrenheit' : 'celsius',
                  })
                }
              />
              <span className="text-sm">Fahrenheit (°F)</span>
            </div>
          </div>

          {/* Rain Alert Threshold */}
          <div className="space-y-3">
            <Label className="text-base font-medium">
              Rain Alert Threshold: {settings.rainAlertThreshold}%
            </Label>
            <p className="text-xs text-muted-foreground">
              Get notified when rain chance exceeds this value
            </p>
            <Slider
              value={[settings.rainAlertThreshold]}
              onValueChange={(value) =>
                onSettingsChange({
                  ...settings,
                  rainAlertThreshold: value[0],
                })
              }
              min={30}
              max={90}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>30%</span>
              <span>90%</span>
            </div>
          </div>
        </div>

        <Button onClick={onClose} className="w-full">
          Save Settings
        </Button>
      </DialogContent>
    </Dialog>
  );
};
