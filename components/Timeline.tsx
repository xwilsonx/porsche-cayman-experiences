import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface Milestone {
    year: string;
    title: string;
    description: string;
}

const MILESTONES: Milestone[] = [
    {
        year: '2005',
        title: '987 Cayman S Debut',
        description: 'The first-ever Porsche Cayman launches at the Frankfurt Motor Show with a 3.4L flat-six producing 295 hp.',
    },
    {
        year: '2006',
        title: 'Base Cayman Arrives',
        description: 'The entry-level 987 Cayman joins the lineup with a 2.7L engine producing 245 hp.',
    },
    {
        year: '2009',
        title: '987.2 Facelift',
        description: 'Updated with direct fuel injection, revised styling, and the Porsche Doppelkupplung (PDK) transmission.',
    },
    {
        year: '2013',
        title: '981 Generation Launch',
        description: 'A completely new platform brings lighter weight, longer wheelbase, and electric power steering.',
    },
    {
        year: '2015',
        title: 'Cayman GT4 — The Game Changer',
        description: 'Porsche Motorsport creates the ultimate mid-engine sports car with a 3.8L flat-six, GT3 suspension, and 385 hp.',
    },
    {
        year: '2016',
        title: '718 Cayman Era',
        description: 'The 982 generation introduces turbocharged four-cylinder engines, marking a bold new direction.',
    },
    {
        year: '2020',
        title: '718 Cayman GT4 RS',
        description: 'The most extreme Cayman ever: a 4.0L flat-six from the 911 GT3 producing 500 hp with a 7-speed PDK.',
    },
];

interface MilestoneCardProps {
    milestone: Milestone;
    index: number;
    isLeft: boolean;
}

const MilestoneCard: React.FC<MilestoneCardProps> = ({ milestone, index, isLeft }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-15%" });

    return (
        <div ref={ref} className={`flex items-center gap-6 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
            {/* Card */}
            <motion.div
                initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex-1 bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/[0.07] transition-colors"
            >
                <span className="text-porsche-yellow font-display text-2xl font-bold">{milestone.year}</span>
                <h4 className="text-white font-bold mt-2 text-lg">{milestone.title}</h4>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">{milestone.description}</p>
            </motion.div>

            {/* Center dot */}
            <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="hidden md:block w-4 h-4 rounded-full bg-porsche-yellow border-4 border-porsche-dark shrink-0 z-10"
            />

            {/* Spacer for opposite side */}
            <div className="hidden md:block flex-1" />
        </div>
    );
};

const Timeline: React.FC = () => {
    return (
        <section className="py-24 relative z-10">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-display text-white font-bold mb-4">Heritage</h2>
                    <div className="w-20 h-1 bg-porsche-yellow mx-auto rounded-full"></div>
                    <p className="text-gray-400 text-sm mt-4 uppercase tracking-widest">The Cayman Legacy</p>
                </div>

                {/* Timeline */}
                <div className="relative max-w-4xl mx-auto">
                    {/* Center line */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-porsche-yellow/50 via-porsche-yellow/20 to-transparent -translate-x-1/2" />

                    <div className="space-y-8 md:space-y-12">
                        {MILESTONES.map((milestone, index) => (
                            <MilestoneCard
                                key={milestone.year}
                                milestone={milestone}
                                index={index}
                                isLeft={index % 2 === 0}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
