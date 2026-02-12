import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center z-10 px-6 text-center">
      <div className="absolute top-0 left-0 w-full h-full z-[-1] overflow-hidden">
        {/* Abstract shape representing the yellow car curve */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-porsche-yellow blur-[120px] opacity-20 rounded-full"></div>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto animate-fade-in-up">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="text-porsche-yellow tracking-[0.5em] text-sm font-bold uppercase">Garage App</span>
        </div>
        <h1 className="text-6xl md:text-8xl font-display font-bold text-white leading-tight">
          PORSCHE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-porsche-yellow to-white">981 Cayman</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl mx-auto mt-6">
          The Code of the Curve.
        </p>

        <div className="pt-12">
          <button
            onClick={() => document.getElementById('history')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-3 bg-transparent border border-porsche-yellow text-porsche-yellow rounded-full hover:bg-porsche-yellow hover:text-black transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 font-bold tracking-wider text-sm uppercase">Discover the Code</span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 animate-bounce">
        <ChevronDown className="text-white/50 w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;
