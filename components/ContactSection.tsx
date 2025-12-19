
import React from 'react';
import { ADDRESS, EMAIL, PHONE, COMPANY_NAME } from '../constants';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-indigo-600 dark:text-indigo-400 font-bold tracking-widest uppercase text-sm">Get In Touch</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight transition-colors">Let's Discuss Your Next Big Project</h3>
              <p className="text-gray-600 dark:text-slate-400 text-lg transition-colors">
                Ready to take your business to the next level? Our team at Digital Dinesh is here to help you navigate the digital landscape.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg transition-colors">Office Address</h4>
                  <p className="text-gray-600 dark:text-slate-400 transition-colors">{ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 bg-green-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-green-600 dark:text-green-400 group-hover:bg-green-600 group-hover:text-white transition-all">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg transition-colors">Call Us</h4>
                  <p className="text-gray-600 dark:text-slate-400 transition-colors">{PHONE}</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="w-12 h-12 bg-blue-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg transition-colors">Email Us</h4>
                  <p className="text-gray-600 dark:text-slate-400 transition-colors">{EMAIL}</p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-indigo-900 dark:bg-indigo-950 rounded-3xl text-white relative overflow-hidden transition-colors">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -mr-16 -mt-16"></div>
              <h4 className="text-xl font-bold mb-2">Visit Our Office</h4>
              <p className="text-indigo-200 mb-6">Located in the heart of Uttam Nagar, New Delhi.</p>
              <div className="rounded-xl overflow-hidden h-48 border border-white/10 grayscale dark:invert dark:opacity-80">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.269412586676!2d77.0427671!3d28.621743!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d057777777777%3A0x7777777777777777!2sVipin%20Garden%2C%20Uttam%20Nagar%2C%20New%20Delhi%2C%20Delhi%20110059!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-slate-900 p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 transition-colors">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 transition-colors">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Dinesh Kumar" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 transition-colors">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="dinesh@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 transition-colors">Service Required</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all">
                  <option>SEO Services</option>
                  <option>PPC Advertising</option>
                  <option>Social Media Marketing</option>
                  <option>Web Development</option>
                  <option>Content Strategy</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 transition-colors">Your Message</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all" placeholder="Tell us about your business goals..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
