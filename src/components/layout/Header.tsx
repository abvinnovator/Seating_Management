import React from 'react';
import { Link } from 'react-router-dom';
import { Search} from 'lucide-react';

import { cn } from '@/utils';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className }) => {


  return (
    <header className={cn('fixed w-full bg-white/80 backdrop-blur-md shadow-sm z-50', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center mr-3">
                <Search className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-black">Sit</span>
            </Link>
          </div>

       
       
        </div>
      </div>

   
    </header>
  );
};

export default Header; 