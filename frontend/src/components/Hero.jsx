import React, { useState, useEffect } from 'react';

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    'https://rutgerbakt.nl/en/wp-content/uploads/2024/08/croissants_recept-scaled-1200x0-c-default-1024x0-c-default.jpg',
    'https://www.crazyforcrust.com/wp-content/uploads/2024/03/chocolate-cupcakes-3.jpg',
    'https://img.freepik.com/free-photo/chocolate-cake-with-whipped-cream-fruits_140725-2715.jpg?semt=ais_hybrid&w=740&q=80'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-stone-50">
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #92400e 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="space-y-12">
          
          {/* Top Section - Heading with Image */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            
            {/* Left Content */}
            <div className="space-y-8">
              {/* Decorative Line */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-0.5 bg-amber-900"></div>
                <span className="text-amber-900 text-sm font-medium tracking-widest uppercase">Since 1952</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-6xl lg:text-7xl xl:text-8xl leading-tight">
                <span className="block text-stone-900 font-light">Enjoy</span>
                <span className="block text-stone-900 font-light">fresh items</span>
                <span className="block text-amber-900 font-serif italic mt-2">of our</span>
                <span className="block text-stone-900 font-bold">Grandma's</span>
                <span className="block text-stone-900 font-bold">Recipe</span>
              </h1>

              {/* Description */}
              <p className="text-stone-600 text-lg leading-relaxed max-w-md">
                Handcrafted with love and baked to perfection. Experience the warmth of traditional recipes passed down through generations.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <button className="bg-amber-900 text-white px-10 py-4 text-base font-semibold tracking-wide uppercase shadow-lg shadow-amber-900/20 hover:bg-amber-800 transition-colors">
                  See Menu
                </button>
                <button className="border-2 border-stone-900 text-stone-900 px-10 py-4 text-base font-semibold tracking-wide uppercase hover:bg-stone-900 hover:text-white transition-colors">
                  Order Now
                </button>
              </div>
            </div>

            {/* Right Image Gallery */}
            <div className="relative space-y-8">
              {/* Main Large Image */}
              <div className="relative h-[600px] rounded-sm overflow-hidden shadow-2xl">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${
                      currentImage === index ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Bakery ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
                
                {/* Overlay Border */}
                <div className="absolute inset-4 border-2 border-white/30 pointer-events-none"></div>


                {/* Decorative Circle */}
                <div className="absolute -top-8 -right-8 w-32 h-32 bg-amber-900 rounded-full opacity-10"></div>

                {/* Image Indicators */}
                <div className="absolute bottom-8 right-8 flex gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`transition-all ${
                        currentImage === index 
                          ? 'w-12 h-1.5 bg-white' 
                          : 'w-8 h-1.5 bg-white/50 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Stats Bar below carousel */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-900 mb-2">5000+</div>
                  <div className="text-stone-600 text-xs uppercase tracking-wider">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-900 mb-2">70+</div>
                  <div className="text-stone-600 text-xs uppercase tracking-wider">Menu Items</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-900 mb-2">15+</div>
                  <div className="text-stone-600 text-xs uppercase tracking-wider">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-900 mb-2">100%</div>
                  <div className="text-stone-600 text-xs uppercase tracking-wider">Fresh Daily</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;