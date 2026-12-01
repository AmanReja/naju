import { createContext, useContext, useState, useEffect } from "react";

export const SettingsContext = createContext(null);

export const SettingsContextProvider = ({ children }) => {
  // 1. Initialize state from localStorage or system preference
  const [setting, setSetting] = useState(() => {
    try {
      const savedSettings = localStorage.getItem("app_settings");
      if (savedSettings) {
        return JSON.parse(savedSettings);
      }
      
      // Optional fallback: detect system dark mode preference
      const prefersDark =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

      return {
        theme: prefersDark ? "dark" : "light",
      };
    } catch (error) {
      console.error("Error reading settings from localStorage:", error);
      return { theme: "light" };
    }
  });

  // 2. Synchronize setting to localStorage and update <html> class
  useEffect(() => {
    try {
      // Save state to localStorage
      localStorage.setItem("app_settings", JSON.stringify(setting));

      // Toggle Tailwind 'dark' class on root element
      const root = document.documentElement;
      if (setting.theme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    } catch (error) {
      console.error("Error writing settings to localStorage:", error);
    }
  }, [setting]);

  // Helper function to easily toggle theme
  const toggleTheme = () => {
    setSetting((prev) => ({
      ...prev,
      theme: prev.theme === "dark" ? "light" : "dark",
    }));
  };

  return (
    <SettingsContext.Provider value={{ setting, setSetting, toggleTheme }}>
      {children}
    </SettingsContext.Provider>
  );
};

// 3. Custom hook for easier access across your app
export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsContextProvider");
  }
  return context;
};