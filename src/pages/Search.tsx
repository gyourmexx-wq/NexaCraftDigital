import React, { useState, useEffect } from 'react';
import { Search as SearchIcon, X, ArrowRight, Zap, Filter, Clock, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SearchPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Results' },
    { id: 'services', label: 'Services' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'industries', label: 'Industries' },
    { id: 'portfolio', label: 'Portfolio' },
  ];

  const results = [
    {
      id: 1,
      title: 'AI Visibility & SEO Optimization',
      category: 'services',
      desc: 'Boost your brand presence in the age of AI with our specialized AEO and SEO strategies.',
      link: '/ai-visibility'
    },
    {
      id: 2,
      title: 'Custom Enterprise ERP Solutions',
      category: 'solutions',
      desc: 'Streamline your business operations with our bespoke ERP and CRM integrations.',
      link: '/solutions'
    },
    {
      id: 3,
      title: 'Hospitality Digital Transformation',
      category: 'industries',
      desc: 'Revolutionizing guest experiences through smart technology and integrated systems.',
      link: '/industries'
    },
    {
      id: 4,
      title: 'Smart Chatbot Implementation',
      category: 'solutions',
      desc: '24/7 customer engagement with our advanced AI-driven conversational agents.',
      link: '/solutions'
    },
    {
      id: 5,
      title: 'FMCG Performance Analytics',
      category: 'industries',
      desc: 'Data-driven insights for fast-moving consumer goods to optimize supply chains.',
      link: '/industries'
    },
  ].filter(item => 
    (activeFilter === 'all' || item.category === activeFilter) &&
    (item.title.toLowerCase().includes(query.toLowerCase()) || item.desc.toLowerCase().includes(query.toLowerCase()))
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams({ q: query });
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 dark:bg-brand-dark">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Search NexaCraft</h1>
          <form onSubmit={handleSearch} className="relative group">
            <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-blue transition-colors" size={24} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for anything..."
              className="w-full bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-[2rem] py-6 pl-16 pr-6 text-xl font-medium focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/10 outline-none transition-all shadow-xl"
            />
            {query && (
              <button 
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            )}
          </form>
        </div>

        <div className="grid lg:grid-cols-4 gap-12">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                <Filter size={14} /> Filters
              </h3>
              <div className="flex flex-col gap-2">
                {filters.map(filter => (
                  <button
                    key={filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`text-left px-4 py-3 rounded-xl transition-all font-medium ${
                      activeFilter === filter.id 
                        ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                        : 'hover:bg-white dark:hover:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-brand-navy rounded-3xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/20 rounded-full blur-2xl -mr-8 -mt-8" />
              <h4 className="font-bold mb-4 relative z-10">Need Help?</h4>
              <p className="text-sm text-slate-400 mb-6 relative z-10">Can't find what you're looking for? Our team is here to assist you.</p>
              <Link to="/contact" className="text-brand-blue font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
                Contact Support <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-3">
            <div className="flex justify-between items-center mb-8">
              <div className="text-slate-500 font-medium">
                Showing {results.length} results {query && <span>for "{query}"</span>}
              </div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                <TrendingUp size={14} className="text-brand-orange" /> Popular Searches
              </div>
            </div>

            <div className="space-y-6">
              {results.length > 0 ? (
                results.map((result) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={result.id}
                    className="group p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 hover:border-brand-blue transition-all shadow-sm hover:shadow-xl"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-black uppercase tracking-widest text-brand-blue">
                        {result.category}
                      </span>
                      <Clock size={16} className="text-slate-300" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-blue transition-colors">{result.title}</h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{result.desc}</p>
                    <Link to={result.link} className="inline-flex items-center gap-2 text-brand-orange font-bold text-sm hover:gap-4 transition-all">
                      View Details <ArrowRight size={18} />
                    </Link>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-[2rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
                  <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
                    <SearchIcon size={32} className="text-slate-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">No results found</h3>
                  <p className="text-slate-500">Try adjusting your search or filters to find what you're looking for.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
