import React from 'react';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
              <Heart className="h-8 w-8 text-emerald-500 fill-current" />
              <span className="ml-2 text-2xl font-bold tracking-tight">Al-Khair Trust</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Making organic, nutritious meals accessible to everyone in need through community-driven initiatives.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-emerald-600 transition-colors">
                <Heart className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-emerald-600 transition-colors">
                <Heart className="h-5 w-5" />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-emerald-600 transition-colors">
                <Heart className="h-5 w-5" />
              </a>
            </div>
          </div>


          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-white transition-colors">Projects</a></li>
              <li><a href="#impact" className="text-gray-400 hover:text-white transition-colors">Our Impact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-center text-gray-400">
                <Phone className="h-5 w-5 mr-3 text-emerald-500" />
                +1 (555) 000-0000
              </li>
              <li className="flex items-center text-gray-400">
                <Mail className="h-5 w-5 mr-3 text-emerald-500" />
                info@alkhairtrust.example
              </li>
              <li className="flex items-center text-gray-400">
                <MapPin className="h-5 w-5 mr-3 text-emerald-500" />
                123 Organic Lane, Green City
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-6">Stay updated with our latest initiatives.</p>
            <div className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Enter email"
                className="bg-gray-800 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 text-white placeholder-gray-500"
              />
              <button className="bg-emerald-600 text-white px-4 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Al-Khair Trust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
