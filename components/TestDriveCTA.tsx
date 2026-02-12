import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

const TestDriveCTA: React.FC = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-10%" });
    const [submitted, setSubmitted] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim() && email.trim()) {
            setSubmitted(true);
        }
    };

    return (
        <section ref={ref} className="py-24 relative z-10">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl mx-auto"
                >
                    {/* Card */}
                    <div className="relative bg-black/60 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
                        {/* Top gradient accent */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-porsche-yellow to-transparent" />

                        <div className="p-8 md:p-12">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl md:text-4xl font-display text-white font-bold mb-3">
                                    Experience It Yourself
                                </h2>
                                <p className="text-gray-400 text-sm max-w-md mx-auto">
                                    Ready to feel the mid-engine balance? Book your test drive and discover why the Cayman rewrites the rules.
                                </p>
                            </div>

                            {submitted ? (
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    className="text-center py-8"
                                >
                                    <CheckCircle className="w-16 h-16 text-porsche-yellow mx-auto mb-4" />
                                    <h3 className="text-white text-xl font-bold">Thank you, {name}!</h3>
                                    <p className="text-gray-400 text-sm mt-2">We'll be in touch to schedule your experience.</p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-porsche-yellow/50 focus:bg-white/[0.07] transition-all text-sm"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-porsche-yellow/50 focus:bg-white/[0.07] transition-all text-sm"
                                            required
                                        />
                                    </div>
                                    <motion.button
                                        type="submit"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-porsche-yellow text-black font-bold rounded-xl text-sm uppercase tracking-wider hover:bg-yellow-400 transition-colors shadow-[0_0_30px_rgba(245,196,0,0.2)]"
                                    >
                                        <Send size={16} />
                                        Book a Test Drive
                                    </motion.button>
                                </form>
                            )}

                            <p className="text-gray-600 text-[10px] text-center mt-6">
                                This is a concept experience. No real bookings are processed.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TestDriveCTA;
