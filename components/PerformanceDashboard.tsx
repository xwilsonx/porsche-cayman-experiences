import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SPECS } from '../constants';

interface StatCardProps {
    label: string;
    value: string;
    unit: string;
    delay: number;
    highlight?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, unit, delay, highlight }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay }}
            className={`relative p-6 rounded-2xl border backdrop-blur-sm ${highlight
                    ? 'bg-porsche-yellow/10 border-porsche-yellow/30'
                    : 'bg-white/5 border-white/10'
                }`}
        >
            <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">{label}</p>
            <div className="flex items-baseline gap-1">
                <span className={`text-4xl font-display font-bold ${highlight ? 'text-porsche-yellow' : 'text-white'}`}>
                    {value}
                </span>
                <span className="text-gray-500 text-sm">{unit}</span>
            </div>
        </motion.div>
    );
};

interface CompBarProps {
    label: string;
    values: { name: string; value: number; max: number; color: string }[];
    unit: string;
    delay: number;
}

const ComparisonBar: React.FC<CompBarProps> = ({ label, values, unit, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });

    return (
        <div ref={ref} className="space-y-3">
            <p className="text-gray-400 text-xs uppercase tracking-widest">{label}</p>
            {values.map((v) => (
                <div key={v.name} className="flex items-center gap-4">
                    <span className="text-xs text-gray-500 w-20 shrink-0">{v.name}</span>
                    <div className="flex-1 bg-white/5 rounded-full h-5 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${(v.value / v.max) * 100}%` } : {}}
                            transition={{ duration: 1, delay: delay + 0.2, ease: "easeOut" }}
                            className="h-full rounded-full flex items-center justify-end pr-2"
                            style={{ backgroundColor: v.color }}
                        >
                            <span className="text-[10px] font-bold text-black whitespace-nowrap">
                                {v.value} {unit}
                            </span>
                        </motion.div>
                    </div>
                </div>
            ))}
        </div>
    );
};

const PerformanceDashboard: React.FC = () => {
    return (
        <section id="specs" className="py-24 relative z-10 bg-porsche-grey/30 backdrop-blur-lg">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-display text-white font-bold mb-4">Performance</h2>
                    <div className="w-20 h-1 bg-porsche-yellow mx-auto rounded-full"></div>
                    <p className="text-gray-400 text-sm mt-4 uppercase tracking-widest">Cayman · Cayman S · Cayman GT4</p>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    <StatCard label="Max Power (GT4)" value="385" unit="hp" delay={0} highlight />
                    <StatCard label="0-100 km/h (GT4)" value="4.4" unit="s" delay={0.1} highlight />
                    <StatCard label="Top Speed (GT4)" value="295" unit="km/h" delay={0.2} />
                    <StatCard label="Max Torque (GT4)" value="420" unit="Nm" delay={0.3} />
                </div>

                {/* Comparison Bars */}
                <div className="space-y-8 max-w-3xl mx-auto">
                    <ComparisonBar
                        label="Power"
                        unit="hp"
                        delay={0.4}
                        values={[
                            { name: 'Cayman', value: 275, max: 400, color: '#6b7280' },
                            { name: 'Cayman S', value: 325, max: 400, color: '#9ca3af' },
                            { name: 'GT4', value: 385, max: 400, color: '#F5C400' },
                        ]}
                    />
                    <ComparisonBar
                        label="Torque"
                        unit="Nm"
                        delay={0.5}
                        values={[
                            { name: 'Cayman', value: 290, max: 450, color: '#6b7280' },
                            { name: 'Cayman S', value: 370, max: 450, color: '#9ca3af' },
                            { name: 'GT4', value: 420, max: 450, color: '#F5C400' },
                        ]}
                    />
                    <ComparisonBar
                        label="Top Speed"
                        unit="km/h"
                        delay={0.6}
                        values={[
                            { name: 'Cayman', value: 266, max: 310, color: '#6b7280' },
                            { name: 'Cayman S', value: 283, max: 310, color: '#9ca3af' },
                            { name: 'GT4', value: 295, max: 310, color: '#F5C400' },
                        ]}
                    />
                </div>

                {/* Original Specs Table below the dashboard */}
                <div className="mt-20">
                    <h3 className="text-center text-gray-500 text-xs uppercase tracking-widest mb-8">Full Specifications</h3>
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
                </div>

                <p className="text-center text-gray-500 text-sm mt-12 max-w-2xl mx-auto">
                    Values correspond to the vehicles described in the brochure. Fuel consumption and emissions may vary based on driving style and equipment.
                </p>
            </div>
        </section>
    );
};

export default PerformanceDashboard;
