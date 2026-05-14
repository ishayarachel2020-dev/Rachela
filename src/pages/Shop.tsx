import { motion } from 'motion/react';
import { useState } from 'react';
import { PRODUCTS } from '@/src/constants';
import { Search, Filter, X, ShoppingBag } from 'lucide-react';
import { Product } from '@/src/types';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categories = ['All', 'Mirrors', 'Lamps', 'Wall decor', 'Decorative accents', 'Storage pieces', 'Tables'];

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-sm font-display uppercase tracking-[0.4em] text-brand-warm-brown mb-6">Collections</h1>
          <h2 className="text-5xl md:text-6xl font-serif">The Curated Edit</h2>
        </header>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16 border-y border-brand-warm-brown/10 py-8">
          <div className="flex flex-wrap gap-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs uppercase tracking-widest pb-1 transition-all border-b ${
                  selectedCategory === cat ? 'border-brand-warm-brown text-brand-warm-brown' : 'border-transparent text-brand-black/60 hover:text-brand-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-black/30" size={16} />
            <input
              type="text"
              placeholder="Search pieces..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-brand-beige/20 border border-brand-warm-brown/10 pl-10 pr-4 py-2 text-sm w-full focus:outline-none focus:border-brand-warm-brown/40 transition-colors"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="aspect-[4/5] overflow-hidden bg-brand-cream relative mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/10 transition-colors duration-300" />
                <button className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white text-brand-black px-6 py-3 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 shadow-lg flex items-center space-x-2">
                   <span>Details</span>
                </button>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-brand-warm-brown">{product.category}</p>
                <h3 className="text-lg font-serif group-hover:text-brand-warm-brown transition-colors">{product.name}</h3>
                <p className="text-brand-black/60 font-sans tracking-wide">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-32 space-y-4">
            <p className="text-xl font-serif italic text-brand-black/40">No pieces found matching your criteria.</p>
            <button 
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="text-brand-warm-brown border-b border-brand-warm-brown text-sm uppercase tracking-widest pb-1"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-brand-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          />
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative bg-brand-cream max-w-5xl w-full max-h-[90vh] overflow-y-auto overflow-x-hidden flex flex-col md:flex-row shadow-2xl"
          >
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 z-10 p-2 text-brand-black hover:text-brand-warm-brown transition-colors"
            >
              <X size={24} />
            </button>

            <div className="w-full md:w-1/2 h-[400px] md:h-auto overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-[0.3em] text-brand-warm-brown">{selectedProduct.category}</p>
                <h2 className="text-4xl font-serif">{selectedProduct.name}</h2>
                <p className="text-2xl text-brand-warm-brown font-display">{selectedProduct.price}</p>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-[0.2em] font-bold">The Details</h4>
                <p className="text-brand-black/70 leading-relaxed">
                  {selectedProduct.description}
                </p>
                <p className="text-brand-black/70 leading-relaxed">
                  Every piece in our collection is handpicked for its quality and aesthetic appeal. At 5ft3, we ensure that our decor elements add both character and class to your living environment.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <a
                  href={`https://wa.me/2348000000000?text=Hello, I'm interested in ordering the ${selectedProduct.name}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full bg-brand-black text-white text-center py-5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-brand-warm-brown transition-all duration-300 shadow-xl"
                >
                  Order via WhatsApp
                </a>
                <a
                  href="#"
                  className="block w-full border border-brand-black text-brand-black text-center py-5 text-sm font-bold uppercase tracking-[0.2em] hover:bg-brand-black hover:text-white transition-all duration-300"
                >
                  Order via Instagram DM
                </a>
              </div>
              
              <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-brand-black/40">
                <ShoppingBag size={14} />
                <span>Available for pickup in Wuye, Abuja or delivery within Nigeria</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
