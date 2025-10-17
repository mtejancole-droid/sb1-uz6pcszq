import { Phone } from 'lucide-react';

export default function Hero() {
  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-16 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <img
            src="/Bakery Shop Logo_1759494980833 copy.jpg"
            alt="Muskay's Yum Yum Snacks Logo"
            className="w-48 h-48 object-cover rounded-full drop-shadow-2xl"
          />
        </div>

        <h2 className="text-5xl font-bold text-gray-900 mb-4">
          Authentic Traditional Snacks
        </h2>

        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
          Handcrafted with love and tradition. From our kitchen to your table,
          experience the authentic taste of homemade delights.
        </p>

        <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md mx-auto border-2 border-amber-200">
          <div className="flex items-center justify-center gap-3 text-gray-800">
            <Phone className="w-6 h-6 text-orange-600" />
            <div className="text-left">
              <p className="text-sm font-medium text-gray-600">Order by phone:</p>
              <a
                href="tel:8505447719"
                className="text-2xl font-bold text-orange-600 hover:text-orange-700 transition-colors"
              >
                850-544-7719
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
