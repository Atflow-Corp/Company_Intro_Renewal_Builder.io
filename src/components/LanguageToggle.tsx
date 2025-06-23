import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { Language } from "@/lib/content";

interface LanguageToggleProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

export const LanguageToggle = ({
  currentLanguage,
  onLanguageChange,
}: LanguageToggleProps) => {
  return (
    <div className="flex items-center space-x-2">
      <Globe className="w-4 h-4 text-muted-foreground" />
      <div className="flex bg-muted rounded-lg p-1">
        <Button
          variant={currentLanguage === "ko" ? "default" : "ghost"}
          size="sm"
          onClick={() => onLanguageChange("ko")}
          className="text-xs px-3 py-1"
        >
          한국어
        </Button>
        <Button
          variant={currentLanguage === "en" ? "default" : "ghost"}
          size="sm"
          onClick={() => onLanguageChange("en")}
          className="text-xs px-3 py-1"
        >
          English
        </Button>
      </div>
    </div>
  );
};
