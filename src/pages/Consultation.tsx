import { motion } from 'motion/react';
import { Upload, Send, CheckCircle2, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function Consultation() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const steps = [
    {
      title: 'The Analysis',
      desc: 'We start with a deep dive into your current space, layout, and style preferences.'
    },
    {
      title: 'Curated Moodboard',
      desc: 'Our team creates a personalized visual guide with recommended pieces and color palettes.'
    },
    {
      title: 'The Transformation',
      desc: 'Guided placement and final styling touches to bring your intentional home to life.'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          
          <div className="space-y-12">
            <header className="space-y-6">
              <h1 className="text-sm font-display uppercase tracking-[0.4em] text-brand-warm-brown">Styling Services</h1>
              <h2 className="text-5xl md:text-7xl font-serif leading-tight">Expert Decor <br /><span className="italic">Consultation</span></h2>
              <p className="text-brand-black/60 text-lg leading-relaxed max-w-md">
                Not sure where to start? Let us help you curate a space that feels like home. Our personalized styling service is designed to take the guesswork out of interior decor.
              </p>
            </header>

            <div className="space-y-12">
               {steps.map((step, idx) => (
                 <div key={idx} className="flex gap-8 group">
                    <span className="text-5xl font-display font-bold text-brand-warm-brown/10 group-hover:text-brand-warm-brown/30 transition-colors">0{idx+1}</span>
                    <div className="space-y-2">
                       <h4 className="text-xl font-serif">{step.title}</h4>
                       <p className="text-brand-black/60 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                 </div>
               ))}
            </div>

            <div className="bg-brand-beige/30 p-8 border-l-2 border-brand-warm-brown">
               <h4 className="text-sm font-display uppercase tracking-widest font-bold mb-4">Before & After</h4>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                     <div className="aspect-square bg-gray-200 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover grayscale" />
                     </div>
                     <p className="text-[10px] uppercase tracking-widest text-center opacity-50">Before</p>
                  </div>
                  <div className="space-y-2">
                     <div className="aspect-square bg-gray-200 overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" />
                     </div>
                     <p className="text-[10px] uppercase tracking-widest text-center text-brand-warm-brown">After</p>
                  </div>
               </div>
            </div>
          </div>

          <div className="bg-brand-cream p-8 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-warm-brown/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-24 space-y-6"
              >
                <div className="w-20 h-20 bg-brand-warm-brown text-brand-cream rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg">
                   <CheckCircle2 size={40} />
                </div>
                <h3 className="text-3xl font-serif">Request Received</h3>
                <p className="text-brand-black/60 max-w-xs mx-auto">
                  Thank you for reaching out. A member of the 5ft3 styling team will contact you within 24 hours.
                </p>
                <div className="pt-8">
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-sm border-b border-brand-black pb-1 uppercase tracking-widest hover:text-brand-warm-brown hover:border-brand-warm-brown transition-colors"
                  >
                    Send another request
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="space-y-10 relative z-10">
                <div className="space-y-2">
                  <h3 className="text-3xl font-serif">Request Advice</h3>
                  <p className="text-brand-black/50 text-sm italic">Tell us about your space and goals.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Full Name</label>
                      <input 
                        required
                        type="text" 
                        className="w-full bg-transparent border-b border-brand-black/20 pb-2 focus:outline-none focus:border-brand-warm-brown transition-colors text-sm"
                        placeholder="Adama Johnson"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Email Address</label>
                      <input 
                        required
                        type="email" 
                        className="w-full bg-transparent border-b border-brand-black/20 pb-2 focus:outline-none focus:border-brand-warm-brown transition-colors text-sm"
                        placeholder="adama@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Your Space</label>
                    <select className="w-full bg-transparent border-b border-brand-black/20 pb-2 focus:outline-none focus:border-brand-warm-brown transition-colors text-sm cursor-pointer">
                      <option>Living Room</option>
                      <option>Bedroom</option>
                      <option>Dining Area</option>
                      <option>Office</option>
                      <option>Full Apartment</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">What's your vision?</label>
                    <textarea 
                      required
                      className="w-full bg-transparent border-b border-brand-black/20 pb-2 focus:outline-none focus:border-brand-warm-brown transition-colors text-sm min-h-[100px] resize-none"
                      placeholder="I want a minimalist yet warm feel for my penthouse..."
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold opacity-40">Upload Room Inspiration</label>
                    <div className="border-2 border-dashed border-brand-warm-brown/20 p-8 text-center bg-brand-warm-brown/[0.02] cursor-pointer hover:bg-brand-warm-brown/[0.05] transition-colors rounded-lg">
                       <Upload className="mx-auto mb-4 text-brand-black/20" size={32} />
                       <p className="text-xs text-brand-black/40">Drag & drop or <span className="text-brand-warm-brown font-bold">browse files</span></p>
                       <p className="text-[10px] text-brand-black/20 mt-2">Maximum file size: 10MB (JPG, PNG)</p>
                    </div>
                  </div>

                  <button className="w-full bg-brand-black text-brand-cream py-5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-brand-warm-brown transition-all duration-300 shadow-xl flex items-center justify-center space-x-3">
                    <span>Submit Request</span>
                    <Send size={18} />
                  </button>
                </form>
              </div>
            )}
          </div>

        </div>
      </div>
    </motion.div>
  );
}
