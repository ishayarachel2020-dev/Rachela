import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Clock, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <header className="mb-24 text-center space-y-6">
          <h1 className="text-sm font-display uppercase tracking-[0.4em] text-brand-warm-brown">Connect With Us</h1>
          <h2 className="text-5xl md:text-7xl font-serif">Visit Our <span className="italic">Studio</span></h2>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div className="space-y-6">
                 <div className="w-12 h-12 bg-brand-beige flex items-center justify-center text-brand-warm-brown">
                    <MapPin size={24} />
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-sm font-display uppercase tracking-widest font-bold">Location</h4>
                    <p className="text-brand-black/60 leading-relaxed italic">
                       Wuye District, <br />
                       Abuja, Nigeria
                    </p>
                 </div>
               </div>

               <div className="space-y-6">
                 <div className="w-12 h-12 bg-brand-beige flex items-center justify-center text-brand-warm-brown">
                    <Clock size={24} />
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-sm font-display uppercase tracking-widest font-bold">Hours</h4>
                    <p className="text-brand-black/60 leading-relaxed italic">
                      Mon - Fri: 9am - 6pm <br />
                      Sat: 10am - 4pm
                    </p>
                 </div>
               </div>

               <div className="space-y-6">
                 <div className="w-12 h-12 bg-brand-beige flex items-center justify-center text-brand-warm-brown">
                    <Phone size={24} />
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-sm font-display uppercase tracking-widest font-bold">Call Us</h4>
                    <p className="text-brand-black/60 leading-relaxed italic">
                      +234 800 000 0000
                    </p>
                 </div>
               </div>

               <div className="space-y-6">
                 <div className="w-12 h-12 bg-brand-beige flex items-center justify-center text-brand-warm-brown">
                    <Mail size={24} />
                 </div>
                 <div className="space-y-2">
                    <h4 className="text-sm font-display uppercase tracking-widest font-bold">Email</h4>
                    <p className="text-brand-black/60 leading-relaxed italic">
                      hello@5ft3.com
                    </p>
                 </div>
               </div>
            </div>

            <div className="p-8 border border-brand-warm-brown/10 bg-brand-cream space-y-6">
               <h4 className="text-lg font-serif italic">Social & Inquiries</h4>
               <div className="flex flex-col space-y-4">
                  <a href="#" className="flex items-center space-x-4 group">
                     <div className="p-3 bg-brand-black text-brand-cream rounded-full group-hover:bg-brand-warm-brown transition-colors">
                        <Instagram size={20} />
                     </div>
                     <span className="text-sm uppercase tracking-widest font-medium">Follow @5ft3_Abuja</span>
                  </a>
                  <a href="#" className="flex items-center space-x-4 group">
                     <div className="p-3 bg-brand-black text-brand-cream rounded-full group-hover:bg-brand-warm-brown transition-colors">
                        <MessageCircle size={20} />
                     </div>
                     <span className="text-sm uppercase tracking-widest font-medium">Chat on WhatsApp</span>
                  </a>
               </div>
            </div>

            <div className="aspect-video w-full grayscale contrast-125 opacity-70 border border-brand-black/10">
               {/* Simulated Map View */}
               <div className="w-full h-full bg-brand-beige relative flex items-center justify-center">
                  <MapPin size={48} className="text-brand-warm-brown animate-bounce" />
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-brand-black/80 text-brand-cream text-[10px] uppercase tracking-widest text-center">
                    Interactive Map Integration Coming Soon
                  </div>
               </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-4">
               <h3 className="text-3xl font-serif">Drop a Note</h3>
               <p className="text-brand-black/60">Have a question about a product or order? Send us a message and we'll get back to you shortly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
               <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Your Name</label>
                  <input 
                    required
                    type="text" 
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-transparent border-b border-brand-black/20 py-3 focus:outline-none focus:border-brand-warm-brown transition-colors text-sm"
                    placeholder="Enter your full name"
                  />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                    className="w-full bg-transparent border-b border-brand-black/20 py-3 focus:outline-none focus:border-brand-warm-brown transition-colors text-sm"
                    placeholder="Enter your email"
                  />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Your Message</label>
                  <textarea 
                    required
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    className="w-full bg-transparent border-b border-brand-black/20 py-3 focus:outline-none focus:border-brand-warm-brown transition-colors text-sm min-h-[150px] resize-none"
                    placeholder="How can we help you?"
                  />
               </div>

               <button 
                 disabled={sent}
                 className="w-full bg-brand-black text-brand-cream py-5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-brand-warm-brown transition-all duration-300 shadow-xl flex items-center justify-center space-x-3"
               >
                 <span>{sent ? 'Message Sent' : 'Send Message'}</span>
                 <Send size={18} />
               </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
