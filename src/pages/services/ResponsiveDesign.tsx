import React from 'react';
import { motion } from 'motion/react';
import { Monitor, CheckCircle2, ArrowRight, Smartphone, Tablet, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResponsiveDesign = () => {
  const features = [
    { icon: <Smartphone className="text-brand-blue" />, title: "Mobile First", desc: "Designing for the smallest screens first to ensure core functionality is never compromised." },
    { icon: <Tablet className="text-brand-orange" />, title: "Fluid Layouts", desc: "Using flexible grids and images that resize proportionally to any screen dimensions." },
    { icon: <Layout className="text-emerald-500" />, title: "Adaptive Assets", desc: "Serving optimized images and media based on the user's device and connection." }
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
            Responsive <span className="text-emerald-500">Design</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed">
            Ensuring your digital experience is flawless across every device, from smartphones to ultra-wide monitors.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">One Site, Every Device</h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
              In a world of diverse screen sizes, a responsive website is no longer optional. We create fluid digital experiences that automatically adapt to provide the best possible user interface and experience on any device.
            </p>
            <ul className="space-y-4 mb-10">
              {["Cross-browser Compatibility", "Touch-friendly Navigation", "Optimized Loading Times", "SEO-friendly Structure"].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-emerald-500" size={20} />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/start-project" className="btn-primary inline-flex items-center gap-2">
              Optimize Your Site <ArrowRight size={20} />
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://picsum.photos/seed/responsive/800/600" 
              alt="Responsive Design" 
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

export default ResponsiveDesign;
