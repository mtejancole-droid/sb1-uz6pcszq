import { useState, useEffect } from 'react';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartModal from './components/CartModal';
import CheckoutModal from './components/CheckoutModal';
import AdminPanel from './components/AdminPanel';
import SplashPage from './components/SplashPage';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [showContact, setShowContact] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem('hasSeenSplash');
    if (hasSeenSplash) {
      setShowSplash(false);
    }
  }, []);

  const handleSplashComplete = () => {
    setShowSplash(false);
    sessionStorage.setItem('hasSeenSplash', 'true');
  };

  if (showSplash) {
    return <SplashPage onComplete={handleSplashComplete} />;
  }

  if (showContact) {
    return <ContactPage onClose={() => setShowContact(false)} />;
  }

  if (showAbout) {
    return <AboutPage onClose={() => setShowAbout(false)} />;
  }

  if (showAdmin) {
    return (
      <div className="min-h-screen">
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 px-6 flex justify-between items-center shadow-lg">
          <h1 className="text-xl font-bold">Admin Mode</h1>
          <button
            onClick={() => setShowAdmin(false)}
            className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold hover:bg-amber-50 transition-colors"
          >
            Back to Store
          </button>
        </div>
        <AdminPanel />
      </div>
    );
  }

  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-b from-white to-amber-50">
        <Header
          onCartClick={() => setIsCartOpen(true)}
          onContactClick={() => setShowContact(true)}
          onAboutClick={() => setShowAbout(true)}
        />
        <Hero />
        <ProductGrid />

        <footer className="bg-gradient-to-r from-amber-600 to-orange-600 text-white py-8 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-2xl font-bold mb-2">Muskay's Yum Yum Snacks</h3>
            <p className="text-amber-100 mb-4">Delicious Traditional Treats Made With Love</p>
            <button
              onClick={() => setShowAdmin(true)}
              className="text-sm text-amber-200 hover:text-white transition-colors underline mb-4"
            >
              Admin Panel
            </button>
            <p className="text-sm text-amber-200">
              &copy; {new Date().getFullYear()} Muskay's Yum Yum Snacks. All rights reserved.
            </p>
          </div>
        </footer>

        <CartModal
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onCheckout={() => setIsCheckoutOpen(true)}
        />

        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
        />
      </div>
    </CartProvider>
  );
}

export default App;
