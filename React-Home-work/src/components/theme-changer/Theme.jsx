import React from "react";
import { useTheme } from "./components/theme-changer/Theme-Context";

function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  return (
    <>
      <h1>{theme.toUpperCase()} MODE</h1>
      <button onClick={toggleTheme}>
        Switch to {theme === "light" ? "Dark" : "Light"}
      </button>
    </>
  );
}

export default ThemeSwitcher;
