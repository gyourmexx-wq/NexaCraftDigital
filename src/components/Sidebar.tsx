import React from 'react';
import { Search, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import LanguageSelector from './LanguageSelector';
import { cn } from '../lib/utils';

interface SidebarProps {
  onSearchClick: () => void;
}

const Sidebar = ({ onSearchClick }: SidebarProps) => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[60] hidden lg:flex flex-col gap-4">
      <div className="flex flex-col gap-4 p-3 glass-card border-white/10 shadow-2xl">
        <motion.button
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          onClick={onSearchClick}
          className="p-3 rounded-xl bg-white/5 hover:bg-brand-blue hover:text-white transition-all group relative"
          aria-label="Search"
        >
          <Search size={20} />
          <span className="absolute right-full mr-4 px-2 py-1 rounded bg-brand-dark text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Search (Ctrl+K)
          </span>
        </motion.button>

        <div className="h-px bg-white/10 w-full" />

        <div className="relative group">
          <div className="p-1">
            <LanguageSelector isSidebar />
          </div>
          <span className="absolute right-full mr-4 px-2 py-1 rounded bg-brand-dark text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Language
          </span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
