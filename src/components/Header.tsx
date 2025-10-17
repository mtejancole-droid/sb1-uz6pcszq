import { ShoppingCart, MessageCircle, Info } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface HeaderProps {
  onCartClick: () => void;
  onContactClick: () => void;
  onAboutClick: () => void;
}

export default function Header({ onCartClick, onContactClick, onAboutClick }: HeaderProps) {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Muskay's Yum Yum Snacks</h1>
            <p className="text-amber-100 text-sm mt-1">Delicious Traditional Treats</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onAboutClick}
              className="group relative bg-white/95 backdrop-blur-sm text-orange-600 px-5 py-2 rounded-lg font-semibold hover:bg-orange-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 border border-orange-200/50 hover:border-orange-300"
            >
              <Info className="w-4 h-4" />
              <span className="text-sm">About</span>
            </button>

            <button
              onClick={onContactClick}
              className="group relative bg-white/95 backdrop-blur-sm text-orange-600 px-5 py-2 rounded-lg font-semibold hover:bg-orange-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 border border-orange-200/50 hover:border-orange-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">Contact</span>
            </button>

            <button
              onClick={onCartClick}
              className="group relative bg-white/95 backdrop-blur-sm text-orange-600 px-5 py-2 rounded-lg font-semibold hover:bg-orange-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex items-center gap-2 border border-orange-200/50 hover:border-orange-300"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="text-sm">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-red-500 to-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
