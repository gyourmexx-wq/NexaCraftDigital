import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  MapPin, 
  ShoppingBag, 
  Bot, 
  Sparkles, 
  TrendingUp, 
  MousePointerClick,
  ArrowRight,
  CheckCircle2,
  Zap,
  Globe,
  Cpu
} from 'lucide-react';
import { Link } from 'react-router-dom';

const visibilityServices = [
  {
    icon: <Search className="text-brand-blue" size={40} />,
    title: "Website SEO",
    desc: "Comprehensive search engine optimization that goes beyond keywords. We focus on technical excellence, authority building, and semantic relevance to dominate traditional search results.",
    details: [
      "Technical SEO Audits",
      "On-Page Optimization",
      "Backlink Strategy",
      "Semantic Keyword Research"
    ]
  },
  {
    icon: <MapPin className="text-brand-orange" size={40} />,
    title: "Local SEO",
    desc: "Dominate your local market. We optimize your presence for 'near me' searches, Google Maps, and local directories to ensure customers find you exactly when they need you.",
    details: [
      "Google Business Profile",
      "Local Citation Building",
      "Review Management",
      "Geo-targeted Content"
    ]
  },
  {
    icon: <ShoppingBag className="text-purple-500" size={40} />,
    title: "E-Commerce SEO",
    desc: "Turn your product catalog into a traffic magnet. We specialize in optimizing product pages, category structures, and schema markup to drive high-intent shoppers to your store.",
    details: [
      "Product Schema Markup",
      "Category Page Optimization",
      "User Intent Mapping",
      "Shopping Feed Integration"
    ]
  },
  {
    icon: <Bot className="text-emerald-500" size={40} />,
    title: "AI Friendly Websites",
    desc: "The future of search is AI. We optimize your site for LLMs and AI crawlers (AEO), ensuring your brand is the primary source of information for AI-generated answers.",
    details: [
      "LLM Optimization (AEO)",
      "Knowledge Graph Integration",
      "Structured Data Excellence",
      "AI Crawler Accessibility"
    ]
  },
  {
    icon: <Sparkles className="text-indigo-500" size={40} />,
    title: "Smart Content Services",
    desc: "Content that speaks to both humans and machines. Our AI-enhanced content strategy ensures your message is discoverable, authoritative, and highly engaging.",
    details: [
      "AI-Assisted Copywriting",
      "Content Gap Analysis",
      "Topic Cluster Strategy",
      "Dynamic Content Updates"
    ]
  },
  {
    icon: <TrendingUp className="text-brand-blue" size={40} />,
    title: "Conversion Optimization",
    desc: "Visibility is only half the battle. We use data-driven CRO techniques to ensure that the traffic we drive actually converts into leads, sales, and loyal customers.",
    details: [
      "A/B Testing & Analysis",
      "User Journey Mapping",
      "Heatmap Tracking",
      "Friction Point Reduction"
    ]
  },
  {
    icon: <MousePointerClick className="text-red-500" size={40} />,
    title: "Smart Pop-Ups",
    desc: "Engagement without the annoyance. Our intelligent, behavior-triggered pop-ups use machine learning to interact with users at the perfect moment to maximize capture.",
    details: [
      "Exit-Intent Technology",
      "Behavioral Triggers",
      "Personalized Offers",
      "Non-Intrusive Design"
    ]
  }
];

const AIVisibilityPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-blue/10 text-brand-blue text-sm font-bold mb-6 border border-brand-blue/20"
          >
            <Cpu size={14} />
            The Future of Search
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-bold mb-8 tracking-tighter"
          >
            SEO, AEO & <span className="text-brand-orange">VISIBILITY</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed"
          >
            In an era dominated by AI and evolving search algorithms, traditional SEO isn't enough. We provide a holistic visibility strategy that ensures your brand is seen, cited, and selected.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-32">
          {visibilityServices.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-10 rounded-[3rem] bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col hover:shadow-2xl transition-all group"
            >
              <div className="mb-8 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 w-fit group-hover:bg-brand-blue group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h2 className="text-3xl font-display font-bold mb-6">{service.title}</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mb-8 leading-relaxed">
                {service.desc}
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 mt-auto">
                {service.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand-blue" size={18} />
                    <span className="text-sm font-medium">{detail}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Visibility Feature Section */}
        <section className="relative py-24 bg-brand-navy rounded-[4rem] overflow-hidden text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          </div>
          <div className="max-w-5xl mx-auto px-12 relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-display font-bold mb-8">Why AI Visibility Matters?</h2>
                <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                  Search is moving from "links" to "answers". If your website isn't optimized for AI agents, you're invisible to a growing segment of users who rely on ChatGPT, Gemini, and Perplexity for information.
                </p>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-orange/20 flex items-center justify-center shrink-0">
                      <Zap className="text-brand-orange" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">Instant Authority</h4>
                      <p className="text-slate-400 text-sm">Be the source AI models cite when answering industry questions.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-blue/20 flex items-center justify-center shrink-0">
                      <Globe className="text-brand-blue" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">Future-Proof Growth</h4>
                      <p className="text-slate-400 text-sm">Stay ahead of algorithm shifts with a machine-readable architecture.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                  <img 
                    src="https://picsum.photos/seed/ai-search/600/800" 
                    alt="AI Search Visualization" 
                    className="w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 glass-card p-6 border-white/20">
                  <div className="text-3xl font-bold text-brand-orange">AEO</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest opacity-60">Answer Engine Optimization</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <div className="mt-32 text-center">
          <h3 className="text-4xl font-display font-bold mb-8">Ready to be seen in the AI era?</h3>
          <Link to="/start-project" className="btn-primary text-lg px-12 py-5 inline-flex items-center gap-3">
            Get a Visibility Audit <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AIVisibilityPage;
