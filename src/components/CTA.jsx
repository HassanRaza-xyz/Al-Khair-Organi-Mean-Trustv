import React from 'react';
import { Gift, Heart, Users } from 'lucide-react';

const CTA = () => {
  return (
    <section id="impact" className="py-24 bg-emerald-600 relative overflow-hidden">
      <div className="absolute top-0 right-0 -u mt-24 opacity-10">
        <Heart className="h-96 w-96 text-white" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Ready to make a <span className="text-emerald-600">Difference?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Your contribution goes directly towards sourcing organic ingredients and delivering meals to families who need them most.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 p-2 rounded-full">
                  <Gift className="h-6 w-6 text-emerald-600" />
                </div>
                <p className="font-semibold text-gray-700">$25 provides 5 organic meals</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-emerald-100 p-2 rounded-full">
                  <Users className="h-6 w-6 text-emerald-600" />
                </div>
                <p className="font-semibold text-gray-700">$100 supports a family for a month</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 w-full">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <div className="grid grid-cols-3 gap-4 mb-6">
                {['$10', '$50', '$100'].map((amount) => (
                  <button key={amount} className="py-4 bg-white border-2 border-emerald-100 text-emerald-600 font-bold rounded-2xl hover:bg-emerald-600 hover:text-white transition-all">
                    {amount}
                  </button>
                ))}
              </div>
              <input 
                type="number" 
                placeholder="Other Amount" 
                className="w-full p-4 mb-6 rounded-2xl border-2 border-emerald-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button className="w-full py-5 bg-emerald-600 text-white text-xl font-bold rounded-2xl shadow-lg hover:bg-emerald-700 transform hover:-translate-y-1 transition-all">
                Donate Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
