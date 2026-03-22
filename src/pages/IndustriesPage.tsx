import React from 'react';
import { motion } from 'motion/react';
import { 
  Plane, 
  ShoppingBag, 
  ShoppingCart, 
  GraduationCap, 
  Briefcase, 
  BarChart3, 
  Stethoscope, 
  Factory,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

const industries = [
  {
    icon: <Plane className="text-brand-blue" size={40} />,
    title: "Hospitality and Tourism",
    desc: "We transform the travel experience with immersive digital platforms. From booking engines to virtual tours, we help hospitality brands connect with global travelers and streamline operations.",
    details: [
      "Custom Booking Engines",
      "Virtual Tour Experiences",
      "Loyalty Program Portals",
      "Destination Marketing Sites"
    ],
    img: "https://picsum.photos/seed/tourism/800/600"
  },
  {
    icon: <ShoppingBag className="text-brand-orange" size={40} />,
    title: "FMCG",
    desc: "Fast-Moving Consumer Goods require fast-moving digital strategies. We build direct-to-consumer platforms and supply chain visibility tools that drive brand loyalty and operational efficiency.",
    details: [
      "D2C E-commerce Platforms",
      "Supply Chain Dashboards",
      "Consumer Engagement Apps",
      "Brand Microsites"
    ],
    img: "https://picsum.photos/seed/fmcg/800/600"
  },
  {
    icon: <ShoppingCart className="text-purple-500" size={40} />,
    title: "E-Commerce",
    desc: "Beyond just a storefront, we build high-conversion shopping ecosystems. Our solutions focus on seamless checkout, personalized recommendations, and robust inventory management.",
    details: [
      "Multi-vendor Marketplaces",
      "Omnichannel Retail Solutions",
      "AI-driven Personalization",
      "Secure Payment Gateways"
    ],
    img: "https://picsum.photos/seed/ecommerce/800/600"
  },
  {
    icon: <GraduationCap className="text-emerald-500" size={40} />,
    title: "Education",
    desc: "Empowering the next generation with modern Learning Management Systems (LMS). We create interactive, accessible, and scalable platforms for schools, universities, and corporate training.",
    details: [
      "Custom LMS Development",
      "Student Information Systems",
      "Interactive Courseware",
      "Virtual Classroom Tools"
    ],
    img: "https://picsum.photos/seed/education/800/600"
  },
  {
    icon: <Briefcase className="text-indigo-500" size={40} />,
    title: "B2B & B2G",
    desc: "Streamlining complex procurement and service delivery. We build secure portals and platforms that facilitate high-value transactions and long-term partnerships between organizations and governments.",
    details: [
      "E-Procurement Portals",
      "Government Service Portals",
      "B2B Ordering Systems",
      "Compliance & Security Tools"
    ],
    img: "https://picsum.photos/seed/b2b/800/600"
  },
  {
    icon: <BarChart3 className="text-brand-blue" size={40} />,
    title: "Finance",
    desc: "Building trust through secure and intuitive fintech solutions. We specialize in digital banking, investment platforms, and automated financial reporting tools that meet strict regulatory standards.",
    details: [
      "Digital Banking Apps",
      "Investment Dashboards",
      "Automated Compliance Tools",
      "Secure Transaction Engines"
    ],
    img: "https://picsum.photos/seed/finance/800/600"
  },
  {
    icon: <Stethoscope className="text-red-500" size={40} />,
    title: "Health and Medical",
    desc: "Innovating patient care with secure digital health solutions. From telemedicine platforms to electronic health records, we focus on accessibility, privacy, and data-driven insights.",
    details: [
      "Telemedicine Platforms",
      "Patient Portals",
      "EHR/EMR Integrations",
      "Medical IoT Dashboards"
    ],
    img: "https://picsum.photos/seed/health/800/600"
  },
  {
    icon: <Factory className="text-slate-500" size={40} />,
    title: "Production",
    desc: "Optimizing manufacturing and production with Industry 4.0 solutions. We build IoT-integrated dashboards and resource planning tools that increase output and reduce waste.",
    details: [
      "IoT Monitoring Systems",
      "ERP Customizations",
      "Inventory Tracking Tools",
      "Production Analytics"
    ],
    img: "https://picsum.photos/seed/production/800/600"
  }
];

const IndustriesPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold mb-6"
          >
            Industries We <span className="text-brand-blue">Serve</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed"
          >
            We bring specialized digital expertise to diverse sectors, helping businesses navigate their unique challenges and seize new opportunities.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {industries.map((industry, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={industry.img} 
                  alt={industry.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent" />
                <div className="absolute bottom-6 left-8 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                  {industry.icon}
                </div>
              </div>
              
              <div className="p-10 flex-grow flex flex-col">
                <h2 className="text-3xl font-display font-bold mb-6">{industry.title}</h2>
                <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                  {industry.desc}
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {industry.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-3">
                      <CheckCircle2 className="text-brand-blue" size={18} />
                      <span className="text-sm font-medium">{detail}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
                  <Link to="/start-project" className="inline-flex items-center gap-2 text-brand-orange font-bold hover:gap-4 transition-all">
                    Explore Solutions <ArrowRight size={20} />
                  </Link>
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
          className="mt-32 bg-brand-orange text-white rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/20 rounded-full blur-[100px] -ml-48 -mb-48" />
          
          <div className="relative z-10">
            <h3 className="text-5xl md:text-6xl font-display font-bold mb-8 tracking-tighter">
              DOES YOUR INDUSTRY <br /> NEED A DIGITAL EDGE?
            </h3>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              We specialize in vertical-specific solutions that drive real business outcomes. Let's discuss how we can help you lead your sector.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-3 px-12 py-5 bg-brand-navy text-white rounded-full font-bold text-lg hover:bg-white hover:text-brand-navy transition-all group">
              Get in Touch <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default IndustriesPage;
