import React from 'react';
import { motion } from 'motion/react';
import { Code, Palette, Layers, Monitor, Video, Smartphone, CheckCircle2, ArrowRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: <Code className="text-brand-blue" size={40} />,
    title: "Web Development",
    desc: "We build high-performance, scalable, and secure websites and web applications using the latest technologies like React, Next.js, and Node.js. Our solutions are optimized for speed, SEO, and user experience.",
    features: ["Custom Web Applications", "E-commerce Solutions", "CMS Integration", "API Development", "Performance Optimization"],
    link: "/services/custom-web-apps"
  },
  {
    icon: <Monitor className="text-brand-blue" size={40} />,
    title: "Corporate Websites",
    desc: "Establish a powerful digital presence that reflects your brand's authority and professionalism. We craft bespoke corporate websites that combine sophisticated design with enterprise-grade functionality.",
    features: ["Investor Relations Portals", "Multi-language Support", "Compliance & Accessibility", "Advanced CMS Integration"],
    link: "/services/corporate-websites"
  },
  {
    icon: <Smartphone className="text-brand-orange" size={40} />,
    title: "App Development",
    desc: "Transform your ideas into powerful mobile experiences. We develop native and cross-platform mobile applications (iOS & Android) that are intuitive, feature-rich, and built to scale.",
    features: ["iOS & Android Apps", "Cross-Platform (React Native)", "App Store Optimization", "Mobile UI/UX Design", "Backend Integration"],
    link: "/services/native-apps"
  },
  {
    icon: <Zap className="text-brand-blue" size={40} />,
    title: "Progressive Web Apps",
    desc: "The best of web and mobile combined into a single, high-performance application. PWAs provide a native app-like experience directly through the browser.",
    features: ["Offline Functionality", "Installable on Home Screen", "Push Notifications", "Low Data Usage"],
    link: "/services/pwa"
  },
  {
    icon: <Palette className="text-purple-500" size={40} />,
    title: "Web & UI/UX Design",
    desc: "Design is more than just aesthetics; it's about how it works. We create user-centered designs that are visually stunning and highly functional, ensuring your users have a seamless journey.",
    features: ["User Research", "Wireframing & Prototyping", "Visual Design", "Responsive Layouts", "Interaction Design"],
    link: "/services/responsive-design"
  },
  {
    icon: <Layers className="text-emerald-500" size={40} />,
    title: "Graphic Design & Branding",
    desc: "Build a brand that resonates. From logo design to full brand identity systems, we help you communicate your values and stand out in a crowded marketplace.",
    features: ["Logo Design", "Brand Guidelines", "Marketing Collateral", "Social Media Graphics", "Print Design"]
  },
  {
    icon: <Monitor className="text-indigo-500" size={40} />,
    title: "IT Solutions",
    desc: "Future-proof your business with our comprehensive IT solutions. We provide the technical infrastructure and support your need to operate efficiently and securely.",
    features: ["Cloud Infrastructure", "Cybersecurity", "Digital Transformation", "IT Consulting", "System Maintenance"]
  },
  {
    icon: <Video className="text-red-500" size={40} />,
    title: "Content Creation",
    desc: "Tell your story through compelling visuals. We produce high-quality video content, motion graphics, and social media creatives that engage your audience and drive results.",
    features: ["Video Production", "Motion Graphics", "Social Media Content", "Photography", "Copywriting"]
  }
];

const ServicesPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            Our <span className="text-brand-orange">Services</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed"
          >
            We offer a full spectrum of digital solutions designed to help your brand grow, innovate, and lead in the digital age.
          </motion.p>
        </div>

        <div className="space-y-24">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="lg:w-1/2">
                <div className="mb-6 p-5 rounded-3xl bg-slate-100 dark:bg-slate-900 w-fit shadow-inner">
                  {service.icon}
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">{service.title}</h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                  {service.desc}
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3">
                      <CheckCircle2 className="text-brand-blue" size={20} />
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  {service.link ? (
                    <Link to={service.link} className="btn-primary inline-flex items-center gap-2">
                      Learn More <ArrowRight size={20} />
                    </Link>
                  ) : (
                    <Link to="/start-project" className="btn-primary inline-flex items-center gap-2">
                      Get Started <ArrowRight size={20} />
                    </Link>
                  )}
                </div>
              </div>
              <div className="lg:w-1/2 w-full">
                <div className="relative group">
                  <div className="absolute inset-0 bg-brand-blue/10 rounded-[3rem] blur-3xl group-hover:bg-brand-blue/20 transition-all" />
                  <img 
                    src={`https://picsum.photos/seed/service-${idx}/800/600`} 
                    alt={service.title} 
                    className="relative z-10 rounded-[3rem] shadow-2xl border border-white/10 w-full h-auto object-cover aspect-video"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 bg-brand-navy text-white rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-brand-orange/20 rounded-full blur-3xl -ml-32 -mt-32" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl -mr-32 -mb-32" />
          
          <div className="relative z-10">
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8">Ready to start your digital journey?</h3>
            <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-12">
              Whether you have a fully formed idea or just the spark of a vision, we're here to help you bring it to life.
            </p>
            <Link to="/start-project" className="btn-primary text-lg px-12 py-4">
              Launch Your Project Now
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ServicesPage;
