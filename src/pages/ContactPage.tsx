import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const ContactPage = () => {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-bold mb-6"
          >
            Get In <span className="text-brand-orange">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg"
          >
            Ready to start your next digital project? We're here to help you build something amazing.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-display font-bold mb-8">Contact Information</h2>
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-1">Phone Numbers</div>
                  <div className="text-xl font-semibold">+234 806 737 1786</div>
                  <div className="text-xl font-semibold">+234 808 668 1800</div>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <Mail size={28} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-1">Email Address</div>
                  <a href="mailto:godwinolorunyomi743@gmail.com" className="text-xl font-semibold hover:text-brand-blue transition-colors">godwinolorunyomi743@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <div className="text-sm text-slate-500 uppercase tracking-widest font-bold mb-1">Our Office</div>
                  <div className="text-xl font-semibold">123 Innovation Way, Digital City</div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-xl font-bold mb-6">Connect on WhatsApp</h3>
              <a 
                href="https://wa.me/2348067371786" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-emerald-500/20"
              >
                <MessageSquare size={24} />
                Chat with us on WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-slate-900 p-8 md:p-12 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" placeholder="john@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Project Type</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue appearance-none">
                  <option>Web Development</option>
                  <option>App Development</option>
                  <option>UI/UX Design</option>
                  <option>Branding</option>
                  <option>IT Solutions</option>
                  <option>Content Creation</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border-none focus:ring-2 focus:ring-brand-blue" placeholder="Tell us about your project..."></textarea>
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2">
                Send Message <ArrowRight size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
