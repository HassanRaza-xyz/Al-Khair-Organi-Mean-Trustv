import React from 'react';
import { Leaf, Award, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Leaf className="h-10 w-10 text-emerald-600" />,
      title: "100% Organic",
      description: "We source our ingredients from local organic farms to ensure the highest nutritional value for every meal."
    },
    {
      icon: <Award className="h-10 w-10 text-emerald-600" />,
      title: "Quality Guaranteed",
      description: "Every meal is prepared in certified kitchens under strict hygiene standards by professional chefs."
    },
    {
      icon: <Users className="h-10 w-10 text-emerald-600" />,
      title: "Community Driven",
      description: "Our initiatives are powered by local volunteers who understand the unique needs of their neighbors."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-emerald-600 font-bold uppercase tracking-wider">Our Ethics</h2>
          <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">Why Organi Meal?</p>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            We believe that every human being deserves access to healthy, nutritious, and chemical-free food, regardless of their circumstances.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {values.map((value, index) => (
            <div key={index} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow">
              <div className="flex justify-center mb-6">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
