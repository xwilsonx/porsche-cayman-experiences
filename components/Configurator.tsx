import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORSCHE_COLORS, PorscheColor } from '../constants';
import { Settings2, X, Share2 } from 'lucide-react';

interface ConfiguratorProps {
    selectedColor: PorscheColor;
    onColorSelect: (color: PorscheColor) => void;
    onShareClick?: () => void;
}

const Configurator: React.FC<ConfiguratorProps> = ({ selectedColor, onColorSelect, onShareClick }) => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div className="fixed top-8 right-8 z-50">
            {/* Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-12 bg-black/40 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {isOpen ? <X size={20} /> : <Settings2 size={20} />}
            </motion.button>

            {/* Configuration Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 20, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 20, scale: 0.95 }}
                        className="absolute top-16 right-0 w-64 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl"
                    >
                        <h3 className="text-white font-bold mb-1">Exterior</h3>
                        <p className="text-gray-400 text-xs mb-6 uppercase tracking-widest">Color Palette</p>

                        <div className="grid grid-cols-4 gap-3">
                            {PORSCHE_COLORS.map((color) => (
                                <button
                                    key={color.name}
                                    onClick={() => onColorSelect(color)}
                                    className={`relative w-full aspect-square rounded-full border-2 transition-all duration-300 ${selectedColor.name === color.name
                                        ? 'border-white scale-110'
                                        : 'border-white/10 hover:border-white/40'
                                        }`}
                                    style={{ backgroundColor: color.hex }}
                                    title={color.name}
                                >
                                    {selectedColor.name === color.name && (
                                        <motion.div
                                            layoutId="active-stroke"
                                            className="absolute inset-0 rounded-full border-2 border-white scale-125 pointer-events-none"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10">
                            <p className="text-xs text-gray-500 uppercase tracking-tighter">Selected Color</p>
                            <p className="text-white font-medium mt-1">{selectedColor.name}</p>
                            <p className="text-gray-400 text-[10px] uppercase">{selectedColor.description}</p>
                        </div>

                        {/* Share Button */}
                        {onShareClick && (
                            <button
                                onClick={onShareClick}
                                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-all text-xs font-medium uppercase tracking-wider"
                            >
                                <Share2 size={14} />
                                Share My Build
                            </button>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Configurator;

