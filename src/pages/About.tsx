import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <header className="mb-24 text-center max-w-3xl mx-auto space-y-6">
          <h1 className="text-sm font-display uppercase tracking-[0.4em] text-brand-warm-brown">Our Story</h1>
          <h2 className="text-5xl md:text-7xl font-serif">A Studio for Modern Living</h2>
          <p className="text-brand-black/60 text-lg leading-relaxed pt-4">
            Founded with a passion for intentional design and architectural beauty, 
            5ft3 is redefining the standard for luxury home decor in Abuja.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-32">
          <div className="relative">
            <div className="aspect-[4/3] bg-brand-beige overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=1400&auto=format&fit=crop" 
                  alt="Founder styling a room"
                  className="w-full h-full object-cover" 
                />
            </div>
            <div className="absolute -bottom-12 -right-12 w-2/3 aspect-square bg-brand-warm-brown/90 p-12 text-brand-cream hidden md:flex flex-col justify-end">
               <span className="text-5xl font-serif italic mb-4">"</span>
               <p className="text-xl font-serif leading-relaxed italic">
                 "We don't just sell pieces; we curate experiences that begin at your front door."
               </p>
            </div>
          </div>
          <div className="space-y-8">
            <h3 className="text-3xl font-serif">The Vision</h3>
            <p className="text-brand-black/70 leading-relaxed text-lg">
              At 5ft3, we believe that your home should be your sanctuary—a reflection of your journey, your aspirations, and your unique aesthetic. Our collection is meticulously curated to bring together pieces that are both timeless and contemporary.
            </p>
            <p className="text-brand-black/70 leading-relaxed text-lg">
              Based in Wuye, Abuja, we source high-quality, aesthetic, and architectural decor pieces that elevate everyday spaces. Whether it's a statement mirror or a textured accent basket, every item is chosen with intention.
            </p>
            <div className="pt-4 border-t border-brand-warm-brown/10">
              <div className="grid grid-cols-2 gap-8">
                <div>
                   <h4 className="font-display uppercase tracking-widest text-xs font-bold mb-2">Intentional</h4>
                   <p className="text-sm text-brand-black/60">Every detail serves a purpose in creating harmony.</p>
                </div>
                <div>
                   <h4 className="font-display uppercase tracking-widest text-xs font-bold mb-2">Modern</h4>
                   <p className="text-sm text-brand-black/60">Curating the best of contemporary architectural design.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-brand-black text-brand-cream p-12 md:p-24 text-center space-y-12 mb-32">
          <h2 className="text-sm font-display uppercase tracking-[0.4em] text-brand-gold">Our Philosophy</h2>
          <h3 className="text-4xl md:text-6xl font-serif max-w-4xl mx-auto leading-tight italic">
            "We believe in the power of beautiful spaces to inspire better lives."
          </h3>
          <div className="h-[1px] w-24 bg-brand-gold mx-auto" />
          <p className="text-brand-cream/60 max-w-2xl mx-auto text-lg">
            Our mission is to empower women, professionals, and homeowners to take pride in their spaces through expert styling and premium decor.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12">
           <div className="space-y-6 bg-white p-8 border border-brand-warm-brown/5">
              <span className="text-brand-warm-brown font-display text-4xl font-bold">01</span>
              <h4 className="text-2xl font-serif">Curation</h4>
              <p className="text-brand-black/60 leading-relaxed">
                We scour the globe and local markets for pieces that meet our high standards of quality and aesthetic appeal.
              </p>
           </div>
           <div className="space-y-6 bg-white p-8 border border-brand-warm-brown/5">
              <span className="text-brand-warm-brown font-display text-4xl font-bold">02</span>
              <h4 className="text-2xl font-serif">Styling</h4>
              <p className="text-brand-black/60 leading-relaxed">
                Beyond products, we offer personalized advice to help you integrate our pieces into your existing home.
              </p>
           </div>
           <div className="space-y-6 bg-white p-8 border border-brand-warm-brown/5">
              <span className="text-brand-warm-brown font-display text-4xl font-bold">03</span>
              <h4 className="text-2xl font-serif">Community</h4>
              <p className="text-brand-black/60 leading-relaxed">
                We are proud to be part of the Abuja creative landscape, supporting modern lifestyle and home ownership.
              </p>
           </div>
        </section>
      </div>
    </motion.div>
  );
}
