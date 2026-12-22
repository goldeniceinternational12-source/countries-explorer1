import { Link } from "react-router-dom";
import { Globe2, Moon, Sun } from "lucide-react";

export default function Header({ darkMode, toggleTheme }) {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-xl dark:border-gray-700 dark:bg-gray-900/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">

        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
            <Globe2 size={25} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              World<span className="text-blue-600">Explorer</span>
            </h1>

            <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
              Discover our world
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-5">
          <span className="hidden text-sm font-semibold text-gray-500 dark:text-gray-400 sm:block">
            Explore the world with us
          </span>

          <button
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:bg-gray-800 dark:text-yellow-400"
            aria-label="Toggle colour theme"
            title="Toggle theme"
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

      </div>
    </header>
  );
}