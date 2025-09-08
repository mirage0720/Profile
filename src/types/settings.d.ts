interface UserPreferences {
  language: "ko" | "en" | "ja";
  fontSize: "small" | "medium" | "large";
  notifications: {
    email: boolean;
    push: boolean;
    desktop: boolean;
  };
  colorScheme: "system" | "light" | "dark";
}

interface PreferencesContextType {
  preferences: UserPreferences;
}

interface PreferencesContextActionType {
  updateLanguage: (language: UserPreferences["language"]) => void;
  updateFontSize: (fontsize: UserPreferences["fontsize"]) => void;
  updateNotifications: (
    key: keyof UserPreferences["notifications"],
    value: boolean
  ) => void;
  updateColorScheme: (scheme: UserPreferences["colorScheme"]) => void;
}
