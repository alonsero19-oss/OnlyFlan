import React from 'react';
import { products } from '../data';
import { Product } from '../types';
import ProductCard from './ProductCard';
import { motion, AnimatePresence } from 'motion/react';

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}

export default function ProductGrid({ onAddToCart }: ProductGridProps) {
  const [categoryFilter, setCategoryFilter] = React.useState<string[]>([]);
  const [sizeFilter, setSizeFilter] = React.useState<string[]>([]);
  
  const categories = ['Helado de Flan', 'Flan Clásico', 'Limited Edition'];
  const sizes = ['400ml', '1 Liter'];

  const toggleCategory = (cat: string) => {
    setCategoryFilter(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleSize = (size: string) => {
    setSizeFilter(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = categoryFilter.length === 0 || 
      (p.category === 'Ice Cream' && categoryFilter.includes('Helado de Flan')) ||
      (p.category === 'Classic' && categoryFilter.includes('Flan Clásico')) ||
      (p.category === 'Limited Edition' && categoryFilter.includes('Limited Edition'));
    
    const matchesSize = sizeFilter.length === 0 || sizeFilter.includes(p.size);
    
    return matchesCategory && matchesSize;
  });

  return (
    <section id="catalog" className="py-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-12">Only Flan Flavor Catalog</h2>
      
      <div className="flex flex-col lg:grid lg:grid-cols-4 gap-12">
        {/* Filters Sidebar */}
        <div className="space-y-8">
          <div>
            <h3 className="text-xl font-bold border-b border-black/10 pb-2 mb-6 uppercase tracking-wider">Filters</h3>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Categories</h4>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={categoryFilter.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                        className="w-4 h-4 rounded border-black/20 text-brand-blue focus:ring-brand-blue"
                      />
                      <span className="text-sm font-medium group-hover:text-brand-blue transition-colors">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-4">Size</h4>
                <div className="space-y-2">
                  {sizes.map(size => (
                    <label key={size} className="flex items-center gap-3 cursor-pointer group">
                      <input 
                        type="checkbox" 
                        checked={sizeFilter.includes(size)}
                        onChange={() => toggleSize(size)}
                        className="w-4 h-4 rounded border-black/20 text-brand-blue focus:ring-brand-blue"
                      />
                      <span className="text-sm font-medium group-hover:text-brand-blue transition-colors">{size}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart} 
                />
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-black/10">
              <p className="text-brand-dark/40 font-medium">No se encontraron flanes con estos filtros.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
