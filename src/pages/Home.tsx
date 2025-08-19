import React from 'react';
import { Link } from 'react-router-dom';

import { Layout } from '@/components/layout';
import { Button } from '@/components/ui';

const GridPattern: React.FC<{ className?: string }> = ({ className }) => (
  <div className={className}>
    <div 
      className="absolute inset-0 opacity-30"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px'
      }}
    />
  </div>
);


const Home: React.FC = () => {


  return (
    <Layout>

      <div className="relative">
        <GridPattern className="absolute inset-0" />
        
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="main">
            <div className="gradient" />
            <div className="relative z-10 text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-black mb-8 animate-fade-in">
                Find Your Exam Seat
                <span className="block text-gray-600">Instantly</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-12 animate-fade-in leading-relaxed">
                Stop wasting time searching through notice boards. 
                Our smart seating arrangement system helps students find their exam seats 
                quickly and easily across colleges in India.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
                <Link to="/search">
                  <Button size="lg" className="text-lg px-8 py-4">
                    Search Your Seat
                  </Button>
                </Link>
               
              </div>
              
              <p className="text-sm text-gray-500 mt-8">
                Trusted by students across Andhra Pradesh
              </p>
            </div>
          </div>
        </div>
      </div>

    
    </Layout>
  );
};

export default Home; 