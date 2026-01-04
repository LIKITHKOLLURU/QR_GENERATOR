import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, QrCode } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext.jsx';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#212B36] dark:bg-gray-900 border-b border-gray-800 transition-colors shadow-lg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <QrCode className="w-7 h-7 text-white dark:text-blue-400" />
            <span className="text-xl font-bold text-white dark:text-white">
              QR Generator
            </span>
          </Link>

          <nav className="flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive('/')
                  ? 'bg-blue-600 text-white'
                  : 'text-white dark:text-gray-300 hover:bg-gray-800 dark:hover:bg-gray-800'
              }`}
            >
              Generate
            </Link>
            <Link
              to="/history"
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive('/history')
                  ? 'bg-blue-600 text-white'
                  : 'text-white dark:text-gray-300 hover:bg-gray-800 dark:hover:bg-gray-800'
              }`}
            >
              History
            </Link>

            <button
              onClick={toggleTheme}
              className="ml-2 p-2 rounded-lg text-white dark:text-gray-300 hover:bg-gray-800 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
