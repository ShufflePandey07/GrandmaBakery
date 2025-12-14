import React from 'react';
import { Heart, Award, Users } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?w=600&h=600&fit=crop"
                alt="Bakery interior"
                className="rounded-lg shadow-xl"
              />
              <img
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop"
                alt="Fresh baked goods"
                className="rounded-lg shadow-xl mt-8"
              />
            </div>
            
          </div>

          {/* Content Side */}
          <div>
            <h2 className="text-4xl md:text-5xl font-script text-amber-900 mb-6">
              About Grandma's Bakery
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              For over 25 years, Grandma's Bakery has been serving the community with love, tradition, and the finest baked goods. Every recipe we use has been passed down through generations, ensuring that authentic homemade taste in every bite.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We believe in using only the finest ingredients, traditional baking methods, and a whole lot of love to create treats that remind you of home. From our family to yours, we're committed to making your special moments even sweeter.
            </p>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-amber-50 rounded-lg">
                <Heart className="w-12 h-12 mx-auto mb-3 text-amber-900" />
                <h3 className="font-semibold text-lg mb-2">Made with Love</h3>
                <p className="text-sm text-gray-600">Every item is crafted with care and passion</p>
              </div>
              <div className="text-center p-6 bg-amber-50 rounded-lg">
                <Award className="w-12 h-12 mx-auto mb-3 text-amber-900" />
                <h3 className="font-semibold text-lg mb-2">Award Winning</h3>
                <p className="text-sm text-gray-600">Recognized for excellence and quality</p>
              </div>
              <div className="text-center p-6 bg-amber-50 rounded-lg">
                <Users className="w-12 h-12 mx-auto mb-3 text-amber-900" />
                <h3 className="font-semibold text-lg mb-2">Family Recipes</h3>
                <p className="text-sm text-gray-600">Traditional recipes passed down generations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;