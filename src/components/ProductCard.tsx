import React from 'react';
import { motion } from 'motion/react';
import { Plus, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow border border-black/5 text-center"
    >
      <div className="aspect-[4/5] mb-6 flex items-center justify-center">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-48 h-auto object-contain drop-shadow-xl"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <h3 className="text-lg font-bold leading-tight mb-2 min-h-[3rem] flex items-center justify-center">
        {product.name}
      </h3>
      
      <p className="text-xl font-medium text-brand-dark mb-6">
        ${product.price.toFixed(2)}
      </p>
      
      <button
        onClick={() => onAddToCart(product)}
        className="w-full py-3 bg-brand-blue text-white rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-brand-blue/90 transition-all shadow-sm"
      >
        Add to Cart
      </button>
    </motion.div>
  );
};

export default ProductCard;
