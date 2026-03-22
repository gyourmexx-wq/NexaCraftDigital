import React from 'react';
import { Twitter, Linkedin, Instagram, Youtube, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-brand-navy text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-brand-blue rounded-lg transform rotate-45 opacity-20" />
                <div className="absolute inset-0 flex items-center justify-center text-brand-blue font-bold text-lg">N</div>
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                NexaCraft<span className="text-brand-orange">Digital</span>
              </span>
            </div>
            <p className="text-slate-400 mb-8">
              Empowering brands through innovative digital craftsmanship.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://x.com/NexaCraftDigita" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-brand-navy transition-all"
              >
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-brand-navy transition-all"><Linkedin size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-brand-navy transition-all"><Instagram size={18} /></a>
              <a 
                href="https://www.youtube.com/@NexaCraftDigital" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-brand-navy transition-all"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/about" className="hover:text-brand-blue transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/ai-visibility" className="hover:text-brand-blue transition-colors">{t('nav.aiVisibility')}</Link></li>
              <li><Link to="/solutions" className="hover:text-brand-blue transition-colors">{t('nav.solutions')}</Link></li>
              <li><Link to="/industries" className="hover:text-brand-blue transition-colors">{t('nav.industries')}</Link></li>
              <li><Link to="/services" className="hover:text-brand-blue transition-colors">{t('nav.services')}</Link></li>
              <li><Link to="/#portfolio" className="hover:text-brand-blue transition-colors">{t('nav.portfolio')}</Link></li>
              <li><Link to="/contact" className="hover:text-brand-blue transition-colors">{t('nav.contact')}</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-brand-blue transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">Branding</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors">IT Solutions</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Subscribe for digital insights and updates.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border-none rounded-xl px-4 py-2 w-full focus:ring-1 focus:ring-brand-blue" />
              <button className="bg-brand-blue text-brand-navy p-2 rounded-xl hover:bg-blue-400 transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <div>© 2026 NexaCraftDigital. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <div>Powered by NexaCraftDigital</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
