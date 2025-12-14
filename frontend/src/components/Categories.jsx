import React from 'react';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = [
    {
      name: 'Bread',
      image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=400&h=400&fit=crop'
    },
    {
      name: 'Cookies',
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=400&fit=crop'
    },
    {
      name: 'Macaron',
      image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400&h=400&fit=crop'
    },
    {
      name: 'Pretzel',
      image: 'https://handletheheat.com/wp-content/uploads/2021/09/soft-pretzel-recipe-SQUARE-500x500.jpg'
    },
    {
      name: 'Cupcakes',
      image: 'https://images.unsplash.com/photo-1426869884541-df7117556757?w=400&h=400&fit=crop'
    },
    {
      name: 'Cakes',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-script text-amber-900 mb-4">
            What we offer
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Introducing you a wide variety of bakery items with unique taste and the creamiest of cakes in the city.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/category/${category.name}`}
              className="group"
            >
              <div className="relative overflow-hidden rounded-full aspect-square mb-4 shadow-lg group-hover:shadow-2xl transition-all duration-300">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-center text-lg font-semibold text-gray-800 group-hover:text-amber-900 transition">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;