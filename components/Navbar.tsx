
import React from 'react';
import { ShoppingBag, Search, Menu, User, Stars } from 'lucide-react';

interface NavbarProps {
  onCartOpen: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartOpen, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-lg border-b border-white/10 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="lg:hidden text-white/70 hover:text-[#d4af37]">
            <Menu size={24} />
          </button>
          <div className="hidden lg:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
            <a href="#" className="text-white hover:text-[#d4af37] transition-colors">Sherwanis</a>
            <a href="#" className="text-white hover:text-[#d4af37] transition-colors">Tuxedos</a>
            <a href="#" className="text-white hover:text-[#d4af37] transition-colors">Suits</a>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <h1 className="font-serif text-2xl lg:text-3xl tracking-[0.2em] font-bold text-white flex items-center gap-2">
            STAR <span className="text-[#d4af37]"><Stars fill="#d4af37" size={20} /></span> GARMENTS
          </h1>
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-light">Elite Bridal Couture</p>
        </div>

        <div className="flex items-center gap-6">
          <button className="hidden sm:block text-white/70 hover:text-[#d4af37] transition-colors">
            <Search size={20} />
          </button>
          <button className="text-white/70 hover:text-[#d4af37] transition-colors">
            <User size={20} />
          </button>
          <button 
            onClick={onCartOpen}
            className="relative text-white/70 hover:text-[#d4af37] transition-colors"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#d4af37] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
