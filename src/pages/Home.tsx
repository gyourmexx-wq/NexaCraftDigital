import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Code, Palette, Layers, Monitor, Video, Smartphone, CheckCircle2, MessageSquare, Star, Zap, Shield, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Hero = () => {
  const { t } = useTranslation();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  
  const slides = [
    {
      title: t('home.hero.slides.0.title'),
      subtitle: t('home.hero.slides.0.subtitle'),
      accent: t('home.hero.slides.0.accent'),
      desc: t('home.hero.slides.0.desc'),
      img: "https://picsum.photos/seed/web/1920/1080",
      color: "from-brand-blue to-indigo-600"
    },
    {
      title: t('home.hero.slides.1.title'),
      subtitle: t('home.hero.slides.1.subtitle'),
      accent: t('home.hero.slides.1.accent'),
      desc: t('home.hero.slides.1.desc'),
      img: "https://picsum.photos/seed/mobile/1920/1080",
      color: "from-brand-orange to-red-500"
    },
    {
      title: t('home.hero.slides.2.title'),
      subtitle: t('home.hero.slides.2.subtitle'),
      accent: t('home.hero.slides.2.accent'),
      desc: t('home.hero.slides.2.desc'),
      img: "https://picsum.photos/seed/brand/1920/1080",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: t('home.hero.slides.3.title'),
      subtitle: t('home.hero.slides.3.subtitle'),
      accent: t('home.hero.slides.3.accent'),
      desc: t('home.hero.slides.3.desc'),
      img: "https://picsum.photos/seed/it/1920/1080",
      color: "from-emerald-500 to-teal-600"
    },
    {
      title: t('home.hero.slides.4.title'),
      subtitle: t('home.hero.slides.4.subtitle'),
      accent: t('home.hero.slides.4.accent'),
      desc: t('home.hero.slides.4.desc'),
      img: "https://picsum.photos/seed/ux/1920/1080",
      color: "from-indigo-500 to-blue-600"
    },
    {
      title: t('home.hero.slides.5.title'),
      subtitle: t('home.hero.slides.5.subtitle'),
      accent: t('home.hero.slides.5.accent'),
      desc: t('home.hero.slides.5.desc'),
      img: "https://picsum.photos/seed/content/1920/1080",
      color: "from-red-500 to-orange-500"
    }
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-dark">
      {/* Intertwined and Dangling Rainbow Ribbons */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {/* Ribbon 1 - Main Swaying */}
        <div className="absolute -top-10 left-1/4 w-4 h-[120vh] rainbow-ribbon animate-dangle opacity-80 blur-[1px]" />
        
        {/* Ribbon 2 - Intertwined */}
        <div className="absolute -top-20 left-1/3 w-3 h-[130vh] rainbow-ribbon animate-dangle opacity-60 blur-[2px]" 
             style={{ animationDelay: '-2s', transform: 'rotate(5deg)' }} />
        
        {/* Ribbon 3 - Thin & Fast */}
        <div className="absolute -top-5 right-1/4 w-2 h-[110vh] rainbow-ribbon animate-dangle opacity-70" 
             style={{ animationDelay: '-4s', transform: 'rotate(-3deg)' }} />

        {/* Horizontal Intertwining Ribbon */}
        <div className="absolute top-1/3 -left-10 w-[120vw] h-4 rainbow-ribbon opacity-40 blur-[3px]" 
             style={{ transform: 'rotate(2deg)' }} />
        
        {/* Floating Dangling Ends */}
        <div className="absolute top-0 left-1/2 w-6 h-64 rainbow-ribbon animate-dangle opacity-90" 
             style={{ borderRadius: '0 0 20px 20px', animationDuration: '4s' }} />

        {/* Extra Intertwining Loops */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[10px] rainbow-ribbon opacity-10 blur-[5px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] border-[5px] rainbow-ribbon opacity-10 blur-[8px] rounded-[100%]" 
             style={{ transform: 'rotate(-30deg)' }} />
      </div>

      <div className="absolute inset-0 z-0">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.4, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src={slides[currentSlide].img} 
            className="w-full h-full object-cover" 
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-sm font-bold mb-8 border border-white/20 backdrop-blur-md"
            >
              <Zap size={14} className="text-brand-orange fill-current" />
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[0.9] mb-8 tracking-tighter text-white">
              {slides[currentSlide].subtitle} <br />
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${slides[currentSlide].color}`}>
                {slides[currentSlide].accent}
              </span> <br />
              {slides[currentSlide].title}
            </h1>
            
            <p className="text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
              {slides[currentSlide].desc}
            </p>
            
            <div className="flex flex-wrap gap-5">
              <Link to="/start-project" className="btn-primary flex items-center gap-2 group px-10 py-4 text-lg">
                {t('home.hero.startProject')} 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#portfolio" className="btn-secondary px-10 py-4 text-lg bg-white/10 text-white border-white/20 backdrop-blur-sm hover:bg-white/20">
                {t('home.hero.viewWork')}
              </a>
            </div>
          </motion.div>

          <div className="hidden lg:flex flex-col gap-4 items-end">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className="group flex items-center gap-4 text-right"
              >
                <span className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 ${currentSlide === idx ? 'text-brand-orange opacity-100 translate-x-0' : 'text-white opacity-0 translate-x-4 group-hover:opacity-50 group-hover:translate-x-2'}`}>
                  {slides[idx].accent}
                </span>
                <div className={`h-1 transition-all duration-500 rounded-full ${currentSlide === idx ? 'w-12 bg-brand-orange' : 'w-4 bg-white/30 group-hover:bg-white/60'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full z-20">
        <motion.div 
          key={currentSlide}
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 6, ease: "linear" }}
          className="h-full bg-brand-orange shadow-[0_0_10px_rgba(255,107,0,0.5)]"
        />
      </div>
    </section>
  );
};

const Marquee = () => {
  const partners = ["Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Spotify", "Stripe"];
  return (
    <div className="py-12 bg-slate-100 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-16 px-8">
            {partners.map(partner => (
              <span key={partner} className="text-2xl md:text-4xl font-display font-black text-slate-300 dark:text-slate-700 uppercase tracking-tighter hover:text-brand-blue transition-colors cursor-default">
                {partner}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const Process = () => {
  const { t } = useTranslation();
  const steps = [
    { num: "01", title: t('home.process.steps.0.title'), desc: t('home.process.steps.0.desc') },
    { num: "02", title: t('home.process.steps.1.title'), desc: t('home.process.steps.1.desc') },
    { num: "03", title: t('home.process.steps.2.title'), desc: t('home.process.steps.2.desc') },
    { num: "04", title: t('home.process.steps.3.title'), desc: t('home.process.steps.3.desc') },
    { num: "05", title: t('home.process.steps.4.title'), desc: t('home.process.steps.4.desc') }
  ];

  return (
    <section className="py-24 bg-white dark:bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-20 items-end">
          <div>
            <h2 className="text-brand-orange font-bold uppercase tracking-[0.2em] text-sm mb-4">{t('home.process.badge')}</h2>
            <h3 className="text-5xl md:text-6xl font-display font-bold leading-tight">{t('home.process.title')}</h3>
          </div>
          <p className="text-xl text-slate-500 max-w-md">
            {t('home.process.desc')}
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-0 border-t border-slate-200 dark:border-slate-800">
          {steps.map((step, idx) => (
            <div key={idx} className="p-10 border-r last:border-r-0 border-slate-200 dark:border-slate-800 group hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
              <div className="text-6xl font-display font-black text-slate-100 dark:text-slate-800 group-hover:text-brand-blue/20 transition-colors mb-8">
                {step.num}
              </div>
              <h4 className="text-2xl font-bold mb-4">{step.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const { t } = useTranslation();
  const services = [
    { icon: <Code className="text-brand-blue" size={32} />, title: t('home.services.items.0.title'), desc: t('home.services.items.0.desc') },
    { icon: <Smartphone className="text-brand-orange" size={32} />, title: t('home.services.items.1.title'), desc: t('home.services.items.1.desc') },
    { icon: <Palette className="text-purple-500" size={32} />, title: t('home.services.items.2.title'), desc: t('home.services.items.2.desc') },
    { icon: <Layers className="text-emerald-500" size={32} />, title: t('home.services.items.3.title'), desc: t('home.services.items.3.desc') },
    { icon: <Monitor className="text-indigo-500" size={32} />, title: t('home.services.items.4.title'), desc: t('home.services.items.4.desc') },
    { icon: <Video className="text-red-500" size={32} />, title: t('home.services.items.5.title'), desc: t('home.services.items.5.desc') }
  ];

  return (
    <section id="services" className="py-32 relative overflow-hidden bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">{t('home.services.badge')}</h2>
          <h3 className="text-5xl md:text-6xl font-display font-bold mb-8">{t('home.services.title')}</h3>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg">
            {t('home.services.desc')}
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -12 }} 
              className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 shadow-[0_10px_40px_rgba(0,0,0,0.04)] dark:shadow-none border border-slate-100 dark:border-slate-800 group transition-all duration-500"
            >
              <div className="mb-8 p-5 rounded-3xl bg-slate-50 dark:bg-slate-800 w-fit group-hover:bg-brand-blue group-hover:text-white transition-all duration-500 shadow-inner">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 mb-8 text-base leading-relaxed">{service.desc}</p>
              <Link to="/services" className="inline-flex items-center gap-2 text-brand-orange font-bold text-sm hover:gap-4 transition-all group/link">
                Learn More 
                <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    { title: "EcoStream App", category: "Web Development", img: "https://picsum.photos/seed/p1/800/600" },
    { title: "Vanguard Branding", category: "Graphic Design", img: "https://picsum.photos/seed/p2/800/600" },
    { title: "Lumina UI Kit", category: "UI/UX Design", img: "https://picsum.photos/seed/p3/800/600" },
    { title: "CyberSec Portal", category: "IT Solutions", img: "https://picsum.photos/seed/p4/800/600" },
    { title: "Motion Reels", category: "Content Creation", img: "https://picsum.photos/seed/p5/800/600" },
    { title: "Zenith E-commerce", category: "Web Development", img: "https://picsum.photos/seed/p6/800/600" },
  ];

  return (
    <section id="portfolio" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">Our Work</h2>
            <h3 className="text-5xl md:text-6xl font-display font-bold leading-tight">Selected <br /> Masterpieces.</h3>
          </div>
          <button className="btn-secondary py-4 px-10 text-lg font-bold">See Full Portfolio</button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: idx * 0.1 }} 
              className="group relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5]"
            >
              <img src={project.img} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <span className="text-brand-blue text-sm font-black uppercase tracking-[0.2em] mb-3">{project.category}</span>
                <h4 className="text-white text-3xl font-bold mb-6">{project.title}</h4>
                <Link to="/start-project" className="w-12 h-12 rounded-full bg-white text-brand-navy flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors">
                  <ArrowRight size={24} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const { t } = useTranslation();
  const features = [
    { icon: <Globe size={24} />, title: t('home.why.features.0.title'), desc: t('home.why.features.0.desc') },
    { icon: <Shield size={24} />, title: t('home.why.features.1.title'), desc: t('home.why.features.1.desc') },
    { icon: <Star size={24} />, title: t('home.why.features.2.title'), desc: t('home.why.features.2.desc') }
  ];

  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-brand-navy text-white rounded-[4rem] p-12 md:p-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-orange/10 rounded-full blur-[120px] -mr-32 -mt-32" />
          <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
            <div>
              <h2 className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm mb-6">{t('home.why.badge')}</h2>
              <h3 className="text-5xl md:text-6xl font-display font-bold mb-10 leading-tight">{t('home.why.title')}</h3>
              
              <div className="space-y-10">
                {features.map((f, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-brand-blue shrink-0 border border-white/5">
                      {f.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{f.title}</h4>
                      <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link to="/start-project" className="btn-primary mt-16 inline-flex items-center gap-3 px-12 py-5 text-lg">
                {t('home.why.cta')} <ArrowRight size={20} />
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-brand-blue/20 blur-[100px] rounded-full" />
              <div className="relative z-10 grid grid-cols-2 gap-6">
                <div className="space-y-6 pt-12">
                  <img src="https://picsum.photos/seed/team-work/400/500" className="rounded-[2rem] shadow-2xl border border-white/10" referrerPolicy="no-referrer" />
                  <div className="p-8 glass-card border-white/10">
                    <div className="text-4xl font-display font-bold text-brand-blue mb-2">{t('home.why.stats.0.value')}</div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">{t('home.why.stats.0.label')}</div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="p-8 glass-card border-white/10 bg-brand-orange/10">
                    <div className="text-4xl font-display font-bold text-brand-orange mb-2">{t('home.why.stats.1.value')}</div>
                    <div className="text-xs font-bold uppercase tracking-widest opacity-60">{t('home.why.stats.1.label')}</div>
                  </div>
                  <img src="https://picsum.photos/seed/office-space/400/500" className="rounded-[2rem] shadow-2xl border border-white/10" referrerPolicy="no-referrer" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: "Sarah Johnson", role: "CEO, TechBloom", content: "NexaCraftDigital transformed our online presence. Their attention to detail and creative approach exceeded our expectations.", avatar: "https://i.pravatar.cc/150?u=sarah" },
    { name: "Marcus Chen", role: "Founder, Zenith", content: "The team is professional, responsive, and highly skilled. They delivered our complex web app ahead of schedule.", avatar: "https://i.pravatar.cc/150?u=marcus" },
    { name: "Elena Rodriguez", role: "Marketing Director, Aura", content: "Their content creation services are top-notch. Our social media engagement has increased by 200% since we started working together.", avatar: "https://i.pravatar.cc/150?u=elena" }
  ];

  return (
    <section className="py-32 bg-slate-50 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">Success Stories</h2>
          <h3 className="text-5xl md:text-6xl font-display font-bold">What Our Clients Say.</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-slate-900 p-12 rounded-[3rem] shadow-[0_10px_40px_rgba(0,0,0,0.03)] dark:shadow-none border border-slate-100 dark:border-slate-800 relative"
            >
              <div className="absolute top-10 right-10 text-brand-blue/10">
                <MessageSquare size={80} className="fill-current" />
              </div>
              <div className="flex items-center gap-5 mb-8 relative z-10">
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-2xl border-2 border-brand-blue/20 object-cover" />
                <div>
                  <div className="font-black text-lg">{t.name}</div>
                  <div className="text-sm text-brand-orange font-bold uppercase tracking-widest">{t.role}</div>
                </div>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed italic relative z-10">"{t.content}"</p>
              <div className="mt-8 flex gap-1 text-brand-orange">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Hero />
      <Marquee />
      <Process />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
};

export default Home;

