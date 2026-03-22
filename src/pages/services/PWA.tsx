import React from 'react';
import { motion } from 'motion/react';
import { Zap, CheckCircle2, ArrowRight, Download, WifiOff, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';

const PWA = () => {
  const features = [
    { icon: <Download className="text-brand-blue" />, title: "Installable", desc: "Users can add your app to their home screen without visiting an app store." },
    { icon: <WifiOff className="text-brand-orange" />, title: "Offline Ready", desc: "Service workers allow the app to function even with poor or no internet connection." },
    { icon: <Zap className="text-emerald-500" />, title: "Lightning Fast", desc: "Instant loading and smooth transitions for a native-like feel on the web." }
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Progressive <span className="text-brand-blue">Web Apps</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed">
            The best of web and mobile combined into a single, high-performance application.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">The Future of Web Experiences</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              Progressive Web Apps (PWAs) provide a native app-like experience directly through the browser. They are fast, reliable, and engaging, offering a cost-effective alternative to traditional mobile app development.
            </p>
            <ul className="space-y-4 mb-10">
              {["No App Store Friction", "Automatic Updates", "Low Data Usage", "Cross-platform by Default"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-blue" size={20} />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/start-project" className="btn-primary inline-flex items-center gap-2">
              Go Progressive <ArrowRight size={20} />
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/pwa/800/600" 
              alt="Progressive Web App" 
              className="rounded-[3rem] shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800">
              <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 w-fit">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PWA;
