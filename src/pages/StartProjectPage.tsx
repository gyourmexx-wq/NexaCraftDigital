import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Rocket, User, Briefcase, Clock, DollarSign, MessageSquare, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

const steps = [
  { id: 1, title: 'Basics', icon: <User size={20} /> },
  { id: 2, title: 'Project', icon: <Briefcase size={20} /> },
  { id: 3, title: 'Details', icon: <Clock size={20} /> },
];

const StartProjectPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: 'Web Development',
    budget: '1k-5k',
    timeline: '1-3 Months',
    description: '',
    discovery: 'Social Media'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to your backend
    console.log('Form Submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full mx-6 bg-white dark:bg-slate-900 p-12 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800 text-center"
        >
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-4xl font-display font-bold mb-4">Project Received!</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg">
            Thank you for choosing NexaCraftDigital. Our team will review your project details and get back to you within 24-48 hours.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="btn-primary"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 text-brand-orange text-sm font-semibold mb-6 border border-brand-orange/20"
          >
            <Rocket size={16} />
            Let's Launch Your Vision
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-display font-bold mb-4"
          >
            Start Your <span className="text-brand-blue">Project</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400 text-lg"
          >
            Tell us about your goals and we'll help you craft the perfect digital solution.
          </motion.p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 relative">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0 rounded-full" />
          <div 
            className="absolute top-1/2 left-0 h-1 bg-brand-blue -translate-y-1/2 z-0 rounded-full transition-all duration-500"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
          <div className="relative z-10 flex justify-between">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center">
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-4",
                  currentStep >= step.id 
                    ? "bg-brand-blue border-brand-blue text-white shadow-lg shadow-brand-blue/20" 
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400"
                )}>
                  {step.icon}
                </div>
                <span className={cn(
                  "mt-2 text-sm font-bold transition-colors duration-500",
                  currentStep >= step.id ? "text-brand-blue" : "text-slate-400"
                )}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800">
          <form onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold mb-6">Personal & Business Information</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email Address</label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" 
                        placeholder="john@company.com" 
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Company Name (Optional)</label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" 
                        placeholder="Acme Inc." 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" 
                        placeholder="+234 ..." 
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold mb-6">Project Scope</h2>
                  <div>
                    <label className="block text-sm font-semibold mb-2">What service do you need?</label>
                    <select 
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue appearance-none"
                    >
                      <option>Web Development</option>
                      <option>App Development</option>
                      <option>Web & UI/UX Design</option>
                      <option>Graphic Design & Branding</option>
                      <option>IT Solutions</option>
                      <option>Content Creation</option>
                    </select>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                        <DollarSign size={16} /> Estimated Budget
                      </label>
                      <select 
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue appearance-none"
                      >
                        <option value="1k-5k">$1,000 - $5,000</option>
                        <option value="5k-10k">$5,000 - $10,000</option>
                        <option value="10k-25k">$10,000 - $25,000</option>
                        <option value="25k+">$25,000+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                        <Clock size={16} /> Desired Timeline
                      </label>
                      <select 
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue appearance-none"
                      >
                        <option>Less than 1 Month</option>
                        <option>1-3 Months</option>
                        <option>3-6 Months</option>
                        <option>6+ Months</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-2xl font-bold mb-6">Final Details</h2>
                  <div>
                    <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                      <MessageSquare size={16} /> Project Description
                    </label>
                    <textarea 
                      name="description"
                      required
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={6} 
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" 
                      placeholder="Tell us what you'd like us to do for you. What are your main objectives?"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">How did you hear about us?</label>
                    <select 
                      name="discovery"
                      value={formData.discovery}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue appearance-none"
                    >
                      <option>Social Media</option>
                      <option>Referral</option>
                      <option>Search Engine</option>
                      <option>Other</option>
                    </select>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-12 flex justify-between items-center">
              {currentStep > 1 ? (
                <button 
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 font-bold text-slate-500 hover:text-brand-blue transition-colors"
                >
                  <ArrowLeft size={20} /> Previous Step
                </button>
              ) : <div />}

              {currentStep < steps.length ? (
                <button 
                  type="button"
                  onClick={nextStep}
                  className="btn-primary flex items-center gap-2"
                >
                  Next Step <ArrowRight size={20} />
                </button>
              ) : (
                <button 
                  type="submit"
                  className="btn-primary flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20"
                >
                  Submit Project <CheckCircle2 size={20} />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StartProjectPage;
