import React, { useRef } from 'react';
import { useInView } from 'framer-motion';

interface Props {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  imageUrl: string;
  reversed?: boolean;
  highlight?: string;
  index: number;
  onImageClick?: (imageUrl: string, title: string, subtitle: string) => void;
}

const InfoSection: React.FC<Props> = ({ id, title, subtitle, content, imageUrl, reversed = false, highlight, index, onImageClick }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section
      id={id}
      ref={ref}
      className="min-h-screen flex items-center py-20 relative z-10"
    >
      <div className={`container mx-auto px-6 flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>

        {/* Text Content */}
        <div className={`w-full md:w-1/2 space-y-8 transition-all duration-1000 transform ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="border-l-4 border-porsche-yellow pl-6">
            <h4 className="text-porsche-yellow font-bold uppercase tracking-widest text-sm mb-2">{subtitle}</h4>
            <h2 className="text-4xl md:text-5xl font-display text-white font-bold">{title}</h2>
          </div>
          <p className="text-gray-300 text-lg leading-relaxed font-light">
            {content}
          </p>
          {highlight && (
            <div className="bg-porsche-grey/50 p-6 rounded-xl border border-white/10 backdrop-blur-sm">
              <p className="text-porsche-yellow font-medium italic">"{highlight}"</p>
            </div>
          )}
        </div>

        {/* Visual Content */}
        <div className={`w-full md:w-1/2 relative group transition-all duration-1000 delay-300 transform ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          <div
            className={`relative overflow-hidden rounded-3xl shadow-2xl bg-porsche-grey ${onImageClick ? 'cursor-pointer' : ''}`}
            onClick={() => onImageClick?.(imageUrl, title, subtitle)}
          >
            <div className="absolute inset-0 bg-porsche-yellow mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10"></div>
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            {/* Material UI-style dynamic canvas overlay implication */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>
            <div className="absolute bottom-6 right-6 z-20">
              <span className="backdrop-blur-md px-4 py-1 rounded-full text-xs text-white/80">
                Figure {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
          {/* Decorative elements */}
          <div className={`absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-porsche-yellow rounded-br-3xl opacity-50`}></div>
          <div className={`absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-porsche-yellow rounded-tl-3xl opacity-50`}></div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;