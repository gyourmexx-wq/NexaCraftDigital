import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  FileText, 
  Image as ImageIcon, 
  Settings, 
  LogOut, 
  Upload, 
  Download, 
  Edit3, 
  Trash2, 
  Plus,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  Users,
  Globe
} from 'lucide-react';
import { cn } from '../lib/utils';

type AdminTab = 'dashboard' | 'content' | 'media' | 'settings';

const AdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [loginError, setLoginError] = useState(false);
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'nexacraft2026') {
      setIsAuthenticated(true);
      setLoginError(false);
      showToast('Welcome back, Admin');
    } else {
      setLoginError(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-brand-dark flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-2xl p-10 border border-slate-100 dark:border-slate-800"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-brand-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Settings className="text-brand-blue" size={32} />
            </div>
            <h1 className="text-2xl font-display font-bold">Admin Access</h1>
            <p className="text-slate-500 text-sm mt-2">Enter your credentials to manage NexaCraftDigital</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2 text-slate-700 dark:text-slate-300">Admin Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={cn(
                  "w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border focus:ring-2 focus:ring-brand-blue outline-none transition-all",
                  loginError ? "border-red-500" : "border-slate-100 dark:border-slate-700"
                )}
                placeholder="••••••••"
              />
              {loginError && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle size={12} /> Invalid password. Please try again.
                </p>
              )}
            </div>
            <button type="submit" className="btn-primary w-full py-4 rounded-2xl font-bold">
              Login to Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-brand-dark flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex flex-col">
        <div className="p-8 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 font-display font-bold text-xl">
            NexaCraft<span className="text-brand-orange">Admin</span>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarLink 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <SidebarLink 
            icon={<FileText size={20} />} 
            label="Content Manager" 
            active={activeTab === 'content'} 
            onClick={() => setActiveTab('content')} 
          />
          <SidebarLink 
            icon={<ImageIcon size={20} />} 
            label="Media Library" 
            active={activeTab === 'media'} 
            onClick={() => setActiveTab('media')} 
          />
          <SidebarLink 
            icon={<Settings size={20} />} 
            label="Site Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-3 w-full p-4 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all font-medium"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-display font-bold capitalize">{activeTab}</h2>
            <p className="text-slate-500">Manage your website information and assets</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => showToast('Exporting data to CSV...')}
              className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl font-bold shadow-sm hover:shadow-md transition-all"
            >
              <Download size={18} /> Export Data
            </button>
            <button 
              onClick={() => showToast('New entry modal opened')}
              className="flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl font-bold shadow-lg shadow-brand-blue/20 hover:scale-105 transition-all"
            >
              <Plus size={18} /> New Entry
            </button>
          </div>
        </header>

        {activeTab === 'dashboard' && <DashboardTab />}
        {activeTab === 'content' && <ContentTab onAction={showToast} />}
        {activeTab === 'media' && <MediaTab onAction={showToast} />}
        {activeTab === 'settings' && <SettingsTab onAction={showToast} />}
      </main>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className={cn(
              "fixed bottom-10 right-10 px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 z-[200] font-bold text-white",
              toast.type === 'success' ? "bg-emerald-500" : "bg-red-500"
            )}
          >
            {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SidebarLink = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full p-4 rounded-xl font-medium transition-all",
      active 
        ? "bg-brand-blue text-white shadow-lg shadow-brand-blue/20" 
        : "text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800"
    )}
  >
    {icon} {label}
  </button>
);

