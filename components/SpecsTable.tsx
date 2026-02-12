import React from 'react';
import { SPECS } from '../constants';

const SpecsTable: React.FC = () => {
  return (
    <section id="specs" className="py-24 relative z-10 bg-porsche-grey/30 backdrop-blur-lg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display text-white font-bold mb-4">Technical Data</h2>
          <div className="w-20 h-1 bg-porsche-yellow mx-auto rounded-full"></div>
        </div>

        <div className="overflow-x-auto rounded-2xl shadow-2xl border border-white/5">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-black/50 text-porsche-yellow uppercase text-sm tracking-wider">
                <th className="p-6 font-semibold border-b border-white/10">Feature</th>
                <th className="p-6 font-semibold border-b border-white/10">Cayman</th>
                <th className="p-6 font-semibold border-b border-white/10">Cayman S</th>
                <th className="p-6 font-semibold border-b border-white/10 text-porsche-yellow">Cayman GT4</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {SPECS.map((spec, index) => (
                <tr
                  key={index}
                  className="bg-porsche-dark/80 hover:bg-white/5 transition-colors duration-200"
                >
                  <td className="p-6 text-gray-400 font-medium">{spec.feature}</td>
                  <td className="p-6 text-white font-light">{spec.cayman}</td>
                  <td className="p-6 text-white font-bold">{spec.caymanS}</td>
                  <td className="p-6 text-porsche-yellow font-bold">{spec.caymanGT4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-gray-500 text-sm mt-12 max-w-2xl mx-auto">
          Values correspond to the vehicles described in the brochure. Fuel consumption and emissions may vary based on driving style and equipment.
        </p>
      </div>
    </section>
  );
};

export default SpecsTable;
