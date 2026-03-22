import React from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Cpu, 
  Lightbulb, 
  Search, 
  Link as LinkIcon, 
  CreditCard, 
  Truck, 
  Mail, 
  BarChart3, 
  FileText, 
  Activity,
  ArrowRight,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

const solutions = [
  {
    icon: <MessageSquare className="text-brand-blue" size={40} />,
    title: "Smart Chatbot",
    desc: "Deploy AI-powered conversational agents that understand context and intent. Our chatbots provide 24/7 support, qualify leads, and handle complex queries with human-like precision.",
    features: ["Natural Language Processing", "Multi-platform Integration", "Lead Qualification", "24/7 Automated Support"]
  },
  {
    icon: <Cpu className="text-brand-orange" size={40} />,
    title: "Automated Agents & Processes",
    desc: "Transform your operations with autonomous AI agents. We automate repetitive tasks and complex workflows, allowing your team to focus on high-value strategic initiatives.",
    features: ["Workflow Automation", "Autonomous AI Agents", "Error Reduction", "Operational Efficiency"]
  },
  {
    icon: <Lightbulb className="text-purple-500" size={40} />,
    title: "AI Consultancy",
    desc: "Navigate the AI landscape with confidence. We provide strategic guidance on AI adoption, helping you identify high-impact use cases and implement scalable AI solutions.",
    features: ["AI Readiness Assessment", "Strategic Roadmap", "ROI Analysis", "Implementation Support"]
  },
  {
    icon: <Search className="text-emerald-500" size={40} />,
    title: "Smart Search",
    desc: "Upgrade your platform's discovery experience. Our semantic search solutions understand user intent, delivering highly relevant results even with complex or vague queries.",
    features: ["Semantic Search", "Vector Embeddings", "Personalized Results", "Cross-platform Search"]
  },
  {
    icon: <LinkIcon className="text-indigo-500" size={40} />,
    title: "Connect your ERP to Everything",
    desc: "Break down data silos. We seamlessly integrate your ERP system with web applications, e-commerce platforms, and third-party APIs for real-time data synchronization.",
    features: ["Real-time Sync", "Custom API Development", "Data Integrity", "Legacy System Bridge"]
  },
  {
    icon: <CreditCard className="text-brand-blue" size={40} />,
    title: "Payment Integration",
    desc: "Secure and frictionless global payments. We implement robust payment gateways that support multiple currencies, subscription models, and local payment methods.",
    features: ["Global Gateway Setup", "Subscription Billing", "Fraud Protection", "PCI Compliance"]
  },
  {
    icon: <Truck className="text-brand-orange" size={40} />,
    title: "Shipping Integration",
    desc: "Automate your logistics from checkout to delivery. We integrate major shipping carriers for real-time rate calculations, label generation, and automated tracking updates.",
    features: ["Carrier API Integration", "Real-time Tracking", "Automated Labeling", "Logistics Optimization"]
  },
  {
    icon: <Mail className="text-purple-500" size={40} />,
    title: "Email & SMS",
    desc: "Engage your audience at the right time. We build automated communication systems for marketing campaigns, transactional alerts, and two-factor authentication.",
    features: ["Automated Workflows", "Transactional Messaging", "Personalized Campaigns", "High Deliverability"]
  },
  {
    icon: <BarChart3 className="text-emerald-500" size={40} />,
    title: "Sales Dashboard",
    desc: "Visualize your success in real-time. Our custom sales dashboards provide a clear view of your revenue, conversion rates, and sales trends to drive informed decisions.",
    features: ["Real-time Data Visualization", "KPI Tracking", "Trend Analysis", "Custom Reporting"]
  },
  {
    icon: <FileText className="text-indigo-500" size={40} />,
    title: "Smart Report",
    desc: "Turn raw data into actionable intelligence. Our AI-generated reports summarize complex datasets into clear, executive-level summaries and strategic insights.",
    features: ["AI Data Summarization", "Automated Reporting", "Insight Extraction", "Custom Templates"]
  },
  {
    icon: <Activity className="text-brand-blue" size={40} />,
    title: "Performance Analytics",
    desc: "Deep-dive into your application's health. We implement comprehensive tracking to monitor user behavior, system performance, and business growth metrics.",
    features: ["User Behavior Tracking", "System Health Monitoring", "Growth Analytics", "Performance Audits"]
  }
];

const SolutionsPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-bold mb-6 border border-brand-orange/20"
          >
            <Zap size={14} />
            Tailored Digital Excellence
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-8xl font-display font-bold mb-8 tracking-tighter"
          >
            OUR <span className="text-brand-blue">SOLUTIONS</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-3xl mx-auto text-xl leading-relaxed"
          >
            We provide end-to-end digital solutions that solve complex business problems, automate workflows, and drive measurable growth through technology.
          </motion.p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {solutions.map((solution, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 shadow-xl border border-slate-100 dark:border-slate-800 flex flex-col hover:shadow-2xl transition-all group"
            >
              <div className="mb-8 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 w-fit group-hover:bg-brand-orange group-hover:text-white transition-colors">
                {solution.icon}
              </div>
              <h2 className="text-2xl font-display font-bold mb-4">{solution.title}</h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed flex-grow">
                {solution.desc}
              </p>
              
              <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                {solution.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-3">
                    <CheckCircle2 className="text-brand-blue" size={16} />
                    <span className="text-xs font-medium opacity-80">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Integration Feature Section */}
        <section className="relative py-24 bg-brand-blue rounded-[4rem] overflow-hidden text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          </div>
          <div className="max-w-5xl mx-auto px-12 relative z-10 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tighter">Unified Digital Ecosystem</h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
              We don't just build isolated tools; we create integrated ecosystems where your ERP, sales data, and AI agents work in perfect harmony.
            </p>
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
                <div className="text-3xl font-bold mb-2">100%</div>
                <div className="text-xs uppercase tracking-widest opacity-60">Custom Built</div>
              </div>
              <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
                <div className="text-3xl font-bold mb-2">Secure</div>
                <div className="text-xs uppercase tracking-widest opacity-60">Enterprise Grade</div>
              </div>
              <div className="p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
                <div className="text-3xl font-bold mb-2">Scalable</div>
                <div className="text-xs uppercase tracking-widest opacity-60">Future Proof</div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <div className="mt-32 text-center">
          <h3 className="text-4xl font-display font-bold mb-8">Need a custom solution for your business?</h3>
          <Link to="/start-project" className="btn-primary text-lg px-12 py-5 inline-flex items-center gap-3">
            Get a Custom Proposal <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SolutionsPage;
