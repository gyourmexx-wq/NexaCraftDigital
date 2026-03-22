import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Globe, Zap, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      onClose();
    }
  };

  const suggestions = [
    { title: 'AI Visibility Services', link: '/ai-visibility' },
    { title: 'Custom Web Apps', link: '/services/custom-web-apps' },
    { title: 'Smart Chatbot Solutions', link: '/solutions' },
    { title: 'Hospitality Industry', link: '/industries' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-slate-800 overflow-hidden"
          >
            <form onSubmit={handleSearch} className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center gap-4">
              <Search className="text-slate-400" size={24} />
              <input
                ref={inputRef}
                type="text"
                placeholder={t('nav.searchPlaceholder') || "Search for services, solutions, industries..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 text-xl font-medium outline-none"
              />
              <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
                <X size={24} />
              </button>
            </form>
            
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400">Suggestions</div>
                <Link 
                  to="/search" 
                  onClick={onClose}
                  className="text-xs font-bold text-brand-blue flex items-center gap-1 hover:underline"
                >
                  View Full Search Page <ExternalLink size={12} />
                </Link>
              </div>
              <div className="grid gap-4">
                {suggestions.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.link}
                    onClick={onClose}
                    className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-brand-blue hover:text-white transition-all group"
                  >
                    <span className="font-medium">{item.title}</span>
                    <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="p-6 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center text-xs text-slate-400">
              <div className="flex gap-4">
                <span><kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 mr-1">ENTER</kbd> to search</span>
                <span><kbd className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 mr-1">ESC</kbd> to close</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap size={12} className="text-brand-orange" />
                Powered by NexaCraft Search
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
