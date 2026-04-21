import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { Product, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('only_flan_cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (e) {
        console.error('Failed to parse cart');
      }
    }
  }, []);

  // Save cart to local storage
  useEffect(() => {
    localStorage.setItem('only_flan_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newQty) };
      }
      return item;
    }));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Navbar cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        
        <ProductGrid onAddToCart={handleAddToCart} />

        {/* Benefits Section */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto bg-white rounded-[4rem] p-12 md:p-20 text-center shadow-sm border border-black/5">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Envío a Domicilio</h2>
            <p className="text-lg text-brand-dark/60 max-w-2xl mx-auto mb-12">
              Llevamos la dulzura directamente a tu puerta. Entregas programadas en toda la ciudad para asegurar que tu flan llegue fresco y perfecto.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
              <div>
                <h4 className="text-xl font-bold mb-4">Empaque Térmico</h4>
                <p className="text-sm text-brand-dark/60">Utilizamos materiales eco-friendly que mantienen la temperatura ideal durante el trayecto.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-4">Seguimiento en Vivo</h4>
                <p className="text-sm text-brand-dark/60">Recibe notificaciones sobre el estado de tu pedido desde que sale de nuestra cocina.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-4">Zonas de Entrega</h4>
                <p className="text-sm text-brand-dark/60">Cubrimos más de 15 distritos con tiempos de entrega menores a 45 minutos.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveItem}
      />
    </div>
  );
}
