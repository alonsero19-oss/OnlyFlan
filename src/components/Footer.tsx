import React from 'react';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-cream pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter mb-6">
              Only <span className="text-brand-blue italic serif-italic">Flan</span>
            </h2>
            <p className="text-brand-cream/60 leading-relaxed mb-8">
              Llevando la tradición artesanal a los hogares modernos. Cada flan es una obra maestra de sabor y textura.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-blue transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-blue transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-brand-blue transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold uppercase tracking-wider mb-6">Explore</h4>
            <ul className="space-y-4 text-brand-cream/60">
              <li><a href="#catalog" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">Flan Catalog</a></li>
              <li><a href="#story" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">Our Process</a></li>
              <li><a href="#shipping" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">Delivery Areas</a></li>
              <li><a href="#wholesale" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">Wholesale</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold uppercase tracking-wider mb-6">Customer Care</h4>
            <ul className="space-y-4 text-brand-cream/60">
              <li><a href="#" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">Order Status</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">Payments</a></li>
              <li><a href="#" className="hover:text-brand-blue transition-colors font-bold uppercase text-xs">FAQs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold uppercase tracking-wider mb-6">Newsletter</h4>
            <p className="text-sm text-brand-cream/60 mb-6 font-medium">
              Suscríbete para recibir noticias de nuestros sabores de temporada.
            </p>
            <div className="flex gap-2 p-1 bg-white/5 rounded-full border border-white/10">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-transparent border-none outline-none flex-1 px-4 text-sm"
              />
              <button className="bg-brand-blue px-6 py-2 rounded-full text-white text-sm font-bold uppercase tracking-widest">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-brand-cream/40 px-4">
          <p>© 2024 Only Flan. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-cream transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-cream transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
