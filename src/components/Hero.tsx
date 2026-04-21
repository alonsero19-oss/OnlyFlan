import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-16 px-6 overflow-hidden max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] text-brand-dark mb-6">
            Only Flan: <br />
            Handcrafted <br />
            Artisanal Desserts
          </h1>
          
          <p className="text-xl text-brand-dark/70 mb-10 leading-relaxed font-semibold">
            Experience the authentic taste of tradition.
          </p>
          
          <a 
            href="#catalog"
            className="inline-block px-10 py-4 bg-brand-blue text-white rounded-lg font-bold uppercase tracking-widest hover:bg-brand-blue/90 transition-all shadow-lg"
          >
            ORDER NOW
          </a>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-lg aspect-square">
            <img 
              src="https://picsum.photos/seed/flan-perfect/1200/1200" 
              alt="Artisanal Flan"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h3 className="text-2xl font-bold uppercase tracking-widest mb-8 text-brand-dark/80">Artesanal & Traditional</h3>
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-40 h-28 rounded-xl overflow-hidden bg-white shadow-md flex-shrink-0">
                <img src="https://picsum.photos/seed/love/400/300" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h4 className="text-lg font-bold">Made with Love</h4>
                <p className="text-sm text-brand-dark/50">Made with love and handcrafted by combining with premium ingredients and focus on quality.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="w-40 h-28 rounded-xl overflow-hidden bg-white shadow-md flex-shrink-0">
                <img src="https://picsum.photos/seed/recipe/400/300" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h4 className="text-lg font-bold">Authentic Recipes</h4>
                <p className="text-sm text-brand-dark/50">Authentic recipes is a core of flavor source, woven from handcrafted with tradition, passion and taste of our favorite materials.</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold uppercase tracking-widest mb-8 text-brand-dark/80">Our Products</h3>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="text-center">
                <div className="aspect-[3/4] bg-white rounded-xl shadow-sm border border-black/5 mb-2 overflow-hidden">
                  <img src={`https://picsum.photos/seed/bucket-${i}/300/400`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <p className="text-[10px] font-bold uppercase text-brand-dark/40">Product {i}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
