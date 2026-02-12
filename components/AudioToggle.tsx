import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioToggleProps {
    isMuted: boolean;
    onToggle: () => void;
}

const AudioToggle: React.FC<AudioToggleProps> = ({ isMuted, onToggle }) => {
    return (
        <div className="fixed bottom-8 right-8 z-50">
            <motion.button
                onClick={onToggle}
                className="w-12 h-12 bg-black/40 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-black/60 transition-colors shadow-2xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </motion.button>
        </div>
    );
};

export default AudioToggle;
