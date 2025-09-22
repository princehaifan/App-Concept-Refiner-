import React from 'react';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
    onToggleTheme: () => void;
    currentTheme: 'light' | 'dark';
}

const Header: React.FC<HeaderProps> = ({ onToggleTheme, currentTheme }) => {
  return (
    <header className="relative text-center">
      <div className="absolute top-0 right-0">
        <ThemeToggle onToggleTheme={onToggleTheme} currentTheme={currentTheme} />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-600 dark:from-blue-400 dark:to-purple-500">
        App Concept Refiner
      </h1>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        Transform your raw app idea into a polished, development-ready description with the help of an AI product consultant.
      </p>
    </header>
  );
};

export default Header;