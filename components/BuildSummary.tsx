import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, X, Link2, Check } from 'lucide-react';
import { PorscheColor } from '../constants';

interface BuildSummaryProps {
    selectedColor: PorscheColor;
    isOpen: boolean;
    onClose: () => void;
}

const BuildSummary: React.FC<BuildSummaryProps> = ({ selectedColor, isOpen, onClose }) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopyLink = () => {
        const slug = selectedColor.name.toLowerCase().replace(/\s+/g, '-');
        const url = `${window.location.origin}${window.location.pathname}?color=${slug}`;
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }).catch(() => {
            // Fallback for environments without clipboard API
            const input = document.createElement('input');
            input.value = url;
            document.body.appendChild(input);
            input.select();
            document.execCommand('copy');
            document.body.removeChild(input);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[70] flex items-center justify-center"
                    onClick={onClose}
                >
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-lg" />

                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="relative w-[380px] mx-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close */}
                        <button onClick={onClose} className="absolute -top-10 right-0 text-white/60 hover:text-white transition-colors">
                            <X size={24} />
                        </button>

                        {/* Card */}
                        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                            {/* Color Preview */}
                            <div className="h-40 relative" style={{ backgroundColor: selectedColor.hex }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-4 left-6">
                                    <p className="text-white/60 text-[10px] uppercase tracking-widest">My Build</p>
                                    <p className="text-white text-xl font-display font-bold">Porsche 981 Cayman</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="p-6 space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full border-2 border-white/20 shrink-0" style={{ backgroundColor: selectedColor.hex }} />
                                    <div>
                                        <p className="text-white text-sm font-medium">{selectedColor.name}</p>
                                        <p className="text-gray-500 text-[10px] uppercase">{selectedColor.description}</p>
                                    </div>
                                </div>

                                <div className="border-t border-white/5 pt-4">
                                    <div className="grid grid-cols-3 gap-3 text-center">
                                        <div>
                                            <p className="text-porsche-yellow text-lg font-bold">385</p>
                                            <p className="text-gray-500 text-[9px] uppercase">hp (GT4)</p>
                                        </div>
                                        <div>
                                            <p className="text-porsche-yellow text-lg font-bold">4.4</p>
                                            <p className="text-gray-500 text-[9px] uppercase">0-100 km/h</p>
                                        </div>
                                        <div>
                                            <p className="text-porsche-yellow text-lg font-bold">295</p>
                                            <p className="text-gray-500 text-[9px] uppercase">km/h top</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Share Button */}
                                <button
                                    onClick={handleCopyLink}
                                    className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-porsche-yellow/10 border border-porsche-yellow/30 text-porsche-yellow rounded-xl hover:bg-porsche-yellow/20 transition-colors text-sm font-medium"
                                >
                                    {copied ? (
                                        <>
                                            <Check size={16} />
                                            Link Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Link2 size={16} />
                                            Copy Share Link
                                        </>
                                    )}
                                </button>
                            </div>

                            {/* Footer */}
                            <div className="px-6 pb-4">
                                <p className="text-gray-600 text-[9px] text-center">porsche-cayman-experience</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default BuildSummary;
