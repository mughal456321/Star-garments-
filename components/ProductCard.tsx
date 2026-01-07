
import React from 'react';
import { Plus, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-[#121212] border border-white/5 rounded-sm overflow-hidden transition-all duration-500 hover:border-[#d4af37]/30">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button className="p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:text-[#d4af37]">
            <Heart size={20} />
          </button>
        </div>
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button 
                onClick={() => onAddToCart(product)}
                className="bg-white text-black px-6 py-2 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
            >
                <Plus size={18} /> Add to Collection
            </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-[10px] uppercase tracking-widest text-[#d4af37] mb-1">{product.category}</p>
            <h3 className="font-serif text-xl tracking-tight text-white">{product.name}</h3>
          </div>
          <span className="text-lg font-bold text-white/90 font-mono">${product.price}</span>
        </div>
        <p className="text-sm text-white/40 line-clamp-1 font-light">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;
