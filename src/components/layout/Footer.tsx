import React from 'react';
import { Link } from 'react-router-dom';
import { Search} from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center mr-3">
                <Search className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-black">Sit</span>
            </Link>
            <p className="text-gray-600 text-sm leading-relaxed">
              Simplifying exam seating arrangements for colleges across India. 
              Find your seat quickly and easily.
            </p>
          </div>


    
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Sit. All rights reserved.
            </p>
            <p className="text-gray-600 text-sm mt-2 md:mt-0">
              Made with ❤️ for Indian colleges
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 