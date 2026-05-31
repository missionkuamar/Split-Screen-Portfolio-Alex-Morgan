// components/ThemeToggle.jsx
import React from 'react';
import { useTheme } from '../App';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 z-50 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 p-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 backdrop-blur-sm"
      aria-label="Toggle dark mode"
    >
      {theme === 'light' ? (
        <i className="fas fa-moon text-xl"></i>
      ) : (
        <i className="fas fa-sun text-xl text-yellow-400"></i>
      )}
    </button>
  );
};

export default ThemeToggle;