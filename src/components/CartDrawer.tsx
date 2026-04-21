import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove 
}: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const delivery = subtotal > 0 ? 5.00 : 0;
  const total = subtotal + delivery;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-brand-cream z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-bottom border-brand-ink/5 flex items-center justify-between bg-white">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-brand-caramel" />
                <h2 className="text-2xl font-display font-semibold">Your Cart</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-brand-cream rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={64} className="mb-4" />
                  <p className="text-lg">Your cart is empty.</p>
                  <button 
                    onClick={onClose}
                    className="mt-4 text-brand-blue font-bold underline"
                  >
                    Go Shop
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="flex gap-4 group"
                  >
                    <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-white">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold truncate">{item.name}</h4>
                      <p className="text-sm text-brand-dark/50 mb-2 truncate">{item.category} • {item.size}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-white rounded-full px-2 py-1 border border-brand-dark/5">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1 hover:text-brand-blue transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1 hover:text-brand-blue transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 bg-white space-y-4 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between text-sm">
                  <span className="text-brand-dark/60">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-brand-dark/60">Delivery Fee</span>
                  <span className="font-medium">${delivery.toFixed(2)}</span>
                </div>
                <div className="pt-4 border-t border-brand-dark/5 flex justify-between items-end">
                  <div>
                    <span className="text-xs uppercase tracking-widest font-bold text-brand-dark/40">Total</span>
                    <p className="text-3xl font-bold">${total.toFixed(2)}</p>
                  </div>
                  <button className="px-10 py-4 bg-brand-blue text-white rounded-full font-bold hover:scale-105 active:scale-95 transition-all">
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
