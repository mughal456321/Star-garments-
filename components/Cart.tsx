
import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }) => {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/80 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#0d0d0d] z-[70] shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="font-serif text-2xl tracking-tight flex items-center gap-3">
            Your Collection <ShoppingBag size={24} className="text-[#d4af37]" />
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-white/60">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <ShoppingBag size={64} className="mb-4" />
              <p className="text-xl font-light">Your collection is empty</p>
              <button onClick={onClose} className="mt-6 text-[#d4af37] underline tracking-widest text-sm uppercase">Start Exploring</button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-24 h-32 flex-shrink-0 bg-[#1a1a1a] rounded overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-serif text-lg leading-tight">{item.name}</h3>
                    <button onClick={() => onRemove(item.id)} className="text-white/30 hover:text-red-400">
                      <X size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-white/40 mb-3">{item.selectedSize} | {item.selectedColor}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3 bg-white/5 px-2 py-1 rounded">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-white/60 hover:text-[#d4af37]"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-bold min-w-[20px] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-white/60 hover:text-[#d4af37]"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-mono text-lg">${item.price * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 border-t border-white/10 bg-[#0a0a0a]">
            <div className="flex justify-between items-center mb-6">
              <span className="text-white/60 tracking-widest uppercase text-sm">Subtotal</span>
              <span className="text-2xl font-mono">${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-[#d4af37] text-black font-bold py-4 uppercase tracking-[0.2em] text-sm hover:bg-[#c4a132] transition-colors">
              Proceed to Checkout
            </button>
            <p className="text-center text-[10px] text-white/30 mt-4 tracking-widest uppercase">
              Free Express Shipping on Bridal Orders
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
