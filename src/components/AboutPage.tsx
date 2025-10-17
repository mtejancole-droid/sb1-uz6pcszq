import { X, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface AboutPageProps {
  onClose: () => void;
}

export default function AboutPage({ onClose }: AboutPageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const images = [
    '/IMG-20251017-WA0020 copy.jpg',
    '/IMG-20251017-WA0021 copy.jpg',
    '/IMG-20251017-WA0023.jpg',
    '/IMG-20251017-WA0026.jpg',
    '/IMG-20251017-WA0022.jpg',
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full my-8 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        <div className="p-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-orange-600 mb-2">About Us</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h3>
                <p className="text-gray-600 leading-relaxed">
                  Welcome to Muskay's Yum Yum Snacks! We are passionate about bringing you the most delicious
                  traditional treats that remind you of home. Our journey began with a simple love for authentic
                  flavors and quality ingredients.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">What We Do</h3>
                <p className="text-gray-600 leading-relaxed">
                  We specialize in handcrafted snacks made with care and attention to detail. Every product is
                  prepared with the finest ingredients to ensure you get the best taste in every bite. From sweet
                  treats to savory delights, we have something for everyone.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our mission is to share the joy of traditional snacks with our community. We believe food brings
                  people together, and we're committed to providing products that create memorable moments and
                  satisfy your cravings.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Why Choose Us?</h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2">✓</span>
                    <span>100% authentic recipes passed down through generations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2">✓</span>
                    <span>Fresh ingredients sourced from trusted suppliers</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2">✓</span>
                    <span>Made with love and attention to detail</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2">✓</span>
                    <span>Quick delivery to your doorstep</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2">✓</span>
                    <span>Customer satisfaction is our top priority</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Contact Information</h3>
                <div className="space-y-2 text-gray-600">
                  <p>📞 Phone: 850-544-7719</p>
                  <p>📧 Email: Muskayyumyum@gmail.com</p>
                  <p>📍 Location: Tallahassee, Florida, USA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Gallery</h3>

            <div className="relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
              <img
                src={images[currentImageIndex]}
                alt={`Gallery image ${currentImageIndex + 1}`}
                className="w-full h-[500px] object-cover"
              />

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all transform hover:scale-110"
              >
                <ChevronLeft className="w-6 h-6 text-gray-800" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-3 shadow-lg transition-all transform hover:scale-110"
              >
                <ChevronRight className="w-6 h-6 text-gray-800" />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentImageIndex
                        ? 'bg-white w-8'
                        : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-5 gap-2 mt-4">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex
                      ? 'border-orange-500 scale-95'
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Watch Our Story</h3>

            <div className="relative bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
              {!isVideoPlaying ? (
                <div className="relative h-[400px] flex items-center justify-center">
                  <img
                    src="/IMG-20251016-WA0029.jpg"
                    alt="Video thumbnail"
                    className="w-full h-full object-cover opacity-60"
                  />
                  <button
                    onClick={() => setIsVideoPlaying(true)}
                    className="absolute bg-orange-500 hover:bg-orange-600 rounded-full p-6 shadow-2xl transition-all transform hover:scale-110"
                  >
                    <Play className="w-12 h-12 text-white" fill="white" />
                  </button>
                </div>
              ) : (
                <video
                  controls
                  autoPlay
                  className="w-full h-[400px]"
                >
                  <source src="/Narrator (Sierra Leonean Accent, lively .mp3" type="audio/mpeg" />
                  Your browser does not support the video element.
                </video>
              )}
            </div>

            <p className="text-center text-gray-600 mt-4">
              Get to know more about our journey and what makes our snacks special!
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
