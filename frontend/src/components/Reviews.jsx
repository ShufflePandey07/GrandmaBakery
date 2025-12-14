import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';

const Reviews = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      name: 'Aisha Pun',
      role: 'Student',
      image: 'https://randomuser.me/api/portraits/women/1.jpg',
      rating: 5,
      text: 'This place is great. They have so many baked goods it will blow your mind. They have everything from large cakes to cupcakes to donuts to pastries to breads to cookies. The price is also fair.'
    },
    {
      name: 'Rajesh Sharma',
      role: 'Business Owner',
      image: 'https://randomuser.me/api/portraits/men/2.jpg',
      rating: 5,
      text: 'Absolutely love the quality and taste! The chocolate cake is divine, and the croissants are perfectly flaky. Best bakery in town without a doubt. Highly recommended!'
    },
    {
      name: 'Priya Thapa',
      role: 'Food Blogger',
      image: 'https://randomuser.me/api/portraits/women/3.jpg',
      rating: 5,
      text: 'As a food blogger, I have high standards. Grandma\'s Bakery exceeded all expectations. The attention to detail, fresh ingredients, and authentic flavors make this place truly special.'
    },
    {
      name: 'Michael Chen',
      role: 'Chef',
      image: 'https://randomuser.me/api/portraits/men/4.jpg',
      rating: 5,
      text: 'Even as a professional chef, I am impressed by the craftsmanship here. The bread is artisanal quality, and you can taste the love in every bite. A must-visit for anyone who appreciates good baking.'
    },
    {
      name: 'Sarah Johnson',
      role: 'Teacher',
      image: 'https://randomuser.me/api/portraits/women/5.jpg',
      rating: 5,
      text: 'I order cakes for all my family celebrations from here. Never disappointed! The staff is friendly, prices are reasonable, and the taste is consistently amazing. Thank you for making our celebrations sweeter!'
    },
    {
      name: 'David Kumar',
      role: 'Engineer',
      image: 'https://randomuser.me/api/portraits/men/6.jpg',
      rating: 5,
      text: 'Best bakery experience! Fresh baked items every day, great variety, and the ambiance is warm and welcoming. The cinnamon rolls are addictive. I come here every weekend without fail.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [reviews.length]);

  const review = reviews[currentReview];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-amber-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-script text-amber-900 text-center mb-16">
          Reviews from Customers
        </h2>

        <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
          {/* Quote Mark */}
          <div className="absolute -top-6 left-8 text-8xl text-amber-200 font-serif">"</div>

          {/* Review Content */}
          <div className="relative z-10">
            <div className="flex items-center mb-6">
              <img
                src={review.image}
                alt={review.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-amber-100"
              />
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-900">{review.name}</h3>
                <p className="text-gray-600">{review.role}</p>
                <div className="flex mt-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </div>

            <p className="text-gray-700 text-lg leading-relaxed italic">
              {review.text}
            </p>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentReview(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentReview === index ? 'bg-amber-900 w-8' : 'bg-amber-200'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;