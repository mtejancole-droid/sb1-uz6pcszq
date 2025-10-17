import { useState, useEffect } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

interface SplashPageProps {
  onComplete: () => void;
}

export default function SplashPage({ onComplete }: SplashPageProps) {
  const [currentScene, setCurrentScene] = useState(1);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const sceneTimer = setTimeout(() => {
      if (currentScene < 2) {
        setCurrentScene(currentScene + 1);
      } else {
        handleSkip();
      }
    }, 3000);

    return () => clearTimeout(sceneTimer);
  }, [currentScene]);

  const handleSkip = () => {
    setIsVisible(false);
    setTimeout(onComplete, 300);
  };


  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <button
        onClick={handleSkip}
        className="absolute top-4 right-4 z-50 bg-white/90 hover:bg-white text-amber-600 px-6 py-2 rounded-full font-semibold shadow-lg transition-all hover:scale-105"
      >
        Skip
      </button>

      {currentScene === 1 && (
        <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100 flex items-center justify-center animate-fadeIn overflow-hidden">
          {/* Floating particles background */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-amber-400 rounded-full animate-float-particle"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${5 + Math.random() * 10}s`,
                  opacity: 0.3 + Math.random() * 0.4
                }}
              />
            ))}
          </div>

          <div className="text-center space-y-8 px-4 relative z-10">
            <div className="relative">
              <div className="absolute inset-0 animate-ping-slow opacity-20">
                <div className="text-8xl">🍪</div>
              </div>
              <div className="animate-bounce-slow">
                <div className="text-8xl mb-4 drop-shadow-2xl">🍪</div>
              </div>
              <Sparkles className="absolute -top-4 -right-4 w-12 h-12 text-yellow-500 animate-spin-slow" />
              <Sparkles className="absolute -bottom-4 -left-4 w-10 h-10 text-amber-500 animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-amber-900 via-orange-700 to-amber-900 bg-clip-text text-transparent animate-slideUp drop-shadow-lg">
              Welcome to the Real Taste of Salone!
            </h1>
            <div className="flex justify-center gap-6 text-6xl">
              <span className="animate-wiggle-continuous drop-shadow-xl">🍰</span>
              <span className="animate-wiggle-continuous drop-shadow-xl" style={{ animationDelay: '0.3s' }}>
                🥥
              </span>
              <span className="animate-wiggle-continuous drop-shadow-xl" style={{ animationDelay: '0.6s' }}>
                🍬
              </span>
            </div>
          </div>
        </div>
      )}

      {currentScene === 2 && (
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center animate-fadeIn overflow-hidden">
          {/* Animated gradient orbs */}
          <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-br from-amber-300/30 to-orange-400/30 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-br from-yellow-300/30 to-amber-400/30 rounded-full blur-3xl animate-float-slow" style={{ animationDelay: '1s' }} />

          <div className="text-center max-w-4xl px-4 space-y-8 relative z-10">
            <div className="relative group">
              {/* Rotating ring effect */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-80 h-80 border-4 border-dashed border-amber-300 rounded-full animate-spin-very-slow" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-72 h-72 border-4 border-dotted border-orange-300 rounded-full animate-spin-reverse-slow" />
              </div>

              <img
                src="/Bakery Shop Logo_1759494980833 copy.jpg"
                alt="Muskay's Yum Yum Snacks"
                className="w-64 h-64 mx-auto rounded-full object-cover shadow-2xl animate-scaleIn border-8 border-white relative z-10 group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-amber-400 to-orange-500 text-white p-4 rounded-full animate-bounce z-20 shadow-xl">
                <Heart className="w-8 h-8 fill-current animate-pulse" />
              </div>

              {/* Sparkle effects */}
              <Star className="absolute top-0 left-10 w-8 h-8 text-yellow-400 animate-twinkle" />
              <Star className="absolute bottom-10 right-0 w-6 h-6 text-amber-400 animate-twinkle" style={{ animationDelay: '0.5s' }} />
              <Sparkles className="absolute top-20 left-0 w-6 h-6 text-orange-400 animate-twinkle" style={{ animationDelay: '1s' }} />
            </div>

            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 bg-clip-text text-transparent animate-slideUp drop-shadow-lg">
              Muskay's Yum Yum Snacks
            </h1>
            <p className="text-2xl md:text-3xl bg-gradient-to-r from-orange-700 via-red-600 to-orange-700 bg-clip-text text-transparent font-bold animate-slideUp" style={{ animationDelay: '0.2s' }}>
              Sweetness Made with Love ❤️
            </p>
            <div className="animate-slideUp" style={{ animationDelay: '0.4s' }}>
              <p className="text-xl md:text-2xl text-amber-800 mb-4 font-semibold">
                Handmade. Fresh. Local. Delicious.
              </p>
              <p className="text-lg md:text-xl text-amber-700 max-w-2xl mx-auto leading-relaxed mb-8">
                From our kitchen to your heart — we bring you authentic Sierra Leonean snacks
                that make every bite feel like home.
              </p>
              <button
                onClick={handleSkip}
                className="bg-gradient-to-r from-amber-500 via-orange-600 to-amber-500 text-white px-10 py-4 rounded-full font-bold text-xl hover:from-amber-600 hover:via-orange-700 hover:to-amber-600 transition-all shadow-2xl hover:shadow-3xl transform hover:scale-110 animate-pulse-slow"
              >
                Enter Store
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
