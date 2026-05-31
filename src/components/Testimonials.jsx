import React from 'react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Volunteer",
      text: "Working with Al-Khair Trust has been a life-changing experience. Seeing the smiles on children's faces when they receive healthy organic meals is priceless.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Michael Chen",
      role: "Donor",
      text: "I love the transparency of Al-Khair Trust. Knowing exactly where my donation goes and seeing the impact of organic food on community health is why I keep supporting them.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    },
    {
      name: "Emma Williams",
      role: "Community Partner",
      text: "The quality of food provided by the Organi Meal project is outstanding. They are setting a new standard for charitable food distribution.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-emerald-600 font-bold uppercase tracking-wider">Voices</h2>
          <p className="mt-2 text-4xl font-extrabold text-gray-900">What People Say</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:bg-emerald-50 transition-colors duration-300">
              <p className="text-gray-600 italic mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img src={review.image} alt={review.name} className="h-14 w-14 rounded-full object-cover border-2 border-white shadow-md" />
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <p className="text-emerald-600 text-sm font-medium">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
