import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search districts..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-10 backdrop-blur-sm bg-card/50 border-primary/20 focus:border-primary transition-colors"
      />
    </div>
  );
};
