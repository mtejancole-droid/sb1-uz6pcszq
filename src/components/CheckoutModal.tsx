import { useState } from 'react';
import { X, ShoppingBag, Phone, MapPin, User, Loader2, CheckCircle, DollarSign } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { supabase } from '../lib/supabase';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { cart, getCartTotal, clearCart } = useCart();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'zelle'>('cash');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderItems = cart.map((item) => ({
        product_id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      const { error } = await supabase.from('orders').insert({
        customer_name: name,
        customer_address: address,
        customer_phone: phone,
        order_items: orderItems,
        total_amount: getCartTotal(),
        notes: notes || null,
        payment_method: paymentMethod,
      });

      if (error) throw error;

      setSuccess(true);
      clearCart();

      setTimeout(() => {
        setSuccess(false);
        onClose();
        setName('');
        setAddress('');
        setPhone('');
        setNotes('');
      }, 3000);
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again or call us directly at 850-544-7719.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Received!</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Thank you for your order! We'll contact you shortly at <strong>{phone}</strong> to
            confirm delivery details.
          </p>
          {paymentMethod === 'zelle' && (
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
              <p className="text-sm font-semibold text-gray-900 mb-2">Zelle Payment Instructions:</p>
              <p className="text-sm text-gray-700">
                Send payment to: <strong className="text-blue-600">850-544-7719</strong>
              </p>
              <p className="text-xs text-gray-600 mt-2">
                Please include your order name in the Zelle note.
              </p>
            </div>
          )}
          <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
            <p className="text-sm text-gray-700">
              Questions? Call us at{' '}
              <a href="tel:8505447719" className="font-bold text-orange-600 hover:text-orange-700">
                850-544-7719
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8">
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white p-6 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-8 h-8" />
            <h2 className="text-2xl font-bold">Checkout</h2>
          </div>
          <button
            onClick={onClose}
            className="hover:bg-white hover:bg-opacity-20 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Order Summary</h3>
            <div className="space-y-2">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-700">
                    {item.name} x{item.quantity}
                  </span>
                  <span className="font-semibold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="border-t-2 border-amber-300 pt-2 mt-2 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-orange-600">${getCartTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Your Name *
                </div>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone Number *
                </div>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors"
                placeholder="850-544-7719"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Delivery Address *
                </div>
              </label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors resize-none"
                placeholder="Enter your complete delivery address"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Payment Method *
                </div>
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cash')}
                  className={`px-4 py-3 border-2 rounded-xl font-semibold transition-all ${
                    paymentMethod === 'cash'
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  Cash on Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('zelle')}
                  className={`px-4 py-3 border-2 rounded-xl font-semibold transition-all ${
                    paymentMethod === 'zelle'
                      ? 'border-orange-500 bg-orange-50 text-orange-700'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                >
                  Zelle
                </button>
              </div>
              {paymentMethod === 'zelle' && (
                <div className="mt-3 bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-gray-700">
                  <p className="font-semibold mb-1">Zelle Payment Info:</p>
                  <p>Send to: <strong className="text-blue-600">850-544-7719</strong></p>
                  <p className="text-xs text-gray-600 mt-1">We'll confirm once payment is received.</p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Notes (Optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-orange-500 focus:ring focus:ring-orange-200 transition-colors resize-none"
                placeholder="Any special instructions or preferences?"
              />
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 text-sm text-gray-700">
              <p className="font-semibold mb-2">How it works:</p>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Submit your order details</li>
                {paymentMethod === 'zelle' && <li>Send payment via Zelle to <strong>850-544-7719</strong></li>}
                <li>We'll message you at <strong>{phone || 'your number'}</strong> to confirm</li>
                <li>Arrange delivery details via message</li>
              </ol>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-amber-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Placing Order...
                </>
              ) : (
                'Place Order'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
