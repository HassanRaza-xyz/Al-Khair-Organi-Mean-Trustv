import React from 'react';
import { Heart, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center group cursor-pointer">
            <div className="bg-emerald-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
              <Heart className="h-6 w-6 text-white fill-current" />
            </div>
            <span className="ml-3 text-2xl font-black text-gray-900 tracking-tighter uppercase">Al-Khair</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-10">
            <a href="#about" className="text-gray-500 hover:text-emerald-600 font-bold text-sm tracking-widest uppercase transition-colors">About</a>
            <a href="#projects" className="text-gray-500 hover:text-emerald-600 font-bold text-sm tracking-widest uppercase transition-colors">Projects</a>
            <a href="#impact" className="text-gray-500 hover:text-emerald-600 font-bold text-sm tracking-widest uppercase transition-colors">Impact</a>
            <button className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-600 transition-all shadow-lg hover:shadow-emerald-200">
              Donate
            </button>
          </div>


          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-6 px-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <a href="#about" onClick={() => setIsOpen(false)} className="block text-lg font-bold text-gray-900 border-b border-gray-50 pb-2">About</a>
          <a href="#projects" onClick={() => setIsOpen(false)} className="block text-lg font-bold text-gray-900 border-b border-gray-50 pb-2">Projects</a>
          <a href="#impact" onClick={() => setIsOpen(false)} className="block text-lg font-bold text-gray-900 border-b border-gray-50 pb-2">Impact</a>
          <button className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold shadow-lg">
            Donate Now
          </button>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