const DashboardTab = () => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard icon={<Users className="text-brand-blue" />} label="Total Visitors" value="12,482" change="+12%" />
      <StatCard icon={<Globe className="text-brand-orange" />} label="Avg. Session" value="4m 32s" change="+5%" />
      <StatCard icon={<BarChart3 className="text-purple-500" />} label="Conversion Rate" value="3.2%" change="+0.8%" />
    </div>

    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800">
      <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-between py-4 border-b border-slate-50 dark:border-slate-800 last:border-0">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center">
                <CheckCircle2 size={18} className="text-emerald-500" />
              </div>
              <div>
                <p className="font-bold">Service page updated</p>
                <p className="text-sm text-slate-500">Updated "Custom Web Apps" description</p>
              </div>
            </div>
            <span className="text-xs text-slate-400">2 hours ago</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ContentTab = ({ onAction }: { onAction: (m: string, t?: 'success' | 'error') => void }) => (
  <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 dark:bg-slate-800/50">
        <tr>
          <th className="p-6 font-bold text-sm uppercase tracking-wider">Page / Section</th>
          <th className="p-6 font-bold text-sm uppercase tracking-wider">Last Modified</th>
          <th className="p-6 font-bold text-sm uppercase tracking-wider">Status</th>
          <th className="p-6 font-bold text-sm uppercase tracking-wider text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
        {[
          { name: 'Homepage Hero', date: 'Oct 24, 2025', status: 'Published' },
          { name: 'About Us - Mission', date: 'Oct 22, 2025', status: 'Published' },
          { name: 'Services - AI Solutions', date: 'Oct 20, 2025', status: 'Draft' },
          { name: 'Portfolio - Fintech App', date: 'Oct 15, 2025', status: 'Published' },
        ].map((item, i) => (
          <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
            <td className="p-6 font-medium">{item.name}</td>
            <td className="p-6 text-slate-500">{item.date}</td>
            <td className="p-6">
              <span className={cn(
                "px-3 py-1 rounded-full text-xs font-bold",
                item.status === 'Published' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
              )}>
                {item.status}
              </span>
            </td>
            <td className="p-6 text-right">
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => onAction(`Editing ${item.name}`)}
                  className="p-2 hover:bg-brand-blue/10 hover:text-brand-blue rounded-lg transition-colors"
                >
                  <Edit3 size={18} />
                </button>
                <button 
                  onClick={() => onAction(`Deleted ${item.name}`, 'error')}
                  className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const MediaTab = ({ onAction }: { onAction: (m: string, t?: 'success' | 'error') => void }) => (
  <div className="space-y-8">
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
      <div 
        onClick={() => onAction('Upload feature triggered')}
        className="aspect-square bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all group"
      >
        <Upload className="text-slate-400 group-hover:text-brand-blue transition-colors" />
        <span className="text-xs font-bold text-slate-400">Upload New</span>
      </div>
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="aspect-square bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden group relative">
          <img 
            src={`https://picsum.photos/seed/${i + 10}/300/300`} 
            alt="Media" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-dark/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <button 
              onClick={() => onAction('Downloading image...')}
              className="p-2 bg-white rounded-lg text-brand-dark hover:bg-brand-blue hover:text-white transition-colors"
            >
              <Download size={16} />
            </button>
            <button 
              onClick={() => onAction('Image deleted', 'error')}
              className="p-2 bg-white rounded-lg text-brand-dark hover:bg-red-600 hover:text-white transition-colors"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SettingsTab = ({ onAction }: { onAction: (m: string, t?: 'success' | 'error') => void }) => (
  <div className="max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800">
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-bold mb-2">Site Name</label>
        <input type="text" defaultValue="NexaCraftDigital" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none focus:ring-2 focus:ring-brand-blue" />
      </div>
      <div>
        <label className="block text-sm font-bold mb-2">Support Email</label>
        <input type="email" defaultValue="godwinolorunyomi743@gmail.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 outline-none focus:ring-2 focus:ring-brand-blue" />
      </div>
      <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-xl">
        <div>
          <p className="font-bold">Maintenance Mode</p>
          <p className="text-xs text-slate-500">Disable public access to the website</p>
        </div>
        <div className="w-12 h-6 bg-slate-300 rounded-full relative cursor-pointer">
          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
        </div>
      </div>
      <button 
        onClick={() => onAction('Settings saved successfully')}
        className="btn-primary w-full py-4 rounded-xl font-bold"
      >
        Save Changes
      </button>
    </div>
  </div>
);

const StatCard = ({ icon, label, value, change }: { icon: React.ReactNode, label: string, value: string, change: string }) => (
  <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl">{icon}</div>
      <span className="text-emerald-500 text-xs font-bold">{change}</span>
    </div>
    <p className="text-slate-500 text-sm font-medium">{label}</p>
    <p className="text-3xl font-display font-bold mt-1">{value}</p>
  </div>
);

export default AdminPage;
