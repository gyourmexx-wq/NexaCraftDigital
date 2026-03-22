import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Search, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import LanguageSelector from './LanguageSelector';
import SearchModal from './SearchModal';
import { Theme } from '../App';

interface NavbarProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  onSearchClick: () => void;
}

const Navbar = ({ theme, setTheme, onSearchClick }: NavbarProps) => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const toggleTheme = () => {
    if (theme === 'light') setTheme('dark');
    else if (theme === 'dark') setTheme('vibrant');
    else setTheme('light');
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.aiVisibility'), href: '/ai-visibility' },
    { name: t('nav.solutions'), href: '/solutions' },
    { name: t('nav.industries'), href: '/industries' },
    { name: t('nav.services'), href: '/services' },
    { name: t('nav.portfolio'), href: '/#portfolio' },
    { name: t('nav.contact'), href: '/contact' },
  ];

  const isHomePage = location.pathname === '/';

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "bg-white/80 dark:bg-brand-dark/80 vibrant:bg-slate-900/80 backdrop-blur-lg shadow-md py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-brand-blue rounded-lg transform rotate-45 opacity-20 animate-pulse" />
            <div className="absolute inset-0 flex items-center justify-center text-brand-blue font-bold text-2xl">N</div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-orange rounded-sm" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-brand-blue rounded-sm" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden sm:block">
            NexaCraft<span className="text-brand-orange">Digital</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            link.href.startsWith('/#') && isHomePage ? (
              <a 
                key={link.name} 
                href={link.href.substring(1)} 
                className="font-medium hover:text-brand-orange transition-colors"
              >
                {link.name}
              </a>
            ) : (
              <Link 
                key={link.name} 
                to={link.href} 
                className="font-medium hover:text-brand-orange transition-colors"
              >
                {link.name}
              </Link>
            )
          ))}
          <motion.button 
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            onClick={toggleTheme}
            className={cn(
              "p-2.5 rounded-xl transition-all shadow-lg",
              theme === 'light' && "bg-slate-100 text-slate-600",
              theme === 'dark' && "bg-slate-800 text-slate-300",
              theme === 'vibrant' && "bg-gradient-to-tr from-brand-orange via-pink-500 to-brand-blue text-white"
            )}
            aria-label="Toggle Theme"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={theme}
                initial={{ y: 10, opacity: 0, rotate: -45 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: -10, opacity: 0, rotate: 45 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'light' && <Sun size={20} />}
                {theme === 'dark' && <Moon size={20} />}
                {theme === 'vibrant' && <Sparkles size={20} />}
              </motion.div>
            </AnimatePresence>
          </motion.button>
          <Link to="/start-project" className="btn-primary py-2 px-6 text-sm">
            {t('nav.startProject')}
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button 
            onClick={onSearchClick}
            className="p-2 text-slate-600 dark:text-slate-300"
          >
            <Search size={20} />
          </button>
          <LanguageSelector />
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className={cn(
              "p-2 rounded-lg transition-all",
              theme === 'light' && "bg-slate-100 text-slate-600",
              theme === 'dark' && "bg-slate-800 text-slate-300",
              theme === 'vibrant' && "bg-gradient-to-tr from-brand-orange via-pink-500 to-brand-blue text-white"
            )}
          >
            {theme === 'light' && <Sun size={20} />}
            {theme === 'dark' && <Moon size={20} />}
            {theme === 'vibrant' && <Sparkles size={20} />}
          </motion.button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-600 dark:text-slate-300"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-brand-dark border-t dark:border-slate-800 p-6 flex flex-col gap-4 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              link.href.startsWith('/#') && isHomePage ? (
                <a 
                  key={link.name} 
                  href={link.href.substring(1)} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium py-2 border-b dark:border-slate-800"
                >
                  {link.name}
                </a>
              ) : (
                <Link 
                  key={link.name} 
                  to={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium py-2 border-b dark:border-slate-800"
                >
                  {link.name}
                </Link>
              )
            ))}
            <Link to="/start-project" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary text-center mt-4">
              {t('nav.startProject')}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
