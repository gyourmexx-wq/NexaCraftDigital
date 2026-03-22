import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchModal from './components/SearchModal';
import Sidebar from './components/Sidebar';
import Chatbot from './components/Chatbot';
import ContactPage from './pages/ContactPage';
import StartProjectPage from './pages/StartProjectPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import IndustriesPage from './pages/IndustriesPage';
import AIVisibilityPage from './pages/AIVisibilityPage';
import SolutionsPage from './pages/SolutionsPage';
import SearchPage from './pages/Search';
import CorporateWebsites from './pages/services/CorporateWebsites';
import CustomWebApps from './pages/services/CustomWebApps';
import ResponsiveDesign from './pages/services/ResponsiveDesign';
import NativeApps from './pages/services/NativeApps';
import PWA from './pages/services/PWA';
import AdminPage from './pages/AdminPage';

export type Theme = 'light' | 'dark' | 'vibrant';

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme') as Theme;
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const isAdminPage = location.pathname === '/admin';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.remove('light', 'dark', 'vibrant');
    document.documentElement.classList.add(theme);
  }, [theme]);

  return (
    <div className="min-h-screen font-sans transition-colors duration-300">
      {!isAdminPage && (
        <>
          <Navbar theme={theme} setTheme={setTheme} onSearchClick={() => setIsSearchOpen(true)} />
          <Sidebar onSearchClick={() => setIsSearchOpen(true)} />
        </>
      )}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/ai-visibility" element={<AIVisibilityPage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/corporate-websites" element={<CorporateWebsites />} />
          <Route path="/services/custom-web-apps" element={<CustomWebApps />} />
          <Route path="/services/responsive-design" element={<ResponsiveDesign />} />
          <Route path="/services/native-apps" element={<NativeApps />} />
          <Route path="/services/pwa" element={<PWA />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/start-project" element={<StartProjectPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </main>
      {!isAdminPage && (
        <>
          <Footer />
          <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
          <Chatbot />
          <a 
            href="https://wa.me/2348067371786" 
            target="_blank" 
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-40"
          >
            <MessageSquare size={28} />
          </a>
        </>
      )}
    </div>
  );
}
