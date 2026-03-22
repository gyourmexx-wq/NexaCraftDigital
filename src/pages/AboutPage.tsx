import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, Award, Rocket, Heart, Shield, Zap, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const values = [
    { icon: <Target className="text-brand-blue" size={32} />, title: "Precision", desc: "We believe in meticulous attention to detail, ensuring every pixel and line of code serves a purpose." },
    { icon: <Users className="text-brand-orange" size={32} />, title: "Collaboration", desc: "Your vision, our expertise. We work as an extension of your team to achieve extraordinary results." },
    { icon: <Rocket className="text-purple-500" size={32} />, title: "Innovation", desc: "We don't just follow trends; we set them by constantly exploring emerging technologies." },
    { icon: <Shield className="text-emerald-500" size={32} />, title: "Integrity", desc: "Transparency and honesty are the foundations of every partnership we build." }
  ];

  const team = [
    { name: "Alex Rivera", role: "Creative Director", img: "https://i.pravatar.cc/300?u=alex" },
    { name: "Samantha Wu", role: "Lead Developer", img: "https://i.pravatar.cc/300?u=samantha" },
    { name: "David Kalu", role: "UX Strategist", img: "https://i.pravatar.cc/300?u=david" },
    { name: "Sarah Jenkins", role: "Content Lead", img: "https://i.pravatar.cc/300?u=sarahj" }
  ];

  return (
    <div className="pt-24 overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 bg-white dark:bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px] -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[120px] -ml-32 -mb-32" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8 tracking-tighter">
                WE ARE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-orange">
                  NEXACRAFT.
                </span>
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                A multidisciplinary digital agency dedicated to crafting high-impact experiences that bridge the gap between technology and human emotion.
              </p>
              <div className="flex items-center gap-4 text-brand-blue font-bold">
                <div className="w-12 h-1px bg-brand-blue" />
                ESTABLISHED 2014
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <div className="rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800">
                <img 
                  src="https://picsum.photos/seed/agency/800/1000" 
                  alt="Our Agency" 
                  className="w-full h-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass-card p-8 border-white/20 shadow-2xl hidden md:block">
                <div className="text-5xl font-display font-bold text-brand-orange mb-2">10+</div>
                <div className="text-xs font-bold uppercase tracking-widest opacity-60">Years of Excellence</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-slate-50 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-24">
            <h2 className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm mb-6">Our Mission</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight mb-8">
              Empowering brands to thrive in a digital-first world through innovation and craftsmanship.
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              We believe that every digital interaction is an opportunity to build trust, inspire action, and create lasting value. Our goal is to make those opportunities count.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800 group"
              >
                <div className="mb-8 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 w-fit group-hover:bg-brand-blue group-hover:text-white transition-all duration-500">
                  {value.icon}
                </div>
                <h4 className="text-2xl font-bold mb-4">{value.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-brand-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">The Minds</h2>
              <h3 className="text-5xl font-display font-bold">Meet Our Experts.</h3>
            </div>
            <p className="text-slate-500 max-w-sm">
              A diverse team of designers, developers, and strategists united by a passion for digital excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative rounded-[2.5rem] overflow-hidden mb-6 aspect-[4/5] shadow-xl">
                  <img 
                    src={member.img} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 className="text-2xl font-bold mb-1">{member.name}</h4>
                <p className="text-brand-orange font-bold text-sm uppercase tracking-widest">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-brand-blue rounded-[4rem] p-12 md:p-24 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/20 rounded-full blur-[100px] -ml-48 -mb-48" />
            
            <div className="relative z-10">
              <h3 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tighter">
                READY TO CRAFT <br /> YOUR LEGACY?
              </h3>
              <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
                Let's collaborate to build something that stands the test of time and drives real impact for your business.
              </p>
              <Link to="/start-project" className="inline-flex items-center gap-3 px-12 py-5 bg-white text-brand-navy rounded-full font-bold text-lg hover:bg-brand-orange hover:text-white transition-all group">
                Start Your Project <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
