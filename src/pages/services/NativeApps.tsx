import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, CheckCircle2, ArrowRight, Apple, Play, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const NativeApps = () => {
  const features = [
    { icon: <Apple className="text-brand-blue" />, title: "iOS Development", desc: "Premium Swift and SwiftUI applications tailored for the Apple ecosystem." },
    { icon: <Play className="text-brand-orange" />, title: "Android Development", desc: "High-performance Kotlin applications optimized for the diverse Android market." },
    { icon: <Layers className="text-purple-500" />, title: "Native Performance", desc: "Direct access to device hardware for the fastest and smoothest user experience." }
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
            Native <span className="text-brand-orange">Apps</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed">
            Harnessing the full power of mobile devices with high-performance native applications.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">Uncompromising Performance</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              When performance and deep integration with device features are critical, native apps are the gold standard. We build robust applications that leverage the full potential of iOS and Android platforms.
            </p>
            <ul className="space-y-4 mb-10">
              {["Push Notifications", "Offline Functionality", "Biometric Authentication", "Device Hardware Access"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-orange" size={20} />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/start-project" className="btn-primary inline-flex items-center gap-2">
              Build Your App <ArrowRight size={20} />
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/nativeapp/800/600" 
              alt="Native Mobile App" 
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

export default NativeApps;
