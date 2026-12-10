import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export const ThemeToggle = () => {
  const [light, setLight] = useState(() => document.documentElement.classList.contains("light"));

  const toggle = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* storage unavailable; the theme still switches for this visit */
    }
    setLight(next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:text-fg"
    >
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
};
