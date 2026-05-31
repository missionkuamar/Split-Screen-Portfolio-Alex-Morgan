// App.jsx
import React, { useState, useEffect, createContext, useContext } from 'react';
import ProfileSection from './components/ProfileSection';
import DynamicContent from './components/DynamicContent';
import ThemeToggle from './components/ThemeToggle';

// Theme Context for global dark mode state
const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

const App = () => {
  // Load theme from localStorage or default to 'light'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    return savedTheme || 'light';
  });

  // Apply theme to document element and persist
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="min-h-screen w-full bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        {/* Main split-screen layout: flex column on mobile, row on desktop */}
        <div className="flex flex-col lg:flex-row min-h-screen w-full max-w-[1600px] mx-auto">
          {/* Left Panel - Profile Section (takes full width on mobile, half on desktop) */}
          <div className="w-full lg:w-1/2 bg-white dark:bg-gray-800 shadow-xl lg:shadow-2xl z-10 transition-all duration-300">
            <ProfileSection />
          </div>
          
          {/* Right Panel - Dynamic Content */}
          <div className="w-full lg:w-1/2 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
            <DynamicContent />
          </div>
        </div>
        
        {/* Fixed Theme Toggle Button */}
        <ThemeToggle />
      </div>
    </ThemeContext.Provider>
  );
};

export default App;