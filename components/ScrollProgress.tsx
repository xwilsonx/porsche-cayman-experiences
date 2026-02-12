import React, { useState, useEffect } from 'react';
import { motion, useScroll } from 'framer-motion';

const ScrollProgress: React.FC = () => {
    const { scrollYProgress } = useScroll();

    return (
        <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-white/5">
            <motion.div
                className="h-full origin-left bg-gradient-to-r from-porsche-yellow to-[#FFE066]"
                style={{ scaleX: scrollYProgress }}
            />
        </div>
    );
};

export default ScrollProgress;
