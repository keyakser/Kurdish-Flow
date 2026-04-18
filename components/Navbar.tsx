import React, { useState } from 'react';
import { Globe, Menu, X, Moon, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { LANGUAGES } from '../constants';
import { SupportedLanguage } from '../types';

interface NavbarProps {
  onNavigate: (view: string) => void;
  currentView: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const { language, setLanguage, t } = useLanguage();
  const { isDarkMode, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  const handleLangSelect = (code: SupportedLanguage) => {
    setLanguage(code);
    setIsLangOpen(false);
  };

  const handleScrollTo = (id: string) => {
    // If we are not on the landing page view (e.g. Profile), go there first
    onNavigate('landing');
    
    // Wait for render if necessary, but typically with React state update it triggers re-render.
    // We use setTimeout to allow the view to switch before scrolling.
    setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, 100);
    setIsMenuOpen(false);
  };

  const navClass = "cursor-pointer px-4 py-2 text-sm font-medium transition-colors duration-200 text-apple-gray hover:text-apple-textLight dark:hover:text-white";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 bg-opacity-70 backdrop-blur-md bg-apple-bgLight/80 dark:bg-apple-bgDark/80 border-b border-gray-200 dark:border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => handleScrollTo('home')}>
            <span className="text-xl font-bold tracking-tight text-apple-textLight dark:text-white">
              Kurdish<span className="text-apple-blue">Flow</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-2">
            <button onClick={() => handleScrollTo('home')} className={navClass}>{t('nav_translate')}</button>
            <button onClick={() => onNavigate('profile')} className={navClass}>{t('nav_history')}</button>
            <button onClick={() => handleScrollTo('pricing')} className={navClass}>{t('nav_pricing')}</button>
            <button onClick={() => handleScrollTo('enterprise')} className={navClass}>{t('nav_enterprise')}</button>
            
            {/* Divider */}
            <div className="h-4 w-[1px] bg-gray-300 dark:bg-gray-700 mx-2"></div>

            {/* Language Selector */}
            <div className="relative">
              <button 
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
              >
                <Globe className="w-4 h-4 text-apple-textLight dark:text-white" />
              </button>
              
              {isLangOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setIsLangOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-apple-cardDark rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 z-20 py-2 max-h-80 overflow-y-auto">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLangSelect(lang.code)}
                        className={`w-full text-left px-4 py-2 text-sm flex justify-between items-center
                          ${language === lang.code ? 'text-apple-blue bg-apple-blue/10' : 'text-apple-textLight dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'}
                        `}
                      >
                        <span>{lang.nativeName}</span>
                        {language === lang.code && <span className="w-1.5 h-1.5 rounded-full bg-apple-blue"></span>}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-yellow-400" />
              ) : (
                <Moon className="w-4 h-4 text-apple-textLight" />
              )}
            </button>

            {/* Auth Button */}
            <button 
                onClick={() => onNavigate('auth')}
                className="ml-4 bg-apple-textLight dark:bg-white text-white dark:text-black px-4 py-1.5 rounded-full text-sm font-medium hover:scale-105 transition-transform duration-200"
            >
              {t('nav_login')}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-apple-gray hover:text-apple-textLight dark:hover:text-white"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-apple-bgLight dark:bg-apple-bgDark border-b border-gray-200 dark:border-white/10 backdrop-blur-md">
          <button onClick={() => handleScrollTo('home')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-apple-textLight dark:text-white hover:bg-gray-200 dark:hover:bg-white/10">{t('nav_translate')}</button>
          <button onClick={() => { onNavigate('profile'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-apple-textLight dark:text-white hover:bg-gray-200 dark:hover:bg-white/10">{t('nav_history')}</button>
          <button onClick={() => handleScrollTo('pricing')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-apple-textLight dark:text-white hover:bg-gray-200 dark:hover:bg-white/10">{t('nav_pricing')}</button>
          <button onClick={() => handleScrollTo('enterprise')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-apple-textLight dark:text-white hover:bg-gray-200 dark:hover:bg-white/10">{t('nav_enterprise')}</button>
          <button onClick={() => { onNavigate('auth'); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-apple-blue">{t('nav_login')}</button>
        </div>
      )}
    </nav>
  );
};