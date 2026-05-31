import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative bg-emerald-900 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Charity"
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 lg:py-40">
        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Nourishing Hope, <br />
            <span className="text-emerald-400">Transforming Lives.</span>
          </h1>
          <p className="mt-6 text-xl text-gray-200 max-w-lg leading-relaxed">
            Al-Khair Trust is dedicated to providing organic meals and essential support to those in need across our community. Join us in our mission to end hunger.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="flex items-center justify-center bg-white text-emerald-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl">
              Start Donating
              <ChevronRight className="ml-2 h-5 w-5" />
            </button>
            <button className="flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all font-semibold">
              Our Vision
            </button>
          </div>
          
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <p className="text-3xl font-bold text-emerald-400">10k+</p>
              <p className="text-gray-300 font-medium capitalize">Meals Served</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-400">500+</p>
              <p className="text-gray-300 font-medium capitalize">Volunteers</p>
            </div>
            <div className="hidden md:block">
              <p className="text-3xl font-bold text-emerald-400">50+</p>
              <p className="text-gray-300 font-medium capitalize">Communities</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
