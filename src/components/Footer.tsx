import { Instagram, MessageCircle, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-cream py-16 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-display font-bold tracking-widest">5FT3</h2>
          <p className="text-brand-cream/60 leading-relaxed max-w-xs">
            Elevating living spaces with intentional, modern luxury decor. Based in Wuye, Abuja.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-brand-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-brand-gold transition-colors"><MessageCircle size={20} /></a>
            <a href="#" className="hover:text-brand-gold transition-colors"><Mail size={20} /></a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-display uppercase tracking-[0.2em] mb-6">Explore</h3>
          <ul className="space-y-4 text-brand-cream/60 text-sm">
            <li><Link to="/" className="hover:text-brand-cream transition-colors">Home</Link></li>
            <li><Link to="/shop" className="hover:text-brand-cream transition-colors">Shop All</Link></li>
            <li><Link to="/consultation" className="hover:text-brand-cream transition-colors">Styling Consultation</Link></li>
            <li><Link to="/about" className="hover:text-brand-cream transition-colors">Our Story</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-display uppercase tracking-[0.2em] mb-6">Contact</h3>
          <ul className="space-y-4 text-brand-cream/60 text-sm">
            <li className="flex items-start space-x-3">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <span>Wuye, Abuja, Nigeria</span>
            </li>
            <li className="flex items-start space-x-3">
              <Phone size={16} className="mt-1 flex-shrink-0" />
              <span>+234 800 000 0000</span>
            </li>
            <li className="flex items-start space-x-3">
              <Mail size={16} className="mt-1 flex-shrink-0" />
              <span>hello@5ft3.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-display uppercase tracking-[0.2em] mb-6">Newsletter</h3>
          <p className="text-sm text-brand-cream/60 mb-6">Join our community for decor tips and new arrivals.</p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Email address"
              className="bg-transparent border border-brand-cream/20 px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-gold transition-colors"
            />
            <button className="bg-brand-cream text-brand-black px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-brand-gold transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-brand-cream/10 text-center text-xs text-brand-cream/40 tracking-widest uppercase">
        © {new Date().getFullYear()} 5FT3 Interior Decor. All Rights Reserved.
      </div>
    </footer>
  );
}
