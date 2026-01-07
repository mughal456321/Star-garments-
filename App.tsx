
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import AIStylist from './components/AIStylist';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';
import { Star, ShieldCheck, Truck, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Sherwani', 'Tuxedo', 'Suit', 'Indo-Western'];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: product.sizes[0], selectedColor: product.colors[0] }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen selection:bg-[#d4af37] selection:text-black">
      <Navbar onCartOpen={() => setIsCartOpen(true)} cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)} />
      
      <main>
        <Hero />

        <section id="collection" className="py-24 px-6 max-w-7xl mx-auto scroll-mt-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[12px] uppercase tracking-[0.4em] text-[#d4af37] mb-4 font-bold">The Boutique</h2>
              <h3 className="font-serif text-4xl lg:text-5xl tracking-tight leading-tight">Curated Masterpieces for Your Big Day</h3>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-xs uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                      ? 'bg-[#d4af37] text-black font-bold' 
                      : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* Brand Values */}
        <section className="py-20 border-y border-white/10 bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <ShieldCheck />, title: "Premium Quality", desc: "Italian silks and authentic zardozi" },
              { icon: <Truck />, title: "Global Shipping", desc: "Insured express delivery worldwide" },
              { icon: <Clock />, title: "Timely Delivery", desc: "45-day bespoke creation cycle" },
              { icon: <Star />, title: "Elite Tailoring", desc: "Personal master tailors assigned" }
            ].map((v, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="text-[#d4af37] mb-4 p-3 bg-white/5 rounded-full">{v.icon}</div>
                <h4 className="font-serif text-lg mb-2">{v.title}</h4>
                <p className="text-sm text-white/40 leading-relaxed font-light">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-serif text-4xl lg:text-6xl mb-8 leading-tight">Join the Star Elite</h3>
            <p className="text-white/60 text-lg mb-12 font-light">Be the first to see our limited seasonal drops and gain access to exclusive VIP trunk shows.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="The Gentleman's Email" 
                className="flex-1 bg-white/5 border border-white/10 px-6 py-4 rounded-sm focus:outline-none focus:border-[#d4af37]/50"
              />
              <button className="bg-white text-black font-bold uppercase tracking-widest px-8 py-4 hover:bg-white/90 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0a0a0a] border-t border-white/10 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <h1 className="font-serif text-2xl tracking-[0.2em] font-bold text-white mb-6">
              STAR <span className="text-[#d4af37]">GARMENTS</span>
            </h1>
            <p className="text-sm text-white/40 leading-relaxed font-light">
              Crafting timeless memories through exceptional couture. Our garments are more than clothes; they are heirlooms.
            </p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-white/60 mb-6">Collections</h4>
            <ul className="space-y-4 text-sm text-white/40 font-light">
              <li className="hover:text-[#d4af37] cursor-pointer">Heritage Sherwanis</li>
              <li className="hover:text-[#d4af37] cursor-pointer">The Tuxedo Vault</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Summer Kurtas</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Bespoke Accessories</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-white/60 mb-6">Client Services</h4>
            <ul className="space-y-4 text-sm text-white/40 font-light">
              <li className="hover:text-[#d4af37] cursor-pointer">Book a Consultation</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Shipping & Customs</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Return Policy</li>
              <li className="hover:text-[#d4af37] cursor-pointer">Gifting Services</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-widest text-[10px] text-white/60 mb-6">Atelier</h4>
            <ul className="space-y-4 text-sm text-white/40 font-light">
              <li>102 Savile Row, Mayfair, London</li>
              <li>concierge@stargarments.com</li>
              <li>+44 (0) 20 7946 0999</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/20">
          <p>© 2024 Star Garments Ltd. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveFromCart}
      />
      <AIStylist />

      {/* APK Notice (Simulated for Web) */}
      <div className="fixed top-24 left-6 hidden xl:block animate-in fade-in slide-in-from-left-4 duration-1000 delay-1000">
        <div className="bg-[#d4af37]/10 backdrop-blur-md border border-[#d4af37]/30 p-4 rounded-lg text-xs max-w-[200px]">
          <p className="font-bold text-[#d4af37] mb-2 uppercase tracking-tighter">Mobile Experience</p>
          <p className="text-white/60 leading-tight">For the full Star Garments APK experience, simply "Add to Home Screen" on your mobile browser.</p>
        </div>
      </div>
    </div>
  );
};

export default App;
