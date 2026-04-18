import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { HistoryProvider } from './context/HistoryContext';
import { Navbar } from './components/Navbar';
import { Translator } from './components/Translator';
import { Pricing } from './components/Pricing';
import { Enterprise } from './components/Enterprise';
import { Profile } from './components/Profile';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Auth } from './components/Auth';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { HistoryItem } from './types';

const Footer: React.FC = () => {
    const { t } = useLanguage();
    return (
        <footer className="bg-white dark:bg-apple-cardDark border-t border-gray-200 dark:border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-xl font-bold tracking-tight text-apple-textLight dark:text-white mb-4 block">
                            Kurdish<span className="text-apple-blue">Flow</span>
                        </span>
                        <p className="text-sm text-apple-gray leading-relaxed">
                            Breaking language barriers with precision and elegance. The most advanced Kurdish translation engine available today.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="font-semibold text-apple-textLight dark:text-white mb-4">Product</h4>
                        <ul className="space-y-3 text-sm text-apple-gray">
                            <li><a href="#" className="hover:text-apple-blue transition-colors">Translate</a></li>
                            <li><a href="#pricing" className="hover:text-apple-blue transition-colors">Pricing</a></li>
                            <li><a href="#enterprise" className="hover:text-apple-blue transition-colors">Enterprise</a></li>
                            <li><a href="#" className="hover:text-apple-blue transition-colors">API Docs</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-apple-textLight dark:text-white mb-4">Company</h4>
                        <ul className="space-y-3 text-sm text-apple-gray">
                            <li><a href="#" className="hover:text-apple-blue transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-apple-blue transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-apple-blue transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-apple-blue transition-colors">Press</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-apple-textLight dark:text-white mb-4">Legal</h4>
                        <ul className="space-y-3 text-sm text-apple-gray">
                            <li><a href="#" className="hover:text-apple-blue transition-colors">{t('footer_privacy')}</a></li>
                            <li><a href="#" className="hover:text-apple-blue transition-colors">{t('footer_terms')}</a></li>
                            <li><a href="#" className="hover:text-apple-blue transition-colors">Cookie Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-apple-gray">
                        &copy; {new Date().getFullYear()} KurdishFlow. {t('footer_rights')}
                    </p>
                    <div className="flex space-x-6">
                        <a href="#" className="text-apple-gray hover:text-apple-textLight dark:hover:text-white transition-colors"><Github size={20} /></a>
                        <a href="#" className="text-apple-gray hover:text-apple-textLight dark:hover:text-white transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-apple-gray hover:text-apple-textLight dark:hover:text-white transition-colors"><Linkedin size={20} /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<HistoryItem | null>(null);

  // Function to determine what to render
  const renderContent = () => {
    if (currentView === 'landing') {
        return (
            <>
                <section id="home" className="min-h-[90vh] flex flex-col justify-center">
                    <Translator initialData={selectedHistoryItem} />
                </section>
                <section id="features" className="bg-gray-50 dark:bg-white/5">
                    <Features />
                </section>
                <section id="testimonials">
                    <Testimonials />
                </section>
                <section id="pricing" className="bg-gray-50 dark:bg-white/5">
                    <Pricing />
                </section>
                <section id="enterprise">
                    <Enterprise />
                </section>
                <Footer />
            </>
        );
    } else if (currentView === 'auth') {
        return <Auth onLogin={() => { setIsLoggedIn(true); setCurrentView('profile'); }} />;
    } else if (currentView === 'profile') {
        return <Profile onOpen={(item) => {
            setSelectedHistoryItem(item);
            setCurrentView('landing');
            // Scroll to home after a brief delay to allow rendering
            setTimeout(() => {
                const element = document.getElementById('home');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }} />;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-apple-bgLight dark:bg-apple-bgDark transition-colors duration-300">
      <Navbar 
        onNavigate={(view) => {
            setCurrentView(view);
            if (view !== 'landing') {
                setSelectedHistoryItem(null); // Clear selected item when navigating away from translator via nav
            }
        }} 
        currentView={currentView} 
      />
      <main className="pt-16">
        {renderContent()}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <HistoryProvider>
          <AppContent />
        </HistoryProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;