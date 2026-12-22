import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("world-explorer-theme");

    if (savedTheme) {
      return savedTheme === "dark";
    }

    return window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
  });

  useEffect(() => {
    localStorage.setItem(
      "world-explorer-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((previousMode) => !previousMode);
  };

  return (
    <div
      className={`app-container ${
        darkMode ? "dark-theme" : "light-theme"
      }`}
    >
      <Header
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/country/:code"
          element={<CountryDetails />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>

      <footer className="border-t border-gray-200 bg-white px-5 py-8 dark:border-gray-700 dark:bg-gray-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-extrabold text-gray-900 dark:text-white">
              World<span className="text-blue-600">Explorer</span>
            </p>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Discover the beauty of our world.
            </p>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400">
            Country information powered by REST Countries API.
          </p>

          <p className="text-xs font-semibold text-gray-400">
            © {new Date().getFullYear()} World Explorer
          </p>
        </div>
      </footer>
    </div>
  );
}