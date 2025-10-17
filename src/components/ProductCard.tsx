import { Plus, Package, X } from 'lucide-react';
import { Product, getProductImageUrl } from '../lib/supabase';
import { useCart } from '../contexts/CartContext';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const imageUrl = getProductImageUrl(product.image_url);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-1">
        <div
          className="bg-gradient-to-br from-amber-400 to-orange-500 h-48 flex items-center justify-center relative overflow-hidden cursor-pointer"
          onClick={() => imageUrl && setIsImageModalOpen(true)}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-white opacity-10 transform -skew-y-6"></div>
              <Package className="w-24 h-24 text-white relative z-10 group-hover:scale-110 transition-transform duration-300" />
            </>
          )}
        </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>

        {product.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        )}

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-3xl font-bold text-orange-600">${product.price.toFixed(2)}</p>
            {product.pack_size && (
              <p className="text-sm text-gray-500">{product.pack_size}</p>
            )}
          </div>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform active:scale-95"
        >
          <Plus className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </div>

    {isImageModalOpen && imageUrl && (
      <div
        className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
        onClick={() => setIsImageModalOpen(false)}
      >
        <button
          onClick={() => setIsImageModalOpen(false)}
          className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
        >
          <X className="w-8 h-8" />
        </button>
        <img
          src={imageUrl}
          alt={product.name}
          className="max-w-full max-h-[90vh] object-contain rounded-lg"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    )}
    </>
  );
}
