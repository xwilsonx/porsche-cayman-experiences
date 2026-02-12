import React, { useState, useEffect } from 'react';
import { NAV_ITEMS } from '../constants';

const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(item => item.id);
      let current = '';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            current = section;
          }
        }
      }
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed z-50 bottom-8 left-1/2 -translate-x-1/2 w-max md:bottom-auto md:left-8 md:top-1/2 md:-translate-x-0 md:-translate-y-1/2 md:w-auto">
      <div className="flex flex-row items-center gap-2 p-2 md:flex-col md:items-start md:gap-3 md:p-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full md:rounded-2xl shadow-2xl">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`
              relative px-4 py-2 rounded-full md:w-full md:text-left md:rounded-xl text-sm font-medium transition-all duration-300
              ${activeSection === item.id
                ? 'text-black bg-porsche-yellow shadow-[0_0_20px_rgba(245,196,0,0.4)]'
                : 'text-gray-400 hover:text-white hover:bg-white/10'}
            `}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
