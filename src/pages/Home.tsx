import { motion } from 'motion/react';
import { ArrowRight, Star, ChevronRight, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '@/src/constants';

export default function Home() {
  const featuredProducts = PRODUCTS.slice(0, 3);
  
  const testimonials = [
    {
      id: '1',
      name: 'Amaka O.',
      comment: 'The quality of the mirror I got from 5ft3 is unmatched. It transformed my hallway from basic to high-end luxury.',
      role: 'Interior Enthusiast'
    },
    {
      id: '2',
      name: 'Tunde W.',
      comment: 'Excellent styling advice! They helped me pick pieces that actually fit my personality and space perfectly.',
      role: 'New Homeowner'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2000&auto=format&fit=crop"
            alt="Luxury Living Room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-black/30 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-brand-gold uppercase tracking-[0.4em] text-xs font-display mb-6"
          >
            Curated Elegance for Your Home
          </motion.p>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-brand-cream leading-tight mb-8"
          >
            Elevate Your <br />
            <span className="italic">Living Space</span>
          </motion.h1>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <Link
              to="/shop"
              className="bg-brand-cream text-brand-black px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-gold transition-all duration-300 shadow-xl w-full md:w-auto"
            >
              Shop Collection
            </Link>
            <Link
              to="/consultation"
              className="bg-transparent border border-brand-cream/40 text-brand-cream px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-cream hover:text-brand-black transition-all duration-300 backdrop-blur-sm w-full md:w-auto"
            >
              Book Styling
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 text-brand-cream opacity-50"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-cream to-transparent" />
        </motion.div>
      </section>

      {/* Brand Intro */}
      <section className="py-24 px-6 md:px-12 bg-brand-cream">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-sm font-display uppercase tracking-[0.3em] text-brand-warm-brown">The 5ft3 Story</h2>
          <p className="text-3xl md:text-4xl font-serif leading-snug">
            Based in the heart of Wuye, Abuja, we believe that luxury is a feeling, not just a price tag. 
            Our mission is to bring <span className="italic text-brand-warm-brown">intentional beauty</span> to your daily environment.
          </p>
          <div className="pt-8">
            <Link to="/about" className="inline-flex items-center space-x-2 text-brand-black hover:text-brand-warm-brown font-medium tracking-wide transition-colors">
              <span>Read Our Vision</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-16">
            <div className="space-y-4">
              <h2 className="text-sm font-display uppercase tracking-[0.3em] text-brand-warm-brown">Essentials</h2>
              <h3 className="text-4xl font-serif">Aesthetic Fragments</h3>
            </div>
            <Link to="/shop" className="hidden md:flex items-center space-x-2 text-brand-black hover:text-brand-warm-brown transition-colors">
              <span>View All Products</span>
              <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {featuredProducts.map((product) => (
              <motion.div
                key={product.id}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="aspect-[3/4] overflow-hidden bg-brand-cream relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/20 transition-colors duration-300" />
                  <Link
                    to="/shop"
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white text-brand-black px-6 py-3 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0"
                  >
                    Quick Order
                  </Link>
                </div>
                <div className="mt-6 space-y-2 text-center">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-brand-warm-brown">{product.category}</p>
                  <h4 className="text-lg font-serif">{product.name}</h4>
                  <p className="text-brand-black/60 font-sans">{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 md:px-12 bg-brand-beige/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-display uppercase tracking-[0.3em] text-brand-warm-brown mb-4">Reviews</h2>
            <h3 className="text-4xl font-serif italic">What they say about us</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-12 border border-brand-warm-brown/5 relative">
                <div className="flex space-x-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#8B735B" color="#8B735B" />
                  ))}
                </div>
                <p className="text-lg font-serif italic mb-8 leading-relaxed">
                  "{t.comment}"
                </p>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-brand-beige flex items-center justify-center font-display text-sm font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="font-medium text-sm">{t.name}</h5>
                    <p className="text-[10px] uppercase tracking-widest text-brand-black/40">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Inspiration Grid */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
             <div className="flex items-center justify-center space-x-2 text-brand-warm-brown">
                <Instagram size={20} />
                <span className="text-sm font-display uppercase tracking-[0.3em]">@5ft3_Abuja</span>
             </div>
             <h3 className="text-4xl font-serif">Social Spaces</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Grid 1" />
              <img src="https://images.unsplash.com/photo-1616137422495-1e902b721746?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-[3/4] object-cover" alt="Grid 2" />
            </div>
            <div className="space-y-4 pt-12 md:pt-24">
              <img src="https://images.unsplash.com/photo-1615873968403-89e068628265?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-[4/5] object-cover" alt="Grid 3" />
              <img src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Grid 4" />
            </div>
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-[4/3] object-cover" alt="Grid 5" />
              <img src="https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Grid 6" />
            </div>
            <div className="space-y-4 pt-8 md:pt-16">
              <img src="https://images.unsplash.com/photo-1617806118233-18e1db207fa6?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-square object-cover" alt="Grid 7" />
              <img src="https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?q=80&w=1000&auto=format&fit=crop" className="w-full aspect-[2/3] object-cover" alt="Grid 8" />
            </div>
          </div>

          <div className="mt-16 text-center">
            <a 
              href="#" 
              className="inline-block bg-brand-black text-brand-cream px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-brand-gold hover:text-brand-black transition-all duration-300"
            >
              Shop via Instagram DM
            </a>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
