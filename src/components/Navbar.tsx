import React from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/80 backdrop-blur-sm border-b border-black/5 px-6">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="text-3xl font-bold tracking-tight">Only</span>
          <span className="text-3xl font-serif italic text-brand-blue">Flan</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#catalog" className="text-sm font-bold uppercase tracking-wider hover:text-brand-blue transition-colors">Shop</a>
          <a href="#story" className="text-sm font-bold uppercase tracking-wider hover:text-brand-blue transition-colors">Our Story</a>
          <a href="#contact" className="text-sm font-bold uppercase tracking-wider hover:text-brand-blue transition-colors">Contact</a>
          
          <button 
            onClick={onOpenCart}
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-brand-blue transition-colors"
          >
            <ShoppingCart size={20} />
            {cartCount} items
          </button>
        </div>

        <button 
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-6 border-t border-black/5 flex flex-col gap-4 text-center"
          >
            <a href="#catalog" className="font-bold uppercase" onClick={() => setIsMenuOpen(false)}>Shop</a>
            <a href="#story" className="font-bold uppercase" onClick={() => setIsMenuOpen(false)}>Our Story</a>
            <a href="#contact" className="font-bold uppercase" onClick={() => setIsMenuOpen(false)}>Contact</a>
            <button onClick={onOpenCart} className="font-bold uppercase">{cartCount} items</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
