import { useState, useEffect } from 'react';
import { Upload, X, Package, MessageSquare, Star } from 'lucide-react';
import { supabase, Product, getProductImageUrl } from '../lib/supabase';

interface Feedback {
  id: string;
  name: string;
  email: string | null;
  message: string;
  rating: number | null;
  created_at: string;
}

export default function AdminPanel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [uploading, setUploading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'products' | 'feedback'>('products');

  useEffect(() => {
    loadProducts();
    loadFeedback();
  }, []);

  async function loadProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('sort_order');

    if (error) {
      setError('Failed to load products');
      return;
    }

    setProducts(data || []);
  }

  async function loadFeedback() {
    const { data, error } = await supabase
      .from('feedback')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Failed to load feedback:', error);
      return;
    }

    setFeedback(data || []);
  }

  async function handleImageUpload(productId: string, file: File) {
    setUploading(productId);
    setError(null);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${productId}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { error: updateError } = await supabase
        .from('products')
        .update({ image_url: fileName })
        .eq('id', productId);

      if (updateError) throw updateError;

      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload image');
    } finally {
      setUploading(null);
    }
  }

  async function handleImageRemove(productId: string, imagePath: string) {
    setUploading(productId);
    setError(null);

    try {
      const { error: deleteError } = await supabase.storage
        .from('product-images')
        .remove([imagePath]);

      if (deleteError) throw deleteError;

      const { error: updateError } = await supabase
        .from('products')
        .update({ image_url: null })
        .eq('id', productId);

      if (updateError) throw updateError;

      await loadProducts();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove image');
    } finally {
      setUploading(null);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Admin Panel</h1>

          <div className="flex gap-4 mb-8 border-b-2 border-gray-200">
            <button
              onClick={() => setActiveTab('products')}
              className={`pb-3 px-4 font-semibold transition-colors ${
                activeTab === 'products'
                  ? 'text-orange-600 border-b-2 border-orange-600 -mb-0.5'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Product Images
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              className={`pb-3 px-4 font-semibold transition-colors flex items-center gap-2 ${
                activeTab === 'feedback'
                  ? 'text-orange-600 border-b-2 border-orange-600 -mb-0.5'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Customer Feedback
              {feedback.length > 0 && (
                <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-xs font-bold">
                  {feedback.length}
                </span>
              )}
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {activeTab === 'products' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const imageUrl = getProductImageUrl(product.image_url);
              const isUploading = uploading === product.id;

              return (
                <div key={product.id} className="border-2 border-gray-200 rounded-xl p-4 hover:border-orange-300 transition-colors">
                  <div className="aspect-video bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg mb-3 overflow-hidden relative">
                    {imageUrl ? (
                      <>
                        <img
                          src={imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={() => handleImageRemove(product.id, product.image_url!)}
                          disabled={isUploading}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors disabled:opacity-50"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-16 h-16 text-white opacity-50" />
                      </div>
                    )}
                  </div>

                  <h3 className="font-bold text-gray-900 mb-2 text-lg">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3">${product.price.toFixed(2)}</p>

                  <label className="block">
                    <input
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleImageUpload(product.id, file);
                      }}
                      disabled={isUploading}
                      className="hidden"
                    />
                    <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-2 px-4 rounded-lg font-semibold hover:from-amber-600 hover:to-orange-700 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50">
                      <Upload className="w-4 h-4" />
                      {isUploading ? 'Uploading...' : imageUrl ? 'Change Image' : 'Upload Image'}
                    </div>
                  </label>
                </div>
              );
            })}
            </div>
          )}

          {activeTab === 'feedback' && (
            <div className="space-y-4">
              {feedback.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">No feedback received yet</p>
                </div>
              ) : (
                feedback.map((item) => (
                  <div
                    key={item.id}
                    className="border-2 border-gray-200 rounded-xl p-6 hover:border-orange-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                        {item.email && (
                          <p className="text-sm text-gray-600">{item.email}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {new Date(item.created_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                        {item.rating && (
                          <div className="flex gap-1 mt-1 justify-end">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= item.rating!
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {item.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
